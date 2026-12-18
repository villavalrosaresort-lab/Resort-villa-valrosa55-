export type RouteKey =
  | 'inicio'
  | 'sobre'
  | 'quartos'
  | 'restaurante'
  | 'galeria'
  | 'contactos'
  | 'reservar-quarto'
  | 'reservar-mesa';

export interface ResortContactInfo {
  name: string;
  tagline: string;
  addressShort: string;
  addressFull: string;
  city: string;
  country: string;
  whatsappDisplay: string;
  whatsappE164: string;
  instagramHandle: string;
  instagramUrl: string;
  googleMapsShareUrl: string;
  googleMapsEmbedQuery: string;
  officialVisualAsset: string;
}

export interface HighlightItem {
  index: string;
  title: string;
  description: string;
  detail: string;
}

export interface RoomCategory {
  id: string;
  name: string;
  category: 'Suite' | 'Deluxe' | 'Standard' | 'Familiar';
  shortDescription: string;
  fullDescription: string;
  capacityLabel: string;
  maxGuests: number;
  priceLabel: string;
  amenities: string[];
  imageUrl: string | null;
  imageAlt: string;
  featured: boolean;
}

export type MenuCategory =
  | 'Pratos da Terra & Peixe'
  | 'Carnes & Grelhados'
  | 'Pizzas & Burgers'
  | 'Bebidas & Cocktails';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  priceLabel: string;
  imageUrl?: string;
  imageAlt?: string;
  featured?: boolean;
}

export type GalleryCategory =
  | 'Todos'
  | 'Piscina & Lazer'
  | 'Restaurante & Gastronomia'
  | 'Eventos & Noites'
  | 'Identidade Oficial'
  | 'Vídeos';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'Todos'>;
  caption: string;
  imageUrl: string;
  videoUrl?: string;
  isOfficialAsset?: boolean;
}

export interface ScheduleItem {
  service: string;
  hours: string;
  note: string;
  isProvisional: boolean;
}

export interface TestimonialItem {
  id: string;
  author: string;
  context: string;
  quote: string;
  isProvisional: boolean;
}

export interface ResortCatalog {
  contact: ResortContactInfo;
  about: {
    heroHeadline: string;
    introParagraph: string;
    philosophyTitle: string;
    philosophyText: string;
    historyTitle: string;
    historyText: string;
    experiencePoints: string[];
    provisionalNotice: string;
  };
  highlights: HighlightItem[];
  rooms: RoomCategory[];
  restaurant: {
    name: string;
    subtitle: string;
    description: string;
    ambianceNote: string;
    heroImageUrl: string;
    signatureDishImageUrl: string;
    tablePreferences: string[];
    specialOccasions: string[];
    timeSlots: string[];
    menu: MenuItem[];
  };
  gallery: GalleryItem[];
  schedules: ScheduleItem[];
  testimonials: TestimonialItem[];
}

export interface RoomReservationForm {
  fullName: string;
  phone: string;
  roomId: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  notes: string;
}

export interface RestaurantReservationForm {
  fullName: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  tablePreference: string;
  occasion: string;
  notes: string;
}
