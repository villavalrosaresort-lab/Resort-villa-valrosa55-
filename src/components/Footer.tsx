import { ArrowUpRight, Instagram, MapPin, Phone } from 'lucide-react';
import { ResortContactInfo, RouteKey } from '../types/resort';
import { VillaValrosaLogo } from './VillaValrosaLogo';

interface FooterProps {
  contact: ResortContactInfo;
  onNavigate: (route: RouteKey) => void;
  onOpenRoomBooking: () => void;
  onOpenTableBooking: () => void;
}

export function Footer({
  contact,
  onNavigate,
  onOpenRoomBooking,
  onOpenTableBooking,
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#3A2309] text-[#FDF9F2] border-t border-[#B68022]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#FDF9F2]/12">
          {/* Brand column */}
          <div className="md:col-span-5 space-y-5">
            <div className="max-w-[230px]">
              <VillaValrosaLogo variant="light" />
            </div>
            <p className="text-sm text-[#EADBC2] leading-relaxed max-w-sm">
              {contact.tagline}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={`https://wa.me/${contact.whatsappE164}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#FDF9F2] hover:text-[#E4B75F] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#E4B75F]" />
                <span className="tabular-nums">+244 {contact.whatsappDisplay}</span>
              </a>
              <span aria-hidden="true" className="text-[#FDF9F2]/30">·</span>
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-[#FDF9F2] hover:text-[#E4B75F] transition-colors whitespace-nowrap"
              >
                <Instagram className="w-4 h-4 text-[#E4B75F]" />
                <span>{contact.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Navigation mirror */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-serif text-base font-semibold text-[#E4B75F]">
              Explorar o Resort
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EADBC2]">
              {(
                [
                  { key: 'inicio', label: 'Página Inicial' },
                  { key: 'sobre', label: 'Sobre o Resort' },
                  { key: 'quartos', label: 'Quartos e Acomodações' },
                  { key: 'restaurante', label: 'Restaurante & Ementa' },
                  { key: 'reservar-quarto', label: 'Reservar Quarto' },
                  { key: 'reservar-mesa', label: 'Reservar Mesa' },
                  { key: 'galeria', label: 'Galeria de Espaços' },
                  { key: 'contactos', label: 'Localização & Contactos' },
                ] as { key: RouteKey; label: string }[]
              ).map((item) => (
                <li key={item.key}>
                  <a
                    href={`#/${item.key}`}
                    onClick={(e) => {
                      e.preventDefault();
                      if (item.key === 'reservar-quarto') {
                        onOpenRoomBooking();
                      } else if (item.key === 'reservar-mesa') {
                        onOpenTableBooking();
                      } else {
                        onNavigate(item.key);
                      }
                    }}
                    className="hover:text-[#FDF9F2] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Reservations */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-serif text-base font-semibold text-[#E4B75F]">
              Localização & Reservas
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-[#EADBC2] leading-relaxed">
              <MapPin className="w-4 h-4 text-[#E4B75F] shrink-0 mt-0.5" />
              <p>
                {contact.addressFull}
                <br />
                {contact.city}, {contact.country}
              </p>
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenRoomBooking}
                className="px-4 py-2 text-xs font-medium bg-[#B68022] hover:bg-[#936414] text-[#FDF9F2] rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                Reservar quarto
              </button>
              <button
                type="button"
                onClick={onOpenTableBooking}
                className="px-4 py-2 text-xs font-medium bg-[#FDF9F2]/12 hover:bg-[#FDF9F2]/20 text-[#FDF9F2] border border-[#E4B75F]/40 rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                Reservar mesa
              </button>
              <a
                href={contact.googleMapsShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium border border-[#FDF9F2]/25 text-[#FDF9F2] hover:bg-[#FDF9F2]/10 rounded-md transition-colors whitespace-nowrap"
              >
                <span>Abrir no Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#EADBC2]/75">
          <p>
            © {year} {contact.name}. Todos os direitos reservados.
          </p>
          <p>
            Reservas validadas pela recepção via WhatsApp oficial · Estrutura preparada para integração Gozo.
          </p>
        </div>
      </div>
    </footer>
  );
}
