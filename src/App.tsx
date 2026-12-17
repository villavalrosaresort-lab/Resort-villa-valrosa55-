import { useEffect, useState } from 'react';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GalleryLightbox } from './components/GalleryLightbox';
import { Header } from './components/Header';
import { RoomBookingModal } from './components/RoomBookingModal';
import { RESORT_CONFIG } from './config/resortData';
import { AboutPage } from './pages/AboutPage';
import { ContactsPage } from './pages/ContactsPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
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
    setRoomModalOpen(true);
  };

  const handleOpenGalleryImage = (galleryId: string) => {
    const idx = catalog.gallery.findIndex((item) => item.id === galleryId);
    if (idx >= 0) {
      setLightboxIndex(idx);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FDF9F2] text-[#3A2309]">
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
          <RestaurantPage catalog={catalog} />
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
      </main>

      <Footer
        contact={catalog.contact}
        onNavigate={handleNavigate}
        onOpenRoomBooking={() => handleOpenRoomBooking()}
      />

      <FloatingWhatsApp contact={catalog.contact} />

      <RoomBookingModal
        isOpen={roomModalOpen}
        onClose={() => setRoomModalOpen(false)}
        rooms={catalog.rooms}
        contact={catalog.contact}
        preselectedRoomId={preselectedRoomId}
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
