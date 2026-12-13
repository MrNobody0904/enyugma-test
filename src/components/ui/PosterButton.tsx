import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Variant = 'mustard' | 'cream' | 'crimson' | 'charcoal';

interface CommonProps {
  variant?: Variant;
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: undefined;
    href?: undefined;
  };

type ButtonAsLink = CommonProps & {
  to: string;
  href?: undefined;
};

type ButtonAsAnchor = CommonProps & {
  href: string;
  to?: undefined;
  target?: string;
  rel?: string;
};

export type PosterButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

const VARIANT_CLASSES: Record<Variant, string> = {
  // Charcoal on mustard guarantees WCAG AA contrast (>10:1)
  mustard:
    'bg-mustard text-charcoal border-charcoal shadow-poster hover:bg-gold hover:-translate-x-0.5 hover:-translate-y-0.5',
  cream:
    'bg-cream text-charcoal border-charcoal shadow-poster hover:bg-mustard hover:-translate-x-0.5 hover:-translate-y-0.5',
  crimson:
    'bg-crimson text-cream border-charcoal shadow-poster-charcoal hover:bg-charcoal hover:text-mustard hover:-translate-x-0.5 hover:-translate-y-0.5',
  charcoal:
    'bg-charcoal text-mustard border-charcoal shadow-poster hover:bg-crimson hover:text-cream hover:-translate-x-0.5 hover:-translate-y-0.5',
};

const SIZE_CLASSES = {
  sm: 'px-3.5 py-2 text-xs tracking-[0.14em] min-h-[40px]',
  md: 'px-5 py-3 text-sm tracking-[0.16em] min-h-[48px]',
  lg: 'px-7 py-3.5 text-base tracking-[0.18em] min-h-[52px]',
};

export function PosterButton(props: PosterButtonProps) {
  const { variant = 'mustard', size = 'md', children, className = '' } = props;
  const baseClass = `inline-flex items-center justify-center gap-2 border-[3px] rounded-poster font-sans font-bold uppercase transition-transform duration-150 active:translate-x-[2px] active:translate-y-[2px] ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} className={baseClass}>
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    return (
      <a href={props.href} target={props.target} rel={props.rel} className={baseClass}>
        {children}
      </a>
    );
  }

  const { variant: _v, size: _s, children: _c, className: _cl, ...rest } = props;
  return (
    <button type="button" {...rest} className={baseClass}>
      {children}
    </button>
  );
}
