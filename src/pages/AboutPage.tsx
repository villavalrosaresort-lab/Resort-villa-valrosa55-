import { ArrowRight, Check, Instagram, MapPin } from 'lucide-react';
import { OFFICIAL_ASSETS } from '../config/resortData';
import { ResortCatalog, RouteKey } from '../types/resort';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { VillaValrosaLogo } from '../components/VillaValrosaLogo';

interface AboutPageProps {
  catalog: ResortCatalog;
  onNavigate: (route: RouteKey) => void;
  onOpenRoomBooking: () => void;
}

export function AboutPage({
  catalog,
  onNavigate,
  onOpenRoomBooking,
}: AboutPageProps) {
  const { about, contact } = catalog;

  return (
    <div className="animate-fade-up">
      {/* Page Header */}
      <section className="py-14 sm:py-20 bg-[#F6ECD9]/60 border-b border-[#3A2309]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold tracking-wider text-[#B68022]">
                Sobre o Resort
              </p>
              <h1
                className="font-serif font-semibold text-[#3A2309] leading-tight text-balance"
                style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.25rem)' }}
              >
                {about.heroHeadline}
              </h1>
              <p className="text-base sm:text-lg text-[#593914] leading-relaxed max-w-2xl">
                {about.introParagraph}
              </p>
            </div>
            <div className="lg:col-span-5 flex lg:justify-end">
              <div className="bg-[#FDF9F2] border border-[#3A2309]/12 rounded-xl p-6 w-full max-w-sm flex flex-col items-center text-center">
                <VillaValrosaLogo />
                <p className="mt-3 text-xs text-[#785D3D] italic font-serif">
                  “{contact.tagline}”
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filosofia, Identidade & Material Oficial */}
      <section className="py-16 sm:py-20 bg-[#FDF9F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 space-y-6 flex flex-col justify-center">
              <div className="space-y-3">
                <h2 className="font-serif text-3xl font-semibold text-[#3A2309]">
                  {about.philosophyTitle}
                </h2>
                <p className="text-base text-[#593914] leading-relaxed">
                  {about.philosophyText}
                </p>
              </div>

              <div className="p-6 rounded-xl bg-[#F6ECD9]/60 border border-[#3A2309]/10 space-y-2">
                <h3 className="font-serif text-xl font-semibold text-[#3A2309]">
                  {about.historyTitle}
                </h3>
                <p className="text-sm text-[#593914] leading-relaxed">
                  {about.historyText}
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <h3 className="font-serif text-xl font-semibold text-[#3A2309]">
                  A Experiência Oferecida
                </h3>
                <ul className="space-y-2.5">
                  {about.experiencePoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-[#593914]"
                    >
                      <Check className="w-4 h-4 text-[#B68022] shrink-0 mt-1" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
              <div className="rounded-xl overflow-hidden border border-[#3A2309]/12 bg-white flex flex-col">
                <ImageWithFallback
                  src={contact.officialVisualAsset}
                  alt="Convite oficial Villa Valrosa Resort"
                  fallbackTitle="Identidade Oficial"
                  className="w-full flex-1 min-h-[280px]"
                />
                <div className="p-4 text-xs text-[#593914] border-t border-[#3A2309]/10">
                  Comunicação oficial do resort · {contact.addressShort}
                </div>
              </div>
              <div className="rounded-xl overflow-hidden border border-[#3A2309]/12 bg-white flex flex-col">
                <ImageWithFallback
                  src={OFFICIAL_ASSETS.poolSunsetCascade}
                  alt="Piscina com cascata do Villa Valrosa Resort ao pôr-do-sol"
                  fallbackTitle="Piscina & Lazer"
                  className="w-full flex-1 min-h-[280px]"
                />
                <div className="p-4 text-xs text-[#593914] border-t border-[#3A2309]/10">
                  Piscina ampla com cascata e zonas exteriores em Zango 2
                </div>
              </div>
            </div>
          </div>

          {/* Nota de transparência configurável */}
          <div className="p-5 rounded-xl bg-white border border-[#3A2309]/12 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-medium text-[#3A2309]">
                {about.provisionalNotice}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#785D3D]">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#B68022]" />
                  {contact.addressFull}
                </span>
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#3A2309]"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#B68022]" />
                  {contact.instagramHandle}
                </a>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenRoomBooking}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#3A2309] hover:bg-[#593914] text-[#FDF9F2] rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Reservar quarto</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('restaurante')}
                className="px-5 py-2.5 text-sm font-medium border border-[#3A2309]/20 hover:bg-[#F6ECD9] text-[#3A2309] rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                Ver Restaurante
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
