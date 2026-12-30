import type { SVGProps } from 'react';

interface BrandLogoProps extends SVGProps<SVGSVGElement> {
  interactive?: boolean;
}

export function BrandLogo({
  className = 'h-5 w-5',
  interactive = false,
  ...props
}: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Top modular rack bar (curved top-right D contour) */}
      <path
        d="M24 16H61.333C70.538 16 78 23.462 78 32.667C78 34.508 76.508 36 74.667 36H20C17.791 36 16 34.209 16 32V24C16 19.582 19.582 16 24 16Z"
        fill="currentColor"
      />
      {/* Middle left spine node */}
      <rect x="16" y="50" width="20" height="20" rx="6" fill="currentColor" />
      {/* Middle active signal channel */}
      <rect x="44" y="50" width="38" height="20" rx="10" fill="currentColor" />
      {/* Emitted live telemetry packet */}
      <circle
        cx="98"
        cy="60"
        r="10"
        fill="var(--accent, #22C55E)"
        className={
          interactive
            ? 'transition-transform duration-300 ease-out origin-center group-hover:translate-x-[3px]'
            : undefined
        }
      />
      {/* Bottom modular rack bar (curved bottom-right D contour) */}
      <path
        d="M20 84H74.667C76.508 84 78 85.492 78 87.333C78 96.538 70.538 104 61.333 104H24C19.582 104 16 100.418 16 96V88C16 85.791 17.791 84 20 84Z"
        fill="currentColor"
      />
    </svg>
  );
}
