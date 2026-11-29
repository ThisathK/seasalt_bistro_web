import type { CSSProperties } from 'react';
import { srcSetFor } from '../data/images';
import styles from './Photo.module.css';

interface PhotoProps {
  src: string;
  alt: string;
  /** CSS object-position, e.g. "50% 40%". */
  position?: string;
  /** `card` (28px, warm shadow), `soft` (20px, photo shadow), `dark` (28px, deep shadow), `none`. */
  variant?: 'card' | 'soft' | 'dark' | 'gallery' | 'none';
  className?: string;
  style?: CSSProperties;
  loading?: 'lazy' | 'eager';
  /** Rendered width for picking a srcset size (CSS `sizes` syntax). */
  sizes?: string;
}

/** Rounded, cover-cropped photo. Height comes from the caller's className. */
export function Photo({ src, alt, position, variant = 'card', className, style, loading = 'lazy', sizes = '(max-width: 760px) 92vw, 45vw' }: PhotoProps) {
  return (
    <img
      src={src}
      srcSet={srcSetFor(src)}
      sizes={sizes}
      alt={alt}
      loading={loading}
      decoding="async"
      aria-hidden={alt === '' ? true : undefined}
      className={[styles.photo, styles[variant], className].filter(Boolean).join(' ')}
      style={{ objectPosition: position, ...style }}
    />
  );
}
