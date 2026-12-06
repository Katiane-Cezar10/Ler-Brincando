import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  aspectClassName?: string;
  className?: string;
  priority?: boolean;
}

export function ImageWithFallback({
  src,
  alt,
  aspectClassName = 'aspect-[3/2]',
  className = '',
  priority = false,
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-[var(--surface-tint)] border border-[var(--line)] text-[var(--muted)] p-6 text-center ${aspectClassName} ${className}`}
      >
        <BookOpen className="w-8 h-8 text-[var(--green)]" aria-hidden="true" />
        <p className="text-sm font-medium max-w-xs leading-snug">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${aspectClassName} ${className}`}
    />
  );
}
