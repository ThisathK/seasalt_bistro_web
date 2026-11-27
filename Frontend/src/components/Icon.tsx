import type { SVGProps } from 'react';

/* Every inline icon used across the three designs, drawn on a 24×24 grid
   (arrows use the design's own 18×10 artwork). Stroke follows currentColor. */

export type IconName =
  | 'arrowRight'
  | 'arrowLeft'
  | 'calendar'
  | 'bag'
  | 'scooter'
  | 'clock'
  | 'takeaway'
  | 'waves'
  | 'coffee'
  | 'plate'
  | 'bus'
  | 'image'
  | 'menu'
  | 'close';

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName;
  size?: number;
}

export function Icon({ name, size = 18, strokeWidth, ...rest }: IconProps) {
  const common = {
    'aria-hidden': true,
    focusable: false,
    fill: 'none',
    stroke: 'currentColor',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    ...rest,
  };

  switch (name) {
    case 'arrowRight':
      return (
        <svg width={size} height={(size * 10) / 18} viewBox="0 0 18 10" {...common} strokeWidth={strokeWidth ?? 1.4} strokeLinecap="butt" strokeLinejoin="miter">
          <path d="M0 5h16M12 1l4 4-4 4" />
        </svg>
      );
    case 'arrowLeft':
      return (
        <svg width={size} height={(size * 10) / 18} viewBox="0 0 18 10" {...common} strokeWidth={strokeWidth ?? 1.4} strokeLinecap="butt" strokeLinejoin="miter">
          <path d="M18 5H2M6 1L2 5l4 4" />
        </svg>
      );
    case 'calendar':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" {...common} strokeWidth={strokeWidth ?? 1.5}>
          <rect x="3" y="5" width="18" height="16" rx="3" />
          <path d="M3 10h18M8 3v4M16 3v4" />
        </svg>
      );
    case 'bag':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" {...common} strokeWidth={strokeWidth ?? 1.8}>
          <path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z" />
          <path d="M9 8V6a3 3 0 0 1 6 0v2" />
        </svg>
      );
    case 'scooter':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" {...common} strokeWidth={strokeWidth ?? 1.8}>
          <circle cx="6" cy="17" r="3" />
          <circle cx="18" cy="17" r="3" />
          <path d="M6 17h3l3-7h4l2 7M12 10l-2-3H7" />
        </svg>
      );
    case 'clock':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" {...common} strokeWidth={strokeWidth ?? 2}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case 'takeaway':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" {...common} strokeWidth={strokeWidth ?? 2}>
          <path d="M6 8h12l-1.5 12h-9z" />
          <path d="M9 8V6a3 3 0 0 1 6 0v2" />
        </svg>
      );
    case 'waves':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" {...common} strokeWidth={strokeWidth ?? 2}>
          <path d="M2 16c3-3 5-3 8 0s5 3 8 0 3-2 4-2" />
          <path d="M2 11c3-3 5-3 8 0s5 3 8 0 3-2 4-2" />
        </svg>
      );
    case 'coffee':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" {...common} strokeWidth={strokeWidth ?? 1.6}>
          <path d="M4 9h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z" />
          <path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17" />
          <path d="M8 2.5c-.8 1 .8 2 0 3M12 2.5c-.8 1 .8 2 0 3" />
        </svg>
      );
    case 'plate':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" {...common} strokeWidth={strokeWidth ?? 1.6}>
          <circle cx="12" cy="13" r="8" />
          <circle cx="12" cy="13" r="3" />
          <path d="M12 2v2" />
        </svg>
      );
    case 'bus':
      return (
        <svg width={size} height={(size * 20) / 28} viewBox="0 0 28 20" {...common} strokeWidth={strokeWidth ?? 1.6}>
          <rect x="1.5" y="2" width="25" height="13" rx="3" />
          <path d="M1.5 8h25M7 2v6M14 2v6M21 2v6" />
          <circle cx="7.5" cy="16.5" r="2" />
          <circle cx="20.5" cy="16.5" r="2" />
        </svg>
      );
    case 'image':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" {...common} strokeWidth={strokeWidth ?? 1.4}>
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <circle cx="9" cy="10" r="2" />
          <path d="M21 16l-5-5-8 9" />
        </svg>
      );
    case 'menu':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" {...common} strokeWidth={strokeWidth ?? 1.6}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      );
    case 'close':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" {...common} strokeWidth={strokeWidth ?? 1.6}>
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      );
  }
}
