import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackText?: string;
  fallbackSubtext?: string;
  variant?: 'photo' | 'avatar' | 'logo';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackText = 'MC',
  fallbackSubtext,
  variant = 'photo',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (variant === 'logo') {
      return (
        <span className="inline-flex items-center h-10 px-1 font-headline text-title-md tracking-tight text-ink whitespace-nowrap">
          Manasi Chipra
        </span>
      );
    }

    if (variant === 'avatar') {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`flex items-center justify-center bg-primary-soft text-on-primary-soft font-headline text-label-lg ${className}`}
        >
          {fallbackText}
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary-soft via-surface-2 to-surface text-ink p-6 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-[32px] text-primary" aria-hidden="true">
          auto_awesome
        </span>
        <span className="font-headline text-title-md text-ink">{fallbackText}</span>
        {fallbackSubtext && (
          <span className="font-body text-body-sm text-ink-2">{fallbackSubtext}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
