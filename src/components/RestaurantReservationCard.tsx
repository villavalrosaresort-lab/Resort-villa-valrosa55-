import { AlertCircle, CheckCircle2, Copy, ExternalLink, MessageCircle, Utensils } from 'lucide-react';
import React, { useMemo, useRef, useState } from 'react';
import {
  buildRestaurantWhatsAppMessage,
  buildWhatsAppUrl,
  syncBookingIntentWithGozo,
  triggerWhatsAppLink,
} from '../services/gozoAdapter';
import { ResortCatalog, RestaurantReservationForm } from '../types/resort';

interface RestaurantReservationCardProps {
  catalog: ResortCatalog;
  embedded?: boolean;
  onSuccessClose?: () => void;
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function RestaurantReservationCard({
  catalog,
  embedded = false,
  onSuccessClose,
}: RestaurantReservationCardProps) {
  const today = useMemo(() => getTodayIso(), []);
  const { restaurant, contact } = catalog;

  const [form, setForm] = useState<RestaurantReservationForm>({
    fullName: '',
    phone: '',
    date: '',
    time: restaurant.timeSlots[4] ?? '19:30',
    guests: '2',
    tablePreference: restaurant.tablePreferences[0] ?? 'Sem preferência',
    occasion: restaurant.specialOccasions[0] ?? 'Refeição Casual',
    notes: '',
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof RestaurantReservationForm, string>>
  >({});
  const [preparedPayload, setPreparedPayload] = useState<{
    message: string;
    whatsappUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const launchLinkRef = useRef<HTMLAnchorElement | null>(null);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof RestaurantReservationForm, string>> = {};

    if (form.fullName.trim().length < 3) {
      nextErrors.fullName = 'Indique o seu nome completo.';
    }

    const phoneDigits = form.phone.replace(/\D/g, '');
    if (phoneDigits.length < 9) {
      nextErrors.phone = 'Indique um telefone ou WhatsApp válido (mín. 9 dígitos).';
    }

    if (!form.date) {
      nextErrors.date = 'Seleccione a data pretendida.';
    } else if (form.date < today) {
      nextErrors.date = 'A data não pode ser anterior a hoje.';
    }

    if (!form.time) {
      nextErrors.time = 'Seleccione um horário.';
    }

    const guestsNum = Number(form.guests);
    if (!Number.isFinite(guestsNum) || guestsNum < 1 || guestsNum > 30) {
      nextErrors.guests = 'Indique entre 1 e 30 pessoas.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const message = buildRestaurantWhatsAppMessage(form);
    const whatsappUrl = buildWhatsAppUrl(contact.whatsappE164, message);

    setPreparedPayload({ message, whatsappUrl });

    void syncBookingIntentWithGozo({
      source: 'villa-valrosa-web',
      type: 'table_reservation',
      createdAtIso: new Date().toISOString(),
      customerName: form.fullName.trim(),
      customerPhone: form.phone.trim(),
      whatsappTarget: contact.whatsappE164,
      details: {
        date: form.date,
        time: form.time,
        guests: form.guests,
        tablePreference: form.tablePreference,
        occasion: form.occasion,
        notes: form.notes.trim(),
      },
    });

    triggerWhatsAppLink(whatsappUrl);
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

  return (
    <div
      className={
        embedded
          ? ''
          : 'bg-white border border-[#3A2309]/12 rounded-xl p-6 sm:p-8 shadow-sm'
      }
    >
      {!embedded && (
        <div className="flex items-start gap-3 pb-5 mb-6 border-b border-[#3A2309]/10">
          <div className="w-10 h-10 rounded-lg bg-[#F6ECD9] flex items-center justify-center text-[#B68022] shrink-0">
            <Utensils className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif text-2xl font-semibold text-[#3A2309]">
              Reservar Mesa no Restaurante
            </h3>
            <p className="text-sm text-[#593914] mt-1">
              Organize a sua refeição ou ocasião especial e envie o pedido directamente pelo WhatsApp.
            </p>
          </div>
        </div>
      )}

      {preparedPayload ? (
        <div className="space-y-5">
          <div className="p-4 rounded-lg bg-[#F6ECD9] border border-[#B68022]/30 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#B68022] shrink-0 mt-0.5" />
            <div className="space-y-1 text-sm">
              <p className="font-semibold text-[#3A2309]">
                Pedido de mesa pronto para o WhatsApp
              </p>
              <p className="text-[#593914]">
                A sua mesa ficará sujeita à confirmação da nossa equipa do restaurante pelo WhatsApp oficial.
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-[#3A2309]/12 bg-[#FDF9F2] p-4">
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
              <span>Enviar pelo WhatsApp</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={handleCopyMessage}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#3A2309] border border-[#3A2309]/20 hover:bg-[#F6ECD9] rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              <Copy className="w-4 h-4" />
              <span>{copied ? 'Copiado' : 'Copiar mensagem'}</span>
            </button>

            <button
              type="button"
              onClick={() => setPreparedPayload(null)}
              className="text-sm font-medium text-[#785D3D] hover:text-[#3A2309] underline underline-offset-4 px-2 py-2 cursor-pointer"
            >
              Alterar pedido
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
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="p-3.5 rounded-lg bg-[#F6ECD9]/80 border border-[#B68022]/25 flex items-start gap-2.5 text-xs sm:text-sm text-[#593914]">
            <AlertCircle className="w-4 h-4 text-[#B68022] shrink-0 mt-0.5" />
            <p>
              A disponibilidade da mesa e a preparação de ocasiões especiais são confirmadas pela equipa no WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="rest-full-name"
                className="block text-xs font-semibold text-[#3A2309] mb-1.5"
              >
                Nome completo *
              </label>
              <input
                id="rest-full-name"
                type="text"
                required
                value={form.fullName}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, fullName: e.target.value }))
                }
                placeholder="Ex.: Carlos Eduardo Silva"
                className="w-full px-3.5 py-2.5 text-sm bg-[#FDF9F2] border border-[#3A2309]/20 rounded-md text-[#3A2309] placeholder:text-[#785D3D]/60 focus:outline-none focus:border-[#B68022]"
              />
              {errors.fullName && (
                <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="rest-phone"
                className="block text-xs font-semibold text-[#3A2309] mb-1.5"
              >
                Número de telefone *
              </label>
              <input
                id="rest-phone"
                type="tel"
                required
                value={form.phone}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, phone: e.target.value }))
                }
                placeholder="Ex.: 936 000 000"
                className="w-full px-3.5 py-2.5 text-sm bg-[#FDF9F2] border border-[#3A2309]/20 rounded-md text-[#3A2309] placeholder:text-[#785D3D]/60 tabular-nums focus:outline-none focus:border-[#B68022]"
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="rest-date"
                className="block text-xs font-semibold text-[#3A2309] mb-1.5"
              >
                Data da reserva *
              </label>
              <input
                id="rest-date"
                type="date"
                min={today}
                required
                value={form.date}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, date: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 text-sm bg-[#FDF9F2] border border-[#3A2309]/20 rounded-md text-[#3A2309] tabular-nums focus:outline-none focus:border-[#B68022]"
              />
              {errors.date && (
                <p className="mt-1 text-xs text-red-700">{errors.date}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="rest-time"
                className="block text-xs font-semibold text-[#3A2309] mb-1.5"
              >
                Horário pretendido *
              </label>
              <select
                id="rest-time"
                value={form.time}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, time: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 text-sm bg-[#FDF9F2] border border-[#3A2309]/20 rounded-md text-[#3A2309] tabular-nums focus:outline-none focus:border-[#B68022]"
              >
                {restaurant.timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
              {errors.time && (
                <p className="mt-1 text-xs text-red-700">{errors.time}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="rest-guests"
                className="block text-xs font-semibold text-[#3A2309] mb-1.5"
              >
                Número de pessoas *
              </label>
              <input
                id="rest-guests"
                type="number"
                min={1}
                max={30}
                required
                value={form.guests}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, guests: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 text-sm bg-[#FDF9F2] border border-[#3A2309]/20 rounded-md text-[#3A2309] tabular-nums focus:outline-none focus:border-[#B68022]"
              />
              {errors.guests && (
                <p className="mt-1 text-xs text-red-700">{errors.guests}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="rest-table-pref"
                className="block text-xs font-semibold text-[#3A2309] mb-1.5"
              >
                Preferência de mesa
              </label>
              <select
                id="rest-table-pref"
                value={form.tablePreference}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, tablePreference: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 text-sm bg-[#FDF9F2] border border-[#3A2309]/20 rounded-md text-[#3A2309] focus:outline-none focus:border-[#B68022]"
              >
                {restaurant.tablePreferences.map((pref) => (
                  <option key={pref} value={pref}>
                    {pref}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="rest-occasion"
                className="block text-xs font-semibold text-[#3A2309] mb-1.5"
              >
                Ocasião especial
              </label>
              <select
                id="rest-occasion"
                value={form.occasion}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, occasion: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 text-sm bg-[#FDF9F2] border border-[#3A2309]/20 rounded-md text-[#3A2309] focus:outline-none focus:border-[#B68022]"
              >
                {restaurant.specialOccasions.map((occ) => (
                  <option key={occ} value={occ}>
                    {occ}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="rest-notes"
              className="block text-xs font-semibold text-[#3A2309] mb-1.5"
            >
              Observações adicionais
            </label>
            <textarea
              id="rest-notes"
              rows={3}
              value={form.notes}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, notes: e.target.value }))
              }
              placeholder="Alergias alimentares, cadeira para criança, pedido de decoração..."
              className="w-full px-3.5 py-2.5 text-sm bg-[#FDF9F2] border border-[#3A2309]/20 rounded-md text-[#3A2309] placeholder:text-[#785D3D]/60 focus:outline-none focus:border-[#B68022]"
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs text-[#785D3D] tabular-nums">
              WhatsApp Restaurante: +244 {contact.whatsappDisplay}
            </span>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-[#FDF9F2] bg-[#B68022] hover:bg-[#936414] rounded-md transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A2309]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Continuar pelo WhatsApp</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
