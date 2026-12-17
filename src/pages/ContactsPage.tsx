import { ArrowUpRight, Clock, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ResortCatalog } from '../types/resort';

interface ContactsPageProps {
  catalog: ResortCatalog;
  onOpenRoomBooking: () => void;
}

export function ContactsPage({
  catalog,
  onOpenRoomBooking,
}: ContactsPageProps) {
  const { contact, schedules } = catalog;

  return (
    <div className="animate-fade-up">
      <section className="py-14 sm:py-20 bg-[#F6ECD9]/60 border-b border-[#3A2309]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 max-w-3xl">
          <p className="text-xs font-semibold tracking-wider text-[#B68022]">
            Localização & Atendimento
          </p>
          <h1
            className="font-serif font-semibold text-[#3A2309] leading-tight text-balance"
            style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.25rem)' }}
          >
            Contactos & Como Chegar
          </h1>
          <p className="text-base text-[#593914] leading-relaxed">
            Estamos localizados em Zango 2, Zona Industrial, por trás das bombas Sonangol. Entre em contacto directo pelo WhatsApp ou siga-nos no Instagram.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#FDF9F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Contact Channels */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-white border border-[#3A2309]/12 rounded-xl p-6 sm:p-7 space-y-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#B68022] shrink-0 mt-0.5" />
                  <div>
                    <h2 className="font-serif text-lg font-semibold text-[#3A2309]">
                      Morada Oficial
                    </h2>
                    <p className="text-sm text-[#593914] mt-1 leading-relaxed">
                      {contact.addressFull}
                      <br />
                      {contact.city}, {contact.country}
                    </p>
                    <a
                      href={contact.googleMapsShareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#B68022] hover:text-[#936414]"
                    >
                      <span>Abrir localização no Google Maps</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#3A2309]/10 flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#B68022] shrink-0 mt-0.5" />
                  <div>
                    <h2 className="font-serif text-lg font-semibold text-[#3A2309]">
                      Telefone & WhatsApp Oficial
                    </h2>
                    <p className="text-base font-semibold text-[#3A2309] mt-1 tabular-nums">
                      +244 {contact.whatsappDisplay}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      <a
                        href={`https://wa.me/${contact.whatsappE164}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#3A2309] hover:bg-[#593914] text-[#FDF9F2] rounded-md transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#E4B75F]" />
                        <span>Conversar no WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={onOpenRoomBooking}
                        className="px-4 py-2 text-xs font-medium border border-[#3A2309]/20 hover:bg-[#F6ECD9] text-[#3A2309] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Reservar quarto
                      </button>
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#3A2309]/10 flex items-start gap-3.5">
                  <Instagram className="w-5 h-5 text-[#B68022] shrink-0 mt-0.5" />
                  <div>
                    <h2 className="font-serif text-lg font-semibold text-[#3A2309]">
                      Instagram Oficial
                    </h2>
                    <p className="text-sm text-[#593914] mt-1">
                      Acompanhe novidades, eventos e fotografias recentes em{' '}
                      <a
                        href={contact.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#3A2309] underline underline-offset-4 hover:text-[#B68022]"
                      >
                        {contact.instagramHandle}
                      </a>
                      .
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="lg:col-span-7 flex flex-col bg-white border border-[#3A2309]/12 rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-[#3A2309]/10 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-serif text-lg font-semibold text-[#3A2309]">
                    Mapa de Localização (Zango 2)
                  </h2>
                  <p className="text-xs text-[#785D3D]">
                    {contact.addressFull}
                  </p>
                </div>
                <a
                  href={contact.googleMapsShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#F6ECD9] hover:bg-[#EADBC2] text-[#3A2309] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Abrir pin oficial</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="flex-1 min-h-[360px] bg-[#F6ECD9]">
                <iframe
                  title="Mapa Villa Valrosa Resort - Zango 2, Luanda"
                  src={`https://www.google.com/maps?q=${contact.googleMapsEmbedQuery}&output=embed`}
                  className="w-full h-full min-h-[360px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          {/* Schedules */}
          <div className="bg-white border border-[#3A2309]/12 rounded-xl p-6 sm:p-8">
            <div className="flex items-center gap-2.5 mb-6">
              <Clock className="w-5 h-5 text-[#B68022]" />
              <h2 className="font-serif text-2xl font-semibold text-[#3A2309]">
                Horários de Funcionamento
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {schedules.map((item) => (
                <div
                  key={item.service}
                  className="p-5 rounded-lg bg-[#FDF9F2] border border-[#3A2309]/10 space-y-1.5"
                >
                  <h3 className="font-serif text-lg font-semibold text-[#3A2309]">
                    {item.service}
                  </h3>
                  <p className="text-sm font-medium text-[#B68022] tabular-nums">
                    {item.hours}
                  </p>
                  <p className="text-xs text-[#785D3D]">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
