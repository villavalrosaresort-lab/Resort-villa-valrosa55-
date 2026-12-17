import { ImageOff } from 'lucide-react';
import { useState } from 'react';

interface ImageWithFallbackProps {
  src: string | null | undefined;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
}

export function ImageWithFallback({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  loading = 'lazy',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center p-6 text-center valrosa-parchment-bg text-[#422607] border-b border-[#B68022]/20 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-16 h-[1px] bg-[#B68022]/60 mb-3" aria-hidden="true" />
        {hasError && (
          <div className="w-9 h-9 rounded-full border border-[#B68022]/30 bg-[#FDF7EC]/80 flex items-center justify-center mb-2.5 text-[#B68022]">
            <ImageOff className="w-4 h-4" strokeWidth={1.6} />
          </div>
        )}
        <p className="font-serif text-xl font-semibold text-[#422607] leading-snug">
          {fallbackTitle}
        </p>
        {fallbackSubtitle && (
          <p className="mt-1.5 text-xs text-[#785D3D] max-w-[30ch]">
            {fallbackSubtitle}
          </p>
        )}
        <div className="w-16 h-[1px] bg-[#B68022]/60 mt-3" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#EFE0C5] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={imgClassName}
      />
    </div>
  );
}
