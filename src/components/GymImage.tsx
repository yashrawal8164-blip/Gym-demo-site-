import { useState } from 'react';
import { Dumbbell } from 'lucide-react';

interface GymImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function GymImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  fallbackTitle,
}: GymImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#252525] via-[#1a1a1a] to-[#111111] text-[#BDBDBD] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Dumbbell className="h-7 w-7 text-[#C6FF00] opacity-80" strokeWidth={1.75} />
        {fallbackTitle ? (
          <span className="mt-2 px-4 text-center text-xs font-medium tracking-wide text-[#BDBDBD]">
            {fallbackTitle}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#1b1b1b] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
