import { RESORT_CONFIG } from '../config/resortData';
import {
  ResortCatalog,
  RestaurantReservationForm,
  RoomReservationForm,
} from '../types/resort';

/**
 * Adaptador preparado para futura integração externa com a plataforma Gozo.
 * Mantém o website público 100% operacional de forma independente hoje,
 * permitindo ligar endpoints externos via variáveis de ambiente VITE_GOZO_*
 * sem necessidade de alterar componentes da interface.
 */

export interface GozoIntegrationConfig {
  apiBaseUrl: string | null;
  tenantSlug: string;
  enabled: boolean;
}

export interface GozoBookingIntentPayload {
  source: 'villa-valrosa-web';
  type: 'room_reservation' | 'table_reservation';
  createdAtIso: string;
  customerName: string;
  customerPhone: string;
  whatsappTarget: string;
  details: Record<string, string>;
}

const gozoEnvUrl =
  typeof import.meta !== 'undefined' &&
  import.meta.env &&
  typeof import.meta.env.VITE_GOZO_API_URL === 'string'
    ? import.meta.env.VITE_GOZO_API_URL.trim()
    : '';

export const GOZO_CONFIG: GozoIntegrationConfig = {
  apiBaseUrl: gozoEnvUrl.length > 0 ? gozoEnvUrl : null,
  tenantSlug: 'villa-valrosa-resort',
  enabled: gozoEnvUrl.length > 0,
};

/**
 * Obtém o catálogo público do resort.
 * Quando a plataforma Gozo estiver ligada, sincroniza tarifas, quartos, ementa e horários
 * fazendo fallback automático para a configuração local em caso de indisponibilidade.
 */
export async function fetchResortCatalog(): Promise<ResortCatalog> {
  if (!GOZO_CONFIG.enabled || !GOZO_CONFIG.apiBaseUrl) {
    return RESORT_CONFIG;
  }

  try {
    const response = await fetch(
      `${GOZO_CONFIG.apiBaseUrl}/public/tenants/${GOZO_CONFIG.tenantSlug}/catalog`,
      {
        headers: { Accept: 'application/json' },
      }
    );

    if (!response.ok) {
      return RESORT_CONFIG;
    }

    const remoteData = (await response.json()) as Partial<ResortCatalog>;
    return {
      ...RESORT_CONFIG,
      ...remoteData,
      contact: {
        ...RESORT_CONFIG.contact,
        ...(remoteData.contact ?? {}),
      },
    };
  } catch {
    return RESORT_CONFIG;
  }
}

export function buildRoomWhatsAppMessage(form: RoomReservationForm): string {
  const lines = [
    '*PEDIDO DE RESERVA DE ALOJAMENTO — VILLA VALROSA RESORT*',
    '',
    `*Nome completo:* ${form.fullName.trim()}`,
    `*Telefone:* ${form.phone.trim()}`,
    `*Quarto pretendido:* ${form.roomName}`,
    `*Data de entrada (Check-in):* ${formatDatePt(form.checkIn)}`,
    `*Data de saída (Check-out):* ${formatDatePt(form.checkOut)}`,
    `*Número de hóspedes:* ${form.guests}`,
  ];

  if (form.notes.trim()) {
    lines.push(`*Observações:* ${form.notes.trim()}`);
  }

  lines.push(
    '',
    '_Solicitação enviada através do website oficial. Aguardamos confirmação de disponibilidade pela equipa Villa Valrosa Resort._'
  );

  return lines.join('\n');
}

export function buildRestaurantWhatsAppMessage(
  form: RestaurantReservationForm
): string {
  const lines = [
    '*PEDIDO DE RESERVA DE MESA — RESTAURANTE VILLA VALROSA*',
    '',
    `*Nome completo:* ${form.fullName.trim()}`,
    `*Telefone:* ${form.phone.trim()}`,
    `*Data pretendida:* ${formatDatePt(form.date)}`,
    `*Horário:* ${form.time}`,
    `*Número de pessoas:* ${form.guests}`,
    `*Preferência de mesa:* ${form.tablePreference}`,
    `*Ocasião especial:* ${form.occasion}`,
  ];

  if (form.notes.trim()) {
    lines.push(`*Observações:* ${form.notes.trim()}`);
  }

  lines.push(
    '',
    '_Solicitação enviada através do website oficial. Aguardamos validação da equipa do restaurante._'
  );

  return lines.join('\n');
}

export function buildWhatsAppUrl(phoneE164: string, message: string): string {
  const cleanDigits = phoneE164.replace(/\D/g, '');
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

/**
 * Abre o link do WhatsApp de forma síncrona dentro da interacção do utilizador
 * usando um elemento <a> nativo (evita bloqueios de popup e window.open).
 */
export function triggerWhatsAppLink(url: string): void {
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

/**
 * Regista de forma não bloqueante a intenção de reserva quando a integração
 * externa Gozo estiver configurada, preservando o encaminhamento imediato para o WhatsApp.
 */
export async function syncBookingIntentWithGozo(
  payload: GozoBookingIntentPayload
): Promise<void> {
  if (!GOZO_CONFIG.enabled || !GOZO_CONFIG.apiBaseUrl) {
    return;
  }

  try {
    await fetch(
      `${GOZO_CONFIG.apiBaseUrl}/public/tenants/${GOZO_CONFIG.tenantSlug}/booking-intents`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }
    );
  } catch {
    // Nunca bloqueia o encaminhamento do visitante para o WhatsApp oficial
  }
}

function formatDatePt(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}
