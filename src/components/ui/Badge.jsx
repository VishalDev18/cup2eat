const VARIANTS = {
  green: 'bg-brand-green-light text-brand-green-dark',
  lime: 'bg-brand-lime-soft text-brand-green-dark',
  orange: 'bg-[#FFF0E5] text-[#B84A0A]',
  brown: 'bg-[#F0E6E2] text-brand-brown',
  solidGreen: 'bg-brand-green text-white',
  solidOrange: 'bg-brand-orange text-brand-charcoal',
};

export function Badge({ children, variant = 'green', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${
        VARIANTS[variant] || VARIANTS.green
      } ${className}`}
    >
      {children}
    </span>
  );
}
