import { MessageCircle } from 'lucide-react';
import { ResortContactInfo } from '../types/resort';

interface FloatingWhatsAppProps {
  contact: ResortContactInfo;
}

export function FloatingWhatsApp({ contact }: FloatingWhatsAppProps) {
  const quickMessage = encodeURIComponent(
    'Olá equipa Villa Valrosa Resort! Gostaria de obter informações sobre disponibilidade e reservas.'
  );
  const href = `https://wa.me/${contact.whatsappE164}?text=${quickMessage}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Contactar Villa Valrosa Resort pelo WhatsApp (+244 ${contact.whatsappDisplay})`}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#3A2309] hover:bg-[#593914] text-[#FDF9F2] border border-[#B68022]/50 shadow-lg transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68022]"
    >
      <MessageCircle className="w-5 h-5 text-[#E4B75F] shrink-0" />
      <span className="hidden sm:inline text-sm font-medium whitespace-nowrap">
        WhatsApp Oficial
      </span>
    </a>
  );
}
