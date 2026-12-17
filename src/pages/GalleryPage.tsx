import { Maximize2, Play } from 'lucide-react';
import { useState } from 'react';
import { GalleryCategory, ResortCatalog } from '../types/resort';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface GalleryPageProps {
  catalog: ResortCatalog;
  onOpenLightbox: (galleryId: string) => void;
}

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Todos',
  'Identidade Oficial',
  'Piscina & Lazer',
  'Restaurante & Gastronomia',
  'Eventos & Noites',
  'Vídeos',
];

export function GalleryPage({ catalog, onOpenLightbox }: GalleryPageProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>('Todos');

  const items =
    selectedCategory === 'Todos'
      ? catalog.gallery
      : catalog.gallery.filter((item) => item.category === selectedCategory);

  return (
    <div className="animate-fade-up">
      <section className="py-14 sm:py-20 bg-[#F7E5C6]/60 border-b border-[#422607]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#B68022]">
              Fotografias & Vídeos Reais
            </p>
            <h1
              className="font-serif font-semibold text-[#422607] leading-tight text-balance"
              style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.25rem)' }}
            >
              Galeria Villa Valrosa
            </h1>
            <p className="text-base text-[#593914] leading-relaxed">
              Explore os registos reais do resort — piscina, esplanada, gastronomia, noites culturais e vídeos aéreos.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar galeria por espaço"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#FDF7EC] border border-[#422607]/12 rounded-lg w-fit"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#422607] text-[#FDF7EC]'
                      : 'text-[#593914] hover:text-[#422607] hover:bg-[#F7E5C6]/60'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#FDF7EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenLightbox(item.id)}
                className="group text-left bg-white border border-[#422607]/12 rounded-xl overflow-hidden flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68022]"
              >
                <div className="relative aspect-4/3 w-full overflow-hidden">
                  <ImageWithFallback
                    src={item.imageUrl}
                    alt={item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-103"
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute top-3 right-3 w-9 h-9 rounded-full bg-[#241504]/75 text-[#FDF7EC] flex items-center justify-center transition-opacity ${
                      item.videoUrl ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    {item.videoUrl ? (
                      <Play className="w-4 h-4" />
                    ) : (
                      <Maximize2 className="w-4 h-4" />
                    )}
                  </span>
                </div>

                <div className="p-5 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-[#785D3D]">
                    <span className="font-medium text-[#B68022]">
                      {item.category}
                    </span>
                    {item.videoUrl && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Vídeo</span>
                      </>
                    )}
                    {item.isOfficialAsset && !item.videoUrl && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Material Oficial</span>
                      </>
                    )}
                  </div>
                  <h2 className="font-serif text-lg font-semibold text-[#422607]">
                    {item.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#593914] leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
