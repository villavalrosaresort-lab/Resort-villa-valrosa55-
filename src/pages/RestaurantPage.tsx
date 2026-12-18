import { Clock, MessageCircle, Utensils } from 'lucide-react';
import { useRef, useState } from 'react';
import { MenuCategory, ResortCatalog } from '../types/resort';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { RestaurantReservationCard } from '../components/RestaurantReservationCard';

interface RestaurantPageProps {
  catalog: ResortCatalog;
  onOpenTableBooking?: () => void;
}

type CategoryFilter = 'Todos' | MenuCategory;

const MENU_CATEGORIES: CategoryFilter[] = [
  'Todos',
  'Pratos da Terra & Peixe',
  'Carnes & Grelhados',
  'Pizzas & Burgers',
  'Bebidas & Cocktails',
];

export function RestaurantPage({
  catalog,
  onOpenTableBooking,
}: RestaurantPageProps) {
  const { restaurant, schedules, contact } = catalog;
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('Todos');
  const bookingRef = useRef<HTMLDivElement | null>(null);

  const filteredMenu =
    activeCategory === 'Todos'
      ? restaurant.menu
      : restaurant.menu.filter((item) => item.category === activeCategory);

  const restaurantSchedule = schedules.find((s) =>
    s.service.toLowerCase().includes('restaurante')
  );

  const scrollToBooking = () => {
    bookingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="animate-fade-up">
      {/* Gastronomic Hero */}
      <section className="relative bg-[#241504] text-[#FDF7EC] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-xs font-semibold tracking-wider text-[#E4B75F]">
                Experiência Gastronómica Independente
              </p>
              <h1
                className="font-serif font-semibold text-[#FDF7EC] leading-tight text-balance"
                style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.35rem)' }}
              >
                {restaurant.name}
              </h1>
              <p className="text-base sm:text-lg text-[#F7E5C6] leading-relaxed">
                {restaurant.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1 text-sm text-[#F7E5C6]">
                <span className="inline-flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#E4B75F]" />
                  <span>
                    {restaurantSchedule?.hours ?? 'Almoços e jantares mediante reserva'}
                  </span>
                </span>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    if (onOpenTableBooking) {
                      onOpenTableBooking();
                    } else {
                      scrollToBooking();
                    }
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#B68022] hover:bg-[#936414] text-[#FDF7EC] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Utensils className="w-4 h-4" />
                  <span>Reservar mesa</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
              <div className="sm:col-span-2 rounded-xl overflow-hidden border border-[#E4B75F]/25 aspect-16/9">
                <ImageWithFallback
                  src={restaurant.heroImageUrl}
                  alt="Esplanada e mesas junto à piscina do Restaurante Villa Valrosa ao pôr-do-sol"
                  fallbackTitle={restaurant.name}
                  className="w-full h-full"
                  loading="eager"
                />
              </div>
              <div className="rounded-xl overflow-hidden border border-[#E4B75F]/20 aspect-4/3">
                <ImageWithFallback
                  src={restaurant.signatureDishImageUrl}
                  alt="Cacusso grelhado tradicional servido no Restaurante Villa Valrosa"
                  fallbackTitle="Pratos da Terra"
                  className="w-full h-full"
                />
              </div>
              <div className="rounded-xl bg-[#422607] border border-[#E4B75F]/20 p-5 flex flex-col justify-between">
                <p className="text-xs font-medium text-[#E4B75F]">
                  Ambiente & Serviço
                </p>
                <p className="font-serif text-lg text-[#FDF7EC] leading-snug">
                  {restaurant.subtitle}
                </p>
                <p className="text-xs text-[#F7E5C6]/85">
                  Aberto a hóspedes e visitantes em Zango 2.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-16 sm:py-20 bg-[#FDF7EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#B68022]">
                Ementa Real do Restaurante
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#422607]">
                Pratos & Bebidas
              </h2>
              <p className="text-sm text-[#593914]">
                {restaurant.ambianceNote}
              </p>
            </div>
          </div>

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Categorias do menu gastronómico"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F7E5C6] border border-[#422607]/10 rounded-lg mb-10"
          >
            {MENU_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#422607] text-[#FDF7EC]'
                      : 'text-[#593914] hover:text-[#422607] hover:bg-white/60'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Menu Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredMenu.map((item) => {
              const itemWhatsAppHref = `https://wa.me/${contact.whatsappE164}?text=${encodeURIComponent(
                `Olá equipa Villa Valrosa! Gostaria de confirmar o preço e disponibilidade de: ${item.name}.`
              )}`;

              return (
                <article
                  key={item.id}
                  className="bg-white border border-[#422607]/12 rounded-xl overflow-hidden flex flex-col sm:flex-row"
                >
                  {item.imageUrl && (
                    <div className="sm:w-48 shrink-0 aspect-4/3 sm:aspect-auto">
                      <ImageWithFallback
                        src={item.imageUrl}
                        alt={item.imageAlt ?? item.name}
                        fallbackTitle={item.name}
                        className="w-full h-full"
                      />
                    </div>
                  )}

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium text-[#B68022]">
                        {item.category}
                      </p>
                      <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#422607]">
                        {item.name}
                      </h3>
                      <p className="text-sm text-[#593914] leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#422607]/10">
                      <a
                        href={itemWhatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#422607] hover:text-[#B68022] transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#B68022] shrink-0" />
                        <span>{item.priceLabel}</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Independent Table Reservation Section */}
      <section
        ref={bookingRef}
        id="reservar-mesa"
        className="py-16 sm:py-20 bg-[#F7E5C6]/60 border-t border-[#422607]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold tracking-wider text-[#B68022]">
              Reserva de Mesa · WhatsApp
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#422607] text-balance">
              Garanta o seu lugar à mesa no Villa Valrosa
            </h2>
            <p className="text-base text-[#593914] leading-relaxed">
              Quer seja um almoço tranquilo, um jantar romântico ou uma comemoração especial em família, prepare o seu pedido e envie-o directamente para a nossa equipa pelo WhatsApp.
            </p>

            <div className="p-5 rounded-xl bg-[#FDF7EC] border border-[#422607]/10 space-y-3 text-sm text-[#593914]">
              <p className="font-semibold text-[#422607]">
                Áreas disponíveis para preferência
              </p>
              <p className="text-xs leading-relaxed text-[#785D3D]">
                {restaurant.tablePreferences.join(' · ')}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <RestaurantReservationCard catalog={catalog} />
          </div>
        </div>
      </section>
    </div>
  );
}
