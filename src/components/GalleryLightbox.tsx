import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect } from 'react';
import { GalleryItem } from '../types/resort';
import { ImageWithFallback } from './ImageWithFallback';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}: GalleryLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, items.length, onClose, onSelectIndex]);

  if (activeIndex === null || !items[activeIndex]) return null;

  const current = items[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#1A0F04]/90 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl bg-[#FDF7EC] rounded-xl overflow-hidden shadow-2xl border border-[#B68022]/30">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#422607]/10">
          <div className="text-xs text-[#785D3D] flex items-center gap-2">
            <span className="font-medium text-[#422607]">{current.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {activeIndex + 1} / {items.length}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar media"
            className="w-9 h-9 rounded-md flex items-center justify-center text-[#593914] hover:bg-[#F7E5C6] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative bg-[#1A0F04] flex items-center justify-center max-h-[68vh]">
          {current.videoUrl ? (
            <video
              key={current.videoUrl}
              src={current.videoUrl}
              poster={current.imageUrl}
              controls
              autoPlay
              playsInline
              className="max-h-[68vh] w-full object-contain"
            />
          ) : (
            <ImageWithFallback
              src={current.imageUrl}
              alt={current.title}
              fallbackTitle={current.title}
              className="w-full max-h-[68vh] flex items-center justify-center"
              imgClassName="max-h-[68vh] w-auto max-w-full object-contain"
              loading="eager"
            />
          )}

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  onSelectIndex((activeIndex - 1 + items.length) % items.length)
                }
                aria-label="Anterior"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FDF7EC]/90 hover:bg-white text-[#422607] flex items-center justify-center shadow-md cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
                aria-label="Seguinte"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FDF7EC]/90 hover:bg-white text-[#422607] flex items-center justify-center shadow-md cursor-pointer transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        <div className="px-6 py-4 bg-[#FDF7EC]">
          <h3 className="font-serif text-lg font-semibold text-[#422607]">
            {current.title}
          </h3>
          <p className="text-sm text-[#593914] mt-1">{current.caption}</p>
        </div>
      </div>
    </div>
  );
}
