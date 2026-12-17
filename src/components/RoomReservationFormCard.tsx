import { AlertCircle, CheckCircle2, Copy, ExternalLink, MessageCircle } from 'lucide-react';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  buildRoomWhatsAppMessage,
  buildWhatsAppUrl,
  syncBookingIntentWithGozo,
} from '../services/gozoAdapter';
import { ResortContactInfo, RoomCategory, RoomReservationForm } from '../types/resort';

interface RoomReservationFormCardProps {
  rooms: RoomCategory[];
  contact: ResortContactInfo;
  preselectedRoomId?: string;
  onSuccessClose?: () => void;
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function RoomReservationFormCard({
  rooms,
  contact,
  preselectedRoomId,
  onSuccessClose,
}: RoomReservationFormCardProps) {
  const today = useMemo(() => getTodayIso(), []);
  const initialRoom =
    rooms.find((r) => r.id === preselectedRoomId) ?? rooms[0];

  const [form, setForm] = useState<RoomReservationForm>({
    fullName: '',
    phone: '',
    roomId: initialRoom?.id ?? '',
    roomName: initialRoom?.name ?? '',
    checkIn: '',
    checkOut: '',
    guests: '2',
    notes: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof RoomReservationForm, string>>>({});
  const [preparedPayload, setPreparedPayload] = useState<{
    message: string;
    whatsappUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const launchLinkRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    if (preselectedRoomId) {
      const matched = rooms.find((r) => r.id === preselectedRoomId);
      if (matched) {
        setForm((prev) => ({
          ...prev,
          roomId: matched.id,
          roomName: matched.name,
        }));
      }
    }
  }, [preselectedRoomId, rooms]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof RoomReservationForm, string>> = {};

    if (form.fullName.trim().length < 3) {
      nextErrors.fullName = 'Indique o seu nome completo.';
    }

    const phoneDigits = form.phone.replace(/\D/g, '');
    if (phoneDigits.length < 9) {
      nextErrors.phone = 'Indique um número de telefone ou WhatsApp válido (mín. 9 dígitos).';
    }

    if (!form.roomId) {
      nextErrors.roomId = 'Seleccione o quarto pretendido.';
    }

    if (!form.checkIn) {
      nextErrors.checkIn = 'Seleccione a data de entrada.';
    } else if (form.checkIn < today) {
      nextErrors.checkIn = 'A data de entrada não pode ser anterior a hoje.';
    }

    if (!form.checkOut) {
      nextErrors.checkOut = 'Seleccione a data de saída.';
    } else if (form.checkIn && form.checkOut <= form.checkIn) {
      nextErrors.checkOut = 'A data de saída deve ser posterior à data de entrada.';
    }

    const guestsNum = Number(form.guests);
    if (!Number.isFinite(guestsNum) || guestsNum < 1 || guestsNum > 10) {
      nextErrors.guests = 'Indique um número válido de hóspedes (1 a 10).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const message = buildRoomWhatsAppMessage(form);
    const whatsappUrl = buildWhatsAppUrl(contact.whatsappE164, message);

    setPreparedPayload({ message, whatsappUrl });

    void syncBookingIntentWithGozo({
      source: 'villa-valrosa-web',
      type: 'room_reservation',
      createdAtIso: new Date().toISOString(),
      customerName: form.fullName.trim(),
      customerPhone: form.phone.trim(),
      whatsappTarget: contact.whatsappE164,
      details: {
        roomId: form.roomId,
        roomName: form.roomName,
        checkIn: form.checkIn,
        checkOut: form.checkOut,
        guests: form.guests,
        notes: form.notes.trim(),
      },
    });

    // Dispara abertura segura via elemento <a> nativo após render
    requestAnimationFrame(() => {
      launchLinkRef.current?.click();
    });
  };

  const handleCopyMessage = async () => {
    if (!preparedPayload) return;
    try {
      await navigator.clipboard.writeText(preparedPayload.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  if (preparedPayload) {
    return (
      <div className="space-y-5">
        <div className="p-4 rounded-lg bg-[#F6ECD9] border border-[#B68022]/30 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#B68022] shrink-0 mt-0.5" />
          <div className="space-y-1 text-sm">
            <p className="font-semibold text-[#3A2309]">
              Solicitação preparada para envio pelo WhatsApp
            </p>
            <p className="text-[#593914] leading-relaxed">
              Importante: Esta solicitação <strong>ainda não constitui reserva confirmada</strong>. A equipa do Villa Valrosa Resort irá verificar a disponibilidade e responder pelo WhatsApp para confirmar a sua estadia.
            </p>
          </div>
        </div>

        <div className="rounded-lg border border-[#3A2309]/12 bg-[#FDF9F2] p-4">
          <p className="text-xs font-medium text-[#785D3D] mb-2">
            Resumo enviado para +244 {contact.whatsappDisplay}:
          </p>
          <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#3A2309] leading-relaxed">
            {preparedPayload.message}
          </pre>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            ref={launchLinkRef}
            href={preparedPayload.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#FDF9F2] bg-[#3A2309] hover:bg-[#593914] rounded-md transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 text-[#E4B75F]" />
            <span>Abrir no WhatsApp</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={handleCopyMessage}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#3A2309] border border-[#3A2309]/20 hover:bg-[#F6ECD9] rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            <Copy className="w-4 h-4" />
            <span>{copied ? 'Mensagem copiada' : 'Copiar mensagem'}</span>
          </button>

          <button
            type="button"
            onClick={() => setPreparedPayload(null)}
            className="text-sm font-medium text-[#785D3D] hover:text-[#3A2309] underline underline-offset-4 px-2 py-2 cursor-pointer"
          >
            Editar dados
          </button>

          {onSuccessClose && (
            <button
              type="button"
              onClick={onSuccessClose}
              className="ml-auto text-sm font-medium text-[#593914] hover:text-[#3A2309] px-2 py-2 cursor-pointer"
            >
              Fechar
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="p-3.5 rounded-lg bg-[#F6ECD9]/80 border border-[#B68022]/25 flex items-start gap-2.5 text-xs sm:text-sm text-[#593914]">
        <AlertCircle className="w-4 h-4 text-[#B68022] shrink-0 mt-0.5" />
        <p>
          O pedido é encaminhado para a recepção via WhatsApp. A reserva só fica confirmada após validação da nossa equipa.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="room-full-name"
            className="block text-xs font-semibold text-[#3A2309] mb-1.5"
          >
            Nome completo *
          </label>
          <input
            id="room-full-name"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
            placeholder="Ex.: Ana Paula Ferreira"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#3A2309]/20 rounded-md text-[#3A2309] placeholder:text-[#785D3D]/60 focus:outline-none focus:border-[#B68022]"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="room-phone"
            className="block text-xs font-semibold text-[#3A2309] mb-1.5"
          >
            Número de telefone / WhatsApp *
          </label>
          <input
            id="room-phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
            placeholder="Ex.: 923 000 000"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#3A2309]/20 rounded-md text-[#3A2309] placeholder:text-[#785D3D]/60 tabular-nums focus:outline-none focus:border-[#B68022]"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="room-category"
            className="block text-xs font-semibold text-[#3A2309] mb-1.5"
          >
            Quarto pretendido *
          </label>
          <select
            id="room-category"
            value={form.roomId}
            onChange={(e) => {
              const selected = rooms.find((r) => r.id === e.target.value);
              setForm((prev) => ({
                ...prev,
                roomId: e.target.value,
                roomName: selected?.name ?? e.target.value,
              }));
            }}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#3A2309]/20 rounded-md text-[#3A2309] focus:outline-none focus:border-[#B68022]"
          >
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room.name} ({room.category})
              </option>
            ))}
          </select>
          {errors.roomId && (
            <p className="mt-1 text-xs text-red-700">{errors.roomId}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="room-guests"
            className="block text-xs font-semibold text-[#3A2309] mb-1.5"
          >
            Número de hóspedes *
          </label>
          <select
            id="room-guests"
            value={form.guests}
            onChange={(e) => setForm((prev) => ({ ...prev, guests: e.target.value }))}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#3A2309]/20 rounded-md text-[#3A2309] tabular-nums focus:outline-none focus:border-[#B68022]"
          >
            <option value="1">1 hóspede</option>
            <option value="2">2 hóspedes</option>
            <option value="3">3 hóspedes</option>
            <option value="4">4 hóspedes</option>
            <option value="5">5+ hóspedes</option>
          </select>
          {errors.guests && (
            <p className="mt-1 text-xs text-red-700">{errors.guests}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="room-checkin"
            className="block text-xs font-semibold text-[#3A2309] mb-1.5"
          >
            Data de entrada *
          </label>
          <input
            id="room-checkin"
            type="date"
            min={today}
            required
            value={form.checkIn}
            onChange={(e) => setForm((prev) => ({ ...prev, checkIn: e.target.value }))}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#3A2309]/20 rounded-md text-[#3A2309] tabular-nums focus:outline-none focus:border-[#B68022]"
          />
          {errors.checkIn && (
            <p className="mt-1 text-xs text-red-700">{errors.checkIn}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="room-checkout"
            className="block text-xs font-semibold text-[#3A2309] mb-1.5"
          >
            Data de saída *
          </label>
          <input
            id="room-checkout"
            type="date"
            min={form.checkIn || today}
            required
            value={form.checkOut}
            onChange={(e) => setForm((prev) => ({ ...prev, checkOut: e.target.value }))}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#3A2309]/20 rounded-md text-[#3A2309] tabular-nums focus:outline-none focus:border-[#B68022]"
          />
          {errors.checkOut && (
            <p className="mt-1 text-xs text-red-700">{errors.checkOut}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="room-notes"
          className="block text-xs font-semibold text-[#3A2309] mb-1.5"
        >
          Observações
        </label>
        <textarea
          id="room-notes"
          rows={3}
          value={form.notes}
          onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
          placeholder="Hora prevista de chegada, preferência de cama, pedido especial..."
          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#3A2309]/20 rounded-md text-[#3A2309] placeholder:text-[#785D3D]/60 focus:outline-none focus:border-[#B68022]"
        />
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <span className="text-xs text-[#785D3D] tabular-nums">
          Atendimento oficial: +244 {contact.whatsappDisplay}
        </span>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-[#FDF9F2] bg-[#3A2309] hover:bg-[#593914] rounded-md transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68022]"
        >
          <MessageCircle className="w-4 h-4 text-[#E4B75F]" />
          <span>Continuar pelo WhatsApp</span>
        </button>
      </div>
    </form>
  );
}
