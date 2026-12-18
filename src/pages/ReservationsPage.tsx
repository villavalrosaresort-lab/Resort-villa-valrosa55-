import {
  ArrowRight,
  BedDouble,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Utensils,
} from 'lucide-react';
import { useState } from 'react';
import { ResortCatalog, RouteKey } from '../types/resort';
import { RestaurantReservationCard } from '../components/RestaurantReservationCard';
import { RoomReservationFormCard } from '../components/RoomReservationFormCard';

interface ReservationsPageProps {
  catalog: ResortCatalog;
  activeTab: 'quarto' | 'mesa';
  preselectedRoomId?: string;
  onSwitchTab: (tab: 'quarto' | 'mesa') => void;
  onNavigate: (route: RouteKey) => void;
}

export function ReservationsPage({
  catalog,
  activeTab,
  preselectedRoomId,
  onSwitchTab,
  onNavigate,
}: ReservationsPageProps) {
  const { contact, rooms, restaurant } = catalog;
  const [selectedRoomId, setSelectedRoomId] = useState<string>(
    preselectedRoomId ?? rooms[0]?.id ?? ''
  );

  // Sincroniza quando o utilizador vem de um quarto específico
  const effectiveRoomId = preselectedRoomId || selectedRoomId;

  return (
    <div className="animate-fade-up">
      {/* Cabeçalho e Abas de Reserva */}
      <section className="py-12 sm:py-16 valrosa-parchment-bg border-b border-[#422607]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#B68022]">
              Central de Reservas · Villa Valrosa Resort
            </p>
            <h1
              className="font-serif font-semibold text-[#422607] leading-tight text-balance"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
            >
              {activeTab === 'quarto'
                ? 'Reservar Quarto & Alojamento'
                : 'Reservar Mesa no Restaurante'}
            </h1>
            <p className="text-sm sm:text-base text-[#593914] leading-relaxed">
              {activeTab === 'quarto'
                ? 'Consulte as informações de estadia e preencha os seus dados para enviar o pedido de alojamento pelo WhatsApp oficial.'
                : 'Escolha a data, horário e preferência de mesa para enviar o pedido de reserva do restaurante pelo WhatsApp oficial.'}
            </p>
          </div>

          {/* Abas Interactivas: Reservar Quarto | Reservar Mesa */}
          <div
            role="tablist"
            aria-label="Tipo de reserva"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#FDF7EC] border border-[#422607]/15 rounded-lg"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'quarto'}
              onClick={() => onSwitchTab('quarto')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'quarto'
                  ? 'bg-[#422607] text-[#FDF7EC]'
                  : 'text-[#593914] hover:text-[#422607] hover:bg-[#F7E5C6]/60'
              }`}
            >
              <BedDouble className="w-4 h-4" />
              <span>Reservar Quarto</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'mesa'}
              onClick={() => onSwitchTab('mesa')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'mesa'
                  ? 'bg-[#B68022] text-[#FDF7EC]'
                  : 'text-[#593914] hover:text-[#422607] hover:bg-[#F7E5C6]/60'
              }`}
            >
              <Utensils className="w-4 h-4" />
              <span>Reservar Mesa</span>
            </button>
          </div>
        </div>
      </section>

      {/* Conteúdo da Aba Activa */}
      <section className="py-12 sm:py-16 bg-[#FDF7EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {activeTab === 'quarto' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Coluna de Informações da Reserva de Quarto */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-white border border-[#422607]/12 rounded-xl p-6 space-y-4">
                  <h2 className="font-serif text-xl font-semibold text-[#422607]">
                    Informação da Reserva de Alojamento
                  </h2>
                  <p className="text-sm text-[#593914] leading-relaxed">
                    Seleccione abaixo a categoria desejada para pré-preencher o formulário e envie a sua solicitação pelo WhatsApp.
                  </p>

                  <div className="space-y-2.5 pt-2">
                    {rooms.map((room) => {
                      const isSelected = effectiveRoomId === room.id;
                      return (
                        <button
                          key={room.id}
                          type="button"
                          onClick={() => setSelectedRoomId(room.id)}
                          className={`w-full text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#F7E5C6]/70 border-[#B68022] text-[#422607]'
                              : 'bg-[#FDF7EC] border-[#422607]/10 hover:border-[#B68022]/50 text-[#422607]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-serif font-semibold text-base">
                              {room.name}
                            </span>
                            <span className="text-xs font-medium text-[#B68022]">
                              {room.category}
                            </span>
                          </div>
                          <p className="text-xs text-[#593914] mt-1">
                            {room.amenities.join(' · ')}
                          </p>
                          <p className="text-xs font-semibold text-[#422607] mt-2 inline-flex items-center gap-1.5">
                            <MessageCircle className="w-3.5 h-3.5 text-[#B68022]" />
                            <span>{room.priceLabel}</span>
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-3 border-t border-[#422607]/10 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onNavigate('quartos')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#422607] hover:text-[#B68022] cursor-pointer"
                    >
                      <span>Ver detalhes dos quartos</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="bg-white border border-[#422607]/12 rounded-xl p-6 space-y-4 text-sm text-[#593914]">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#B68022] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#422607]">
                        Validação pela Equipa
                      </p>
                      <p className="text-xs leading-relaxed mt-0.5">
                        O envio pelo WhatsApp solicita a pré-reserva. A confirmação oficial é enviada após verificação de disponibilidade pela recepção.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 pt-3 border-t border-[#422607]/10">
                    <Clock className="w-5 h-5 text-[#B68022] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#422607]">
                        Horários de Check-in / Check-out
                      </p>
                      <p className="text-xs leading-relaxed mt-0.5">
                        Confirmados directamente pela recepção no atendimento WhatsApp.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 pt-3 border-t border-[#422607]/10">
                    <MapPin className="w-5 h-5 text-[#B68022] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#422607]">Localização</p>
                      <p className="text-xs leading-relaxed mt-0.5">
                        {contact.addressFull} · {contact.city}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 pt-3 border-t border-[#422607]/10">
                    <Phone className="w-5 h-5 text-[#B68022] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#422607]">
                        WhatsApp Oficial
                      </p>
                      <p className="text-xs tabular-nums mt-0.5">
                        +244 {contact.whatsappDisplay}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Coluna do Formulário de Quarto */}
              <div className="lg:col-span-7 bg-white border border-[#422607]/12 rounded-xl p-6 sm:p-8 shadow-sm">
                <div className="pb-5 mb-6 border-b border-[#422607]/10">
                  <h2 className="font-serif text-2xl font-semibold text-[#422607]">
                    Formulário de Reserva de Quarto
                  </h2>
                  <p className="text-sm text-[#593914] mt-1">
                    Preencha os seus dados para continuar pelo WhatsApp oficial do resort.
                  </p>
                </div>
                <RoomReservationFormCard
                  rooms={rooms}
                  contact={contact}
                  preselectedRoomId={effectiveRoomId}
                />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Coluna de Informações da Reserva de Mesa */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-white border border-[#422607]/12 rounded-xl p-6 space-y-4">
                  <h2 className="font-serif text-xl font-semibold text-[#422607]">
                    Informação da Reserva de Mesa
                  </h2>
                  <p className="text-sm text-[#593914] leading-relaxed">
                    Reserve a sua mesa no Restaurante Villa Valrosa para almoços, fins de tarde junto à piscina, jantares ou celebrações especiais.
                  </p>

                  <div className="space-y-3 pt-2 text-xs sm:text-sm text-[#593914]">
                    <div className="p-3.5 rounded-lg bg-[#FDF7EC] border border-[#422607]/10">
                      <p className="font-semibold text-[#422607]">
                        Zonas de Mesa Disponíveis
                      </p>
                      <p className="text-xs text-[#785D3D] mt-1">
                        {restaurant.tablePreferences.join(' · ')}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-lg bg-[#FDF7EC] border border-[#422607]/10">
                      <p className="font-semibold text-[#422607]">
                        Ocasiões Especiais
                      </p>
                      <p className="text-xs text-[#785D3D] mt-1">
                        {restaurant.specialOccasions.join(' · ')}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-lg bg-[#FDF7EC] border border-[#422607]/10">
                      <p className="font-semibold text-[#422607]">
                        Ementa & Preços
                      </p>
                      <p className="text-xs text-[#785D3D] mt-1">
                        Confirmar o preço a partir do WhatsApp. Pratos típicos, grelhados, pizzas, burgers e cocktails.
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#422607]/10">
                    <button
                      type="button"
                      onClick={() => onNavigate('restaurante')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#422607] hover:text-[#B68022] cursor-pointer"
                    >
                      <span>Ver fotografias e ementa do restaurante</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="bg-white border border-[#422607]/12 rounded-xl p-6 space-y-4 text-sm text-[#593914]">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#B68022] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#422607]">
                        Confirmação da Equipa
                      </p>
                      <p className="text-xs leading-relaxed mt-0.5">
                        Após enviar o pedido pelo WhatsApp, a equipa do restaurante confirma a disponibilidade da mesa e preparativos solicitados.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 pt-3 border-t border-[#422607]/10">
                    <MapPin className="w-5 h-5 text-[#B68022] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#422607]">Localização</p>
                      <p className="text-xs leading-relaxed mt-0.5">
                        {contact.addressFull} · {contact.city}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 pt-3 border-t border-[#422607]/10">
                    <Phone className="w-5 h-5 text-[#B68022] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#422607]">
                        WhatsApp Restaurante
                      </p>
                      <p className="text-xs tabular-nums mt-0.5">
                        +244 {contact.whatsappDisplay}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Coluna do Formulário de Mesa */}
              <div className="lg:col-span-7">
                <RestaurantReservationCard catalog={catalog} />
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
