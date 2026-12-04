import facebook from '../assets/icons/facebook.webp';
import google from '../assets/icons/google.svg';
import instagram from '../assets/icons/instagram.svg';
import pickme from '../assets/icons/pickme.webp';
import whatsapp from '../assets/icons/whatsapp.webp';

/* Full-colour brand marks from UI/Icons. Decorative — the surrounding
   link or button carries the accessible name. */

const SOURCES = { facebook, google, instagram, pickme, whatsapp } as const;

export type BrandName = keyof typeof SOURCES;

interface BrandIconProps {
  name: BrandName;
  size?: number;
  className?: string;
}

export function BrandIcon({ name, size = 20, className }: BrandIconProps) {
  return (
    <img
      src={SOURCES[name]}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className={className}
      style={{ flex: 'none', objectFit: 'contain' }}
    />
  );
}
