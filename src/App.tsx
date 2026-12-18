import { useEffect, useState } from 'react';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GalleryLightbox } from './components/GalleryLightbox';
import { Header } from './components/Header';
import { RoomBookingModal } from './components/RoomBookingModal';
import { TableBookingModal } from './components/TableBookingModal';
import { RESORT_CONFIG } from './config/resortData';
import { AboutPage } from './pages/AboutPage';
import { ContactsPage } from './pages/ContactsPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { ReservationsPage } from './pages/ReservationsPage';
import { RestaurantPage } from './pages/RestaurantPage';
import { RoomsPage } from './pages/RoomsPage';
import { fetchResortCatalog } from './services/gozoAdapter';
import { ResortCatalog, RouteKey } from './types/resort';

const VALID_ROUTES: RouteKey[] = [
  'inicio',
  'sobre',
  'quartos',
  'restaurante',
  'galeria',
  'contactos',
  'reservar-quarto',
  'reservar-mesa',
];

function parseRouteFromHash(): RouteKey {
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (VALID_ROUTES.includes(raw as RouteKey)) {
    return raw as RouteKey;
  }
  return 'inicio';
}

export default function App() {
  const [catalog, setCatalog] = useState<ResortCatalog>(RESORT_CONFIG);
  const [currentRoute, setCurrentRoute] = useState<RouteKey>(() =>
    parseRouteFromHash()
  );
  const [roomModalOpen, setRoomModalOpen] = useState(false);
  const [tableModalOpen, setTableModalOpen] = useState(false);
  const [preselectedRoomId, setPreselectedRoomId] = useState<
    string | undefined
  >(undefined);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    fetchResortCatalog().then((loaded) => {
      if (active) setCatalog(loaded);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentRoute(parseRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (route: RouteKey) => {
    setCurrentRoute(route);
    window.location.hash = `#/${route}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenRoomBooking = (roomId?: string) => {
    setPreselectedRoomId(roomId);
    setTableModalOpen(false);
    setRoomModalOpen(true);
  };

  const handleOpenTableBooking = () => {
    setRoomModalOpen(false);
    setTableModalOpen(true);
  };

  const handleOpenGalleryImage = (galleryId: string) => {
    const idx = catalog.gallery.findIndex((item) => item.id === galleryId);
    if (idx >= 0) {
      setLightboxIndex(idx);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FDF7EC] text-[#422607]">
      <Header
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        onOpenRoomBooking={() => handleOpenRoomBooking()}
      />

      <main className="flex-1">
        {currentRoute === 'inicio' && (
          <HomePage
            catalog={catalog}
            onNavigate={handleNavigate}
            onOpenRoomBooking={handleOpenRoomBooking}
            onOpenTableBooking={handleOpenTableBooking}
            onOpenGalleryImage={handleOpenGalleryImage}
          />
        )}

        {currentRoute === 'sobre' && (
          <AboutPage
            catalog={catalog}
            onNavigate={handleNavigate}
            onOpenRoomBooking={() => handleOpenRoomBooking()}
          />
        )}

        {currentRoute === 'quartos' && (
          <RoomsPage
            catalog={catalog}
            onOpenRoomBooking={handleOpenRoomBooking}
          />
        )}

        {currentRoute === 'restaurante' && (
          <RestaurantPage
            catalog={catalog}
            onOpenTableBooking={handleOpenTableBooking}
          />
        )}

        {currentRoute === 'galeria' && (
          <GalleryPage
            catalog={catalog}
            onOpenLightbox={handleOpenGalleryImage}
          />
        )}

        {currentRoute === 'contactos' && (
          <ContactsPage
            catalog={catalog}
            onOpenRoomBooking={() => handleOpenRoomBooking()}
          />
        )}

        {(currentRoute === 'reservar-quarto' ||
          currentRoute === 'reservar-mesa') && (
          <ReservationsPage
            catalog={catalog}
            activeTab={currentRoute === 'reservar-mesa' ? 'mesa' : 'quarto'}
            preselectedRoomId={preselectedRoomId}
            onSwitchTab={(tab) =>
              handleNavigate(tab === 'mesa' ? 'reservar-mesa' : 'reservar-quarto')
            }
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer
        contact={catalog.contact}
        onNavigate={handleNavigate}
        onOpenRoomBooking={() => handleOpenRoomBooking()}
        onOpenTableBooking={handleOpenTableBooking}
      />

      <FloatingWhatsApp contact={catalog.contact} />

      <RoomBookingModal
        isOpen={roomModalOpen}
        onClose={() => setRoomModalOpen(false)}
        rooms={catalog.rooms}
        contact={catalog.contact}
        preselectedRoomId={preselectedRoomId}
      />

      <TableBookingModal
        isOpen={tableModalOpen}
        onClose={() => setTableModalOpen(false)}
        catalog={catalog}
      />

      <GalleryLightbox
        items={catalog.gallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </div>
  );
}
