import { useState } from 'react';
import { Shield } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function StudioImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'K71 Detailing Studio',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
}: StudioImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`surface-brushed-metal flex flex-col items-center justify-center gap-3 p-6 text-center text-[#9BA0A6] ${className}`}
      >
        <Shield className="h-7 w-7 text-[#00D6E8]/70" strokeWidth={1.25} aria-hidden="true" />
        <span className="font-display text-sm tracking-[0.14em] uppercase text-[#C7C9CC]">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
