import { Container } from './Container';

const TONES = {
  cream: 'bg-brand-cream',
  white: 'bg-white',
  softGreen: 'bg-brand-green-light/70',
  creamDark: 'bg-brand-cream-dark/60',
  green: 'bg-leaf-gradient text-white',
};

export function Section({
  id,
  tone = 'cream',
  className = '',
  containerClassName = '',
  children,
  noContainer = false,
}) {
  return (
    <section
      id={id}
      className={`relative py-16 sm:py-20 lg:py-24 ${TONES[tone] || TONES.cream} ${className}`}
    >
      {noContainer ? children : <Container className={containerClassName}>{children}</Container>}
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
  className = '',
}) {
  const alignment = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-2xl';
  return (
    <div className={`${alignment} ${className}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${
            light
              ? 'bg-white/15 text-brand-lime-soft'
              : 'bg-brand-green-light text-brand-green'
          }`}
        >
          {eyebrow}
        </span>
      )}
      {title && (
        <h2
          className={`mt-3 font-heading text-fluid-h2 font-bold ${
            light ? 'text-white' : 'text-brand-charcoal'
          }`}
        >
          {title}
        </h2>
      )}
      {subtitle && (
        <p
          className={`mt-4 text-fluid-lead ${
            light ? 'text-white/85' : 'text-brand-muted'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
