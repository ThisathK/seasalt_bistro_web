import type { MouseEvent, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { BrandIcon, type BrandName } from './BrandIcon';
import { Icon, type IconName } from './Icon';
import styles from './Button.module.css';

export type ButtonVariant = 'orange' | 'cream' | 'dark' | 'teal' | 'white';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Line icon shown before the label. */
  icon?: IconName;
  /** Full-colour brand icon shown before the label (e.g. WhatsApp). */
  brand?: BrandName;
  /** Show the design's thin arrow after the label. */
  arrow?: boolean;
  /** Add the coloured drop shadow used on primary calls to action. */
  glow?: boolean;
  /** Background colour on hover / keyboard focus (default: the variant's own colour). */
  hover?: 'orange' | 'teal';
  className?: string;
  children: ReactNode;
}

type ButtonProps = BaseProps &
  (
    | { to: string; href?: never; onClick?: () => void; type?: never; ariaCurrent?: 'page' }
    /** `onClick` may call `e.preventDefault()` to stop navigation (e.g. form not valid yet). */
    | { href: string; to?: never; onClick?: (e: MouseEvent<HTMLAnchorElement>) => void; type?: never; ariaCurrent?: never }
    | { onClick?: () => void; type?: 'button' | 'submit'; to?: never; href?: never; ariaCurrent?: never; as?: never }
    /** Visual-only pill inside a larger link (a link can't contain another link). */
    | { as: 'span'; to?: never; href?: never; onClick?: never; type?: never; ariaCurrent?: never }
  );

/** Pill button — renders a router Link (`to`), an external link (`href`) or a <button>. */
export function Button(props: ButtonProps) {
  const { variant = 'orange', size = 'md', icon, brand, arrow, glow, hover, className, children } = props;
  const hoverCls = hover === 'orange' ? styles.hoverOrange : hover === 'teal' ? styles.hoverTeal : undefined;
  const cls = [styles.button, styles[variant], styles[size], glow && styles.glow, hoverCls, className]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {icon && <Icon name={icon} size={size === 'xl' ? 20 : 18} className={styles.icon} />}
      {brand && <BrandIcon name={brand} size={size === 'xl' ? 24 : 20} />}
      <span>{children}</span>
      {arrow && <Icon name="arrowRight" size={18} className={styles.arrow} />}
    </>
  );

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} onClick={props.onClick} className={cls} aria-current={props.ariaCurrent}>
        {content}
      </Link>
    );
  }
  if ('href' in props && props.href) {
    const external = /^https?:/.test(props.href);
    return (
      <a href={props.href} onClick={props.onClick} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {content}
      </a>
    );
  }
  if ('as' in props && props.as === 'span') {
    return <span className={cls}>{content}</span>;
  }
  return (
    // Only the plain-button variant reaches here, whose onClick takes no event.
    <button type={props.type ?? 'button'} onClick={props.onClick as (() => void) | undefined} className={cls}>
      {content}
    </button>
  );
}
