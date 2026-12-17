import { MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { ResortCatalog, RoomCategory } from '../types/resort';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { RoomReservationFormCard } from '../components/RoomReservationFormCard';

interface RoomsPageProps {
  catalog: ResortCatalog;
  onOpenRoomBooking: (roomId: string) => void;
}

type RoomFilter = 'Todos' | RoomCategory['category'];

const FILTER_OPTIONS: RoomFilter[] = [
  'Todos',
  'Suite',
  'Deluxe',
  'Standard',
  'Familiar',
];

export function RoomsPage({ catalog, onOpenRoomBooking }: RoomsPageProps) {
  const [filter, setFilter] = useState<RoomFilter>('Todos');

  const filteredRooms =
    filter === 'Todos'
      ? catalog.rooms
      : catalog.rooms.filter((r) => r.category === filter);

  return (
    <div className="animate-fade-up">
      {/* Header */}
      <section className="py-14 sm:py-20 bg-[#F7E5C6]/60 border-b border-[#422607]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#B68022]">
              Alojamento · Villa Valrosa Resort
            </p>
            <h1
              className="font-serif font-semibold text-[#422607] leading-tight text-balance"
              style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.25rem)' }}
            >
              Quartos e Acomodações
            </h1>
            <p className="text-base text-[#593914] leading-relaxed">
              Espaços desenhados para descanso e privacidade em Zango 2. Seleccione a categoria pretendida e confirme a disponibilidade e o preço a partir do WhatsApp.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar quartos por categoria"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#FDF7EC] border border-[#422607]/12 rounded-lg self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = filter === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(opt)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#422607] text-[#FDF7EC]'
                      : 'text-[#593914] hover:text-[#422607] hover:bg-[#F7E5C6]/60'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="py-14 sm:py-20 bg-[#FDF7EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredRooms.map((room) => (
              <article
                key={room.id}
                className="bg-white border border-[#422607]/12 rounded-xl overflow-hidden flex flex-col"
              >
                <div className="aspect-16/9 w-full">
                  <ImageWithFallback
                    src={room.imageUrl}
                    alt={room.imageAlt}
                    fallbackTitle={room.name}
                    fallbackSubtitle="Fotografias oficiais enviadas pela equipa no WhatsApp"
                    className="w-full h-full"
                  />
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs text-[#785D3D]">
                      <span className="font-semibold text-[#B68022]">
                        {room.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{room.capacityLabel}</span>
                    </div>

                    <h2 className="font-serif text-2xl font-semibold text-[#422607]">
                      {room.name}
                    </h2>

                    <p className="text-sm text-[#593914] leading-relaxed">
                      {room.fullDescription}
                    </p>

                    <div className="pt-2">
                      <p className="text-xs font-semibold text-[#422607] mb-1">
                        Comodidades & Informação
                      </p>
                      <p className="text-xs sm:text-sm text-[#785D3D] leading-relaxed">
                        {room.amenities.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[#422607]/10 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#785D3D]">Tarifa de alojamento</p>
                      <p className="text-sm font-semibold text-[#422607] inline-flex items-center gap-1.5 mt-0.5">
                        <MessageCircle className="w-3.5 h-3.5 text-[#B68022]" />
                        <span>{room.priceLabel}</span>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenRoomBooking(room.id)}
                      className="px-5 py-2.5 text-sm font-medium bg-[#422607] hover:bg-[#593914] text-[#FDF7EC] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Reservar quarto
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Direct Room Booking Section */}
          <div className="mt-16 pt-14 border-t border-[#422607]/12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold tracking-wider text-[#B68022]">
                Reserva Directa pelo WhatsApp
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#422607] text-balance">
                Solicite a sua estadia em poucos passos
              </h2>
              <p className="text-sm sm:text-base text-[#593914] leading-relaxed">
                Preencha os dados da sua preferência e envie o pedido organizado directamente para a recepção do Villa Valrosa Resort.
              </p>
              <div className="pt-2 space-y-2 text-xs text-[#785D3D]">
                <p>
                  <strong className="text-[#422607]">Valores e horários:</strong>{' '}
                  Confirmar o preço a partir do WhatsApp no momento da validação.
                </p>
                <p>
                  <strong className="text-[#422607]">Política de confirmação:</strong>{' '}
                  Todas as reservas são validadas e confirmadas pela nossa equipa no WhatsApp oficial antes da chegada.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-[#422607]/12 rounded-xl p-6 sm:p-8 shadow-sm">
              <RoomReservationFormCard
                rooms={catalog.rooms}
                contact={catalog.contact}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
