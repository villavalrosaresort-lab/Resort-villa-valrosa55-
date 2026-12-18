import {
  ArrowRight,
  ArrowUpRight,
  Instagram,
  MapPin,
  Pause,
  Phone,
  Play,
  Utensils,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { OFFICIAL_ASSETS } from '../config/resortData';
import { ResortCatalog, RouteKey } from '../types/resort';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { VillaValrosaLogo } from '../components/VillaValrosaLogo';

interface HomePageProps {
  catalog: ResortCatalog;
  onNavigate: (route: RouteKey) => void;
  onOpenRoomBooking: (roomId?: string) => void;
  onOpenTableBooking: () => void;
  onOpenGalleryImage: (galleryId: string) => void;
}

export function HomePage({
  catalog,
  onNavigate,
  onOpenRoomBooking,
  onOpenTableBooking,
  onOpenGalleryImage,
}: HomePageProps) {
  const { contact, highlights, rooms, restaurant, gallery, testimonials } = catalog;
  const featuredRooms = rooms.filter((r) => r.featured).slice(0, 2);
  const featuredGallery = gallery.filter((g) => !g.videoUrl).slice(0, 4);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPaused(false);
    } else {
      video.pause();
      setIsPaused(true);
    }
  };

  return (
    <div className="animate-fade-up">
      {/* 1. Hero com Vídeo Real por detrás da Apresentação Oficial */}
      <section className="relative min-h-[82vh] lg:min-h-[88vh] flex items-center justify-center overflow-hidden bg-[#1D1004]">
        <video
          ref={videoRef}
          src={OFFICIAL_ASSETS.heroVideo}
          poster={OFFICIAL_ASSETS.poolSunsetCascade}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Vídeo oficial do ambiente nocturno, piscina iluminada e esplanada do Villa Valrosa Resort"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Camada de contraste para leitura impecável mantendo o vídeo visível atrás */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#1C0F03]/75 via-[#1C0F03]/55 to-[#1C0F03]/88"
        />

        {/* Apresentação frontal desenhada segundo o cartaz/logótipo oficial */}
        <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center flex flex-col items-center">
          <p className="font-serif text-lg sm:text-2xl text-[#FDF7EC] tracking-wide">
            Venha nos visitar
          </p>

          <div
            aria-hidden="true"
            className="w-44 sm:w-64 h-[1px] bg-[#E4B75F]/80 my-4"
          />

          <div className="w-full max-w-[300px] sm:max-w-[340px]">
            <VillaValrosaLogo variant="light" />
          </div>

          <h1
            className="mt-5 font-serif font-medium text-[#FDF7EC] leading-[1.16] text-balance max-w-3xl"
            style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3.1rem)' }}
          >
            O melhor espaço para{' '}
            <span className="italic text-[#E4B75F]">relaxar, desfrutar</span>{' '}
            e criar{' '}
            <span className="italic text-[#E4B75F]">boas memórias.</span>
          </h1>

          {/* Linha dourada com marcador de localização ao centro, fiel ao cartaz */}
          <div className="w-full max-w-md flex items-center gap-4 my-6">
            <span aria-hidden="true" className="flex-1 h-[1px] bg-[#E4B75F]/75" />
            <MapPin className="w-5 h-5 text-[#E4B75F] shrink-0" />
            <span aria-hidden="true" className="flex-1 h-[1px] bg-[#E4B75F]/75" />
          </div>

          <p className="font-serif italic text-sm sm:text-base text-[#F7E5C6] leading-relaxed">
            Zango 2 zona industrial
            <br />
            por trás das bombas Sonangol
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenRoomBooking()}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium bg-[#B68022] hover:bg-[#936414] text-[#FDF7EC] rounded-md transition-colors cursor-pointer whitespace-nowrap shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDF7EC]"
            >
              <span>Reservar quarto</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenTableBooking}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#FDF7EC]/12 hover:bg-[#FDF7EC]/22 text-[#FDF7EC] border border-[#E4B75F]/55 rounded-md backdrop-blur-xs transition-colors cursor-pointer whitespace-nowrap"
            >
              <Utensils className="w-4 h-4 text-[#E4B75F]" />
              <span>Reservar mesa</span>
            </button>
          </div>
        </div>

        {/* Controlos discretos do vídeo de apresentação */}
        <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPaused ? 'Reproduzir vídeo de fundo' : 'Pausar vídeo de fundo'}
            className="w-10 h-10 rounded-full bg-[#1C0F03]/70 hover:bg-[#1C0F03]/90 text-[#FDF7EC] border border-[#E4B75F]/40 flex items-center justify-center transition-colors cursor-pointer"
          >
            {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Activar som do vídeo' : 'Silenciar vídeo'}
            className="w-10 h-10 rounded-full bg-[#1C0F03]/70 hover:bg-[#1C0F03]/90 text-[#FDF7EC] border border-[#E4B75F]/40 flex items-center justify-center transition-colors cursor-pointer"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </section>

      {/* 2. Apresentação Institucional inspirada directamente no Cartaz Oficial */}
      <section className="relative py-16 sm:py-24 valrosa-parchment-bg overflow-hidden border-b border-[#422607]/10">
        {/* Silhuetas subtis de palmeira nos cantos, fiéis à imagem enviada */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 220"
          className="pointer-events-none absolute -top-4 -left-4 w-44 sm:w-56 h-auto text-[#B68022]/18"
          fill="currentColor"
        >
          <path d="M12 10 C60 22 104 54 134 102 C95 72 52 44 12 10 Z" />
          <path d="M18 4 C74 10 124 32 162 70 C116 48 68 28 18 4 Z" />
          <path d="M4 26 C44 50 78 88 96 138 C64 98 34 62 4 26 Z" />
          <path d="M2 52 C28 84 48 122 56 168 C36 126 18 90 2 52 Z" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 220 220"
          className="pointer-events-none absolute -bottom-4 -right-4 w-44 sm:w-56 h-auto text-[#B68022]/18 rotate-180"
          fill="currentColor"
        >
          <path d="M12 10 C60 22 104 54 134 102 C95 72 52 44 12 10 Z" />
          <path d="M18 4 C74 10 124 32 162 70 C116 48 68 28 18 4 Z" />
          <path d="M4 26 C44 50 78 88 96 138 C64 98 34 62 4 26 Z" />
          <path d="M2 52 C28 84 48 122 56 168 C36 126 18 90 2 52 Z" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-wider text-[#B68022]">
                  Identidade & Apresentação Oficial
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#422607] leading-tight text-balance">
                  Bem-vindo ao Villa Valrosa Resort
                </h2>
              </div>

              <div className="h-[1px] w-28 bg-[#B68022]/70" />

              <p className="text-base text-[#593914] leading-relaxed">
                {catalog.about.introParagraph}
              </p>
              <p className="text-base text-[#593914] leading-relaxed">
                {catalog.about.philosophyText}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#422607]/12">
                <div>
                  <p className="text-xs text-[#785D3D]">Localização oficial</p>
                  <p className="text-sm font-medium text-[#422607] mt-1">
                    {contact.addressFull}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#785D3D]">Reservas & Atendimento</p>
                  <p className="text-sm font-medium text-[#422607] mt-1 tabular-nums">
                    WhatsApp +244 {contact.whatsappDisplay}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('sobre')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#422607] hover:text-[#B68022] transition-colors cursor-pointer"
                >
                  <span>Conhecer a identidade do resort</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex items-stretch">
              <div className="w-full rounded-xl overflow-hidden border border-[#B68022]/35 bg-[#FDF7EC] shadow-sm flex flex-col">
                <ImageWithFallback
                  src={contact.officialVisualAsset}
                  alt="Logótipo e cartaz oficial do Villa Valrosa Resort"
                  fallbackTitle="Villa Valrosa Resort"
                  className="w-full flex-1 min-h-[380px]"
                  imgClassName="w-full h-full object-cover"
                  loading="eager"
                />
                <div className="px-5 py-3.5 bg-[#FDF7EC] border-t border-[#B68022]/25 flex items-center justify-between gap-4 text-xs text-[#593914]">
                  <span>Logótipo e identidade oficial Villa Valrosa Resort</span>
                  <a
                    href={contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#422607] hover:text-[#B68022] whitespace-nowrap"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>{contact.instagramHandle}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Destaques do Resort (Assimetria editorial com numeração humana) */}
      <section className="py-16 sm:py-20 bg-[#F6ECD9]/60 border-y border-[#3A2309]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#B68022]">
                Experiência Villa Valrosa
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3A2309] text-balance">
                Estrutura pensada para o seu descanso e convívio
              </h2>
            </div>
            <p className="text-sm text-[#593914] max-w-md">
              Cada espaço do resort foi organizado para combinar sossego, boa mesa e atendimento próximo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {highlights.map((item) => (
              <article
                key={item.index}
                className="bg-[#FDF9F2] border border-[#3A2309]/10 rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#3A2309]">
                      {item.index}. {item.title}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base text-[#593914] leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <p className="pt-3 border-t border-[#3A2309]/8 text-xs text-[#785D3D]">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Quartos em Destaque */}
      <section className="py-16 sm:py-24 bg-[#FDF9F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-wider text-[#B68022]">
                Quartos & Acomodações
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3A2309]">
                Quartos em Destaque
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('quartos')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#3A2309] hover:text-[#B68022] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Ver todas as categorias</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredRooms.map((room) => (
              <article
                key={room.id}
                className="bg-white border border-[#3A2309]/12 rounded-xl overflow-hidden flex flex-col"
              >
                <div className="aspect-4/3 w-full">
                  <ImageWithFallback
                    src={room.imageUrl}
                    alt={room.imageAlt}
                    fallbackTitle={room.name}
                    fallbackSubtitle={room.capacityLabel}
                    className="w-full h-full"
                  />
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs text-[#785D3D]">
                      <span className="font-medium text-[#B68022]">{room.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{room.capacityLabel}</span>
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-[#3A2309]">
                      {room.name}
                    </h3>
                    <p className="text-sm text-[#593914] leading-relaxed">
                      {room.shortDescription}
                    </p>
                    <p className="text-xs text-[#785D3D] pt-1">
                      {room.amenities.join(' · ')}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#3A2309]/10 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#785D3D]">Valor da estadia</p>
                      <p className="text-sm font-semibold text-[#3A2309]">
                        {room.priceLabel}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenRoomBooking(room.id)}
                      className="px-5 py-2.5 text-sm font-medium bg-[#3A2309] hover:bg-[#593914] text-[#FDF9F2] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Reservar quarto
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Restaurante em Destaque */}
      <section className="py-16 sm:py-24 bg-[#3A2309] text-[#FDF9F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex items-stretch">
              <div className="w-full rounded-xl overflow-hidden border border-[#E4B75F]/25">
                <ImageWithFallback
                  src={restaurant.heroImageUrl}
                  alt="Salão e esplanada do Restaurante Villa Valrosa ao entardecer"
                  fallbackTitle={restaurant.name}
                  className="w-full h-full min-h-[320px]"
                />
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold tracking-wider text-[#E4B75F]">
                  Gastronomia Villa Valrosa
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FDF9F2] text-balance">
                  {restaurant.name}
                </h2>
              </div>

              <p className="text-base text-[#EADBC2] leading-relaxed">
                {restaurant.description}
              </p>

              <div className="space-y-2 pt-2 border-t border-[#FDF9F2]/15 text-sm text-[#EADBC2]">
                <p>
                  <span className="text-[#E4B75F] font-medium">Esplanada & Piscina:</span>{' '}
                  Almoços, tardes junto à cascata e jantares mediante reserva.
                </p>
                <p>
                  <span className="text-[#E4B75F] font-medium">Preços & Ementa:</span>{' '}
                  Confirmar o preço a partir do WhatsApp.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onOpenTableBooking}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#B68022] hover:bg-[#936414] text-[#FDF9F2] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Reservar mesa</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('restaurante')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-[#FDF9F2]/30 hover:bg-[#FDF9F2]/10 text-[#FDF9F2] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Ver ementa</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Galeria em Destaque */}
      <section className="py-16 sm:py-24 bg-[#FDF9F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-wider text-[#B68022]">
                Espaços & Ambiente
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3A2309]">
                Galeria do Resort
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('galeria')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#3A2309] hover:text-[#B68022] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Abrir galeria completa</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredGallery.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenGalleryImage(item.id)}
                className="group text-left bg-white border border-[#3A2309]/10 rounded-xl overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68022]"
              >
                <div className="aspect-4/3 w-full overflow-hidden">
                  <ImageWithFallback
                    src={item.imageUrl}
                    alt={item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-103"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs text-[#B68022] font-medium">{item.category}</p>
                  <p className="font-serif text-base font-semibold text-[#3A2309] mt-1">
                    {item.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Testemunhos (Transparentes / Configuráveis) */}
      <section className="py-16 sm:py-20 bg-[#F6ECD9]/55 border-y border-[#3A2309]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[#B68022]">
              Experiência dos Visitantes
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3A2309]">
              Impressões & Hospitalidade
            </h2>
            <p className="text-xs text-[#785D3D]">
              Espaço estruturado para receber as avaliações oficiais de hóspedes provenientes do Google Maps e Instagram.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <blockquote
                key={t.id}
                className="bg-[#FDF9F2] border border-[#3A2309]/10 rounded-xl p-6 flex flex-col justify-between gap-5"
              >
                <p className="font-serif italic text-base sm:text-lg text-[#3A2309] leading-relaxed">
                  “{t.quote}”
                </p>
                <footer className="pt-4 border-t border-[#3A2309]/10 space-y-1">
                  <p className="text-sm font-semibold text-[#3A2309]">{t.author}</p>
                  <p className="text-xs text-[#785D3D]">{t.context}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Contactos & Localização Rápida */}
      <section className="py-16 sm:py-20 bg-[#FDF9F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#3A2309]/12 rounded-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold tracking-wider text-[#B68022]">
                Visite-nos em Luanda
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#3A2309] text-balance">
                Zango 2, Zona Industrial — por trás das bombas Sonangol
              </h2>
              <p className="text-sm sm:text-base text-[#593914] max-w-2xl">
                Fale directamente com a nossa equipa pelo WhatsApp oficial para reservas de quartos, mesas no restaurante ou informações de acesso.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4 text-sm">
                <a
                  href={`https://wa.me/${contact.whatsappE164}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 font-medium bg-[#3A2309] hover:bg-[#593914] text-[#FDF9F2] rounded-md transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#E4B75F]" />
                  <span className="tabular-nums">WhatsApp +244 {contact.whatsappDisplay}</span>
                </a>

                <a
                  href={contact.googleMapsShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-3 font-medium border border-[#3A2309]/20 hover:bg-[#F6ECD9] text-[#3A2309] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Abrir Google Maps</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={() => onNavigate('contactos')}
                  className="text-sm font-semibold text-[#B68022] hover:text-[#936414] underline underline-offset-4 px-2 py-2 cursor-pointer"
                >
                  Ver todos os contactos e horários
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-[#3A2309]/12 h-64 bg-[#F6ECD9]">
                <iframe
                  title="Localização Villa Valrosa Resort em Zango 2"
                  src={`https://www.google.com/maps?q=${contact.googleMapsEmbedQuery}&output=embed`}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
