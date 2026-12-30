import { useState } from 'react';

interface ArchivalImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackMeta?: string;
  fallbackTone?: string;
  loading?: 'eager' | 'lazy';
}

export function ArchivalImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Lumen Archive',
  fallbackMeta = 'Silver Gelatin Proof',
  fallbackTone = 'from-[#2C2A27] via-[#1E1D1B] to-[#141413]',
  loading = 'lazy',
}: ArchivalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative w-full h-full bg-gradient-to-br ${fallbackTone} flex flex-col justify-between p-6 text-on-primary select-none overflow-hidden`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-4 border border-on-primary/15 pointer-events-none"
        />
        <div className="relative z-10 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.1em] text-on-primary/70">
          <span>Archival Plate</span>
          <span>120mm</span>
        </div>
        <div className="relative z-10 my-auto flex flex-col items-center text-center gap-3 px-4">
          <svg
            width="44"
            height="44"
            viewBox="0 0 44 44"
            fill="none"
            className="text-on-primary/45"
            aria-hidden="true"
          >
            <rect x="4" y="8" width="36" height="28" stroke="currentColor" strokeWidth="1" />
            <circle cx="22" cy="22" r="8" stroke="currentColor" strokeWidth="1" />
            <circle cx="22" cy="22" r="2" fill="currentColor" />
            <line x1="16" y1="8" x2="28" y2="8" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <p className="font-headline text-xl tracking-tight text-on-primary/90">
            {fallbackTitle}
          </p>
        </div>
        <div className="relative z-10 text-[11px] font-mono uppercase tracking-[0.08em] text-on-primary/65 text-center">
          {fallbackMeta}
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
