import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { RouteKey } from '../types/resort';
import { VillaValrosaLogo } from './VillaValrosaLogo';

interface HeaderProps {
  currentRoute: RouteKey;
  onNavigate: (route: RouteKey) => void;
  onOpenRoomBooking: () => void;
}

const NAV_ITEMS: { key: RouteKey; label: string }[] = [
  { key: 'sobre', label: 'Sobre' },
  { key: 'quartos', label: 'Quartos' },
  { key: 'restaurante', label: 'Restaurante' },
  { key: 'galeria', label: 'Galeria' },
  { key: 'contactos', label: 'Contactos' },
];

export function Header({
  currentRoute,
  onNavigate,
  onOpenRoomBooking,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (route: RouteKey) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FDF9F2]/95 backdrop-blur-md border-b border-[#3A2309]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand mark */}
        <a
          href="#/inicio"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('inicio');
          }}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B68022] rounded-sm shrink-0 whitespace-nowrap"
          aria-label="Villa Valrosa Resort - Página Inicial"
        >
          <VillaValrosaLogo compact />
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#593914]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.key;
            return (
              <a
                key={item.key}
                href={`#/${item.key}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.key);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B68022] ${
                  isActive
                    ? 'text-[#3A2309] font-semibold'
                    : 'text-[#593914] hover:text-[#3A2309]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#B68022] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile drawer button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenRoomBooking}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#FDF9F2] bg-[#3A2309] hover:bg-[#593914] rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68022]"
          >
            Reservar quarto
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#3A2309]/15 text-[#3A2309] hover:bg-[#F6ECD9] transition-colors cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#3A2309]/10 bg-[#FDF9F2] px-4 py-5 space-y-2">
          <a
            href="#/inicio"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('inicio');
            }}
            className={`block px-3 py-3 rounded-md text-base font-medium transition-colors ${
              currentRoute === 'inicio'
                ? 'bg-[#F6ECD9] text-[#3A2309]'
                : 'text-[#593914] hover:bg-[#F6ECD9]/60'
            }`}
          >
            Início
          </a>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.key}
              href={`#/${item.key}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.key);
              }}
              className={`block px-3 py-3 rounded-md text-base font-medium transition-colors ${
                currentRoute === item.key
                  ? 'bg-[#F6ECD9] text-[#3A2309]'
                  : 'text-[#593914] hover:bg-[#F6ECD9]/60'
              }`}
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3 border-t border-[#3A2309]/10">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRoomBooking();
              }}
              className="w-full py-3 px-4 text-sm font-medium text-[#FDF9F2] bg-[#3A2309] hover:bg-[#593914] rounded-md transition-colors cursor-pointer"
            >
              Reservar quarto
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
