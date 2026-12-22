import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-brand-orange text-brand-charcoal font-semibold shadow-cta hover:bg-brand-orange-hover hover:-translate-y-0.5 active:translate-y-0',
  green:
    'bg-brand-green text-white font-semibold shadow-card hover:bg-brand-green-dark hover:-translate-y-0.5 active:translate-y-0',
  outline:
    'border-2 border-brand-green text-brand-green font-semibold bg-transparent hover:bg-brand-green hover:text-white',
  outlineLight:
    'border-2 border-white/80 text-white font-semibold bg-white/10 backdrop-blur-sm hover:bg-white hover:text-brand-green-dark',
  ghost:
    'text-brand-green font-semibold hover:bg-brand-green-light',
  cream:
    'bg-brand-cream text-brand-green-dark font-semibold shadow-soft hover:bg-white hover:-translate-y-0.5',
};

const SIZES = {
  sm: 'px-4 py-2 text-sm rounded-full',
  md: 'px-6 py-3 text-sm sm:text-base rounded-full',
  lg: 'px-7 py-3.5 text-base rounded-full',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  type = 'button',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 whitespace-nowrap transition-[transform,background-color,color,border-color,box-shadow] duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green disabled:opacity-60 disabled:pointer-events-none cursor-pointer';
  const classes = `${base} ${VARIANTS[variant] || VARIANTS.primary} ${
    SIZES[size] || SIZES.md
  } ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
