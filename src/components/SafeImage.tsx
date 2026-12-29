import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({ src, alt, className = '', fallbackLabel }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    const initials = (fallbackLabel || alt)
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('');

    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-container-high via-surface-container to-surface text-primary/70 select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-display text-3xl tracking-tight text-primary/80 mb-2">{initials}</span>
        <span className="font-label text-label-sm uppercase text-on-surface-variant text-center px-3">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
