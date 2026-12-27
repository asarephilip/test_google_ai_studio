import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface ArtFrameProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
}

export function ArtFrame({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
  priority = false,
}: ArtFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-sm border border-parchment bg-linen ${aspectClass} ${className}`}
    >
      {hasError ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-linen via-cacao-soft/50 to-parchment p-6 text-center text-ink-muted">
          <BookOpen className="h-7 w-7 text-cacao/70" aria-hidden="true" />
          <p className="max-w-xs text-sm leading-relaxed">{alt}</p>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setHasError(true)}
          className="h-full w-full object-cover object-center transition-transform duration-300 ease-out"
        />
      )}
    </div>
  );
}
