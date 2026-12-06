interface BrandLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function BrandLogo({ variant = 'dark', className = '' }: BrandLogoProps) {
  const isLight = variant === 'light';

  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="40"
          height="40"
          rx="8"
          fill={isLight ? 'rgba(255,255,255,0.12)' : '#142B3B'}
        />
        <path
          d="M9 29V13.5L16.5 9V29H9Z"
          fill="#FFFFFF"
        />
        <path
          d="M18.5 29V11L26 7V29H18.5Z"
          fill={isLight ? '#6BB6D9' : '#3B82A6'}
        />
        <path
          d="M28 29V16.5L32 14V29H28Z"
          fill="#FFFFFF"
          fillOpacity="0.85"
        />
        <rect
          x="7"
          y="30.5"
          width="26"
          height="2"
          rx="1"
          fill={isLight ? '#6BB6D9' : '#3B82A6'}
        />
      </svg>
      <span
        className={`font-display text-lg font-semibold tracking-tight whitespace-nowrap ${
          isLight ? 'text-white' : 'text-[#142B3B]'
        }`}
      >
        WideSpace Facilities
      </span>
    </span>
  );
}
