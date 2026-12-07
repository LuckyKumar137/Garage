import { useState } from 'react';
import { Wrench } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Apex AutoCare Workshop',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#16191D] to-[#0B0C0E] text-neutral-400 p-6 ${className}`}
      >
        <div className="w-12 h-12 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center mb-3">
          <Wrench className="w-5 h-5 text-[#FF5C0A]" aria-hidden="true" />
        </div>
        <span className="text-xs font-medium text-neutral-300 text-center">{fallbackLabel}</span>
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
