import { useId } from 'react';

interface StarYakLogoProps {
  className?: string;
}

export function StarYakLogo({ className = 'w-6 h-6' }: StarYakLogoProps) {
  const uid = useId().replace(/:/g, '');
  const gyId = `gy-${uid}`;
  const gsId = `gs-${uid}`;

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label="StarYak Studios Logo"
    >
      <defs>
        <linearGradient
          id={gyId}
          x1="20"
          y1="20"
          x2="80"
          y2="88"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#967DFF" />
          <stop offset="1" stopColor="#6366F1" />
        </linearGradient>
        <linearGradient
          id={gsId}
          x1="35"
          y1="14"
          x2="65"
          y2="42"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#B79FFF" />
          <stop offset="1" stopColor="#7C5CFF" />
        </linearGradient>
      </defs>
      <path
        d="M50 13C51.3 24 53.7 26.4 65 27.7C53.7 29 51.3 31.4 50 42.4C48.7 31.4 46.3 29 35 27.7C46.3 26.4 48.7 24 50 13Z"
        fill={`url(#${gsId})`}
      />
      <path
        d="M22 25C22 43 34.5 53.5 50 59.5C65.5 53.5 78 43 78 25"
        fill="none"
        stroke={`url(#${gyId})`}
        strokeWidth="11.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M50 59.5V86"
        fill="none"
        stroke={`url(#${gyId})`}
        strokeWidth="11.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
