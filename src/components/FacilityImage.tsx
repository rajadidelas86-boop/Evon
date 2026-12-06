import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface FacilityImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackLabel?: string;
}

export function FacilityImage({
  src,
  alt,
  className = '',
  priority = false,
  fallbackLabel,
}: FacilityImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#142B3B] to-[#1F5B78] text-white p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-8 h-8 text-white/80 mb-2" aria-hidden="true" />
        {fallbackLabel && (
          <span className="text-xs font-medium text-white/85 text-center">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
