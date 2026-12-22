import { ArrowRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../lib/whatsapp';
import { trackEvent } from '../../lib/analytics';
import { Section } from '../ui/Section';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';

export function CtaBanner({
  eyebrow,
  title,
  subtitle,
  primaryLabel,
  primaryTo = '/contact',
  secondaryLabel,
  secondaryTo,
  whatsappMessage,
}) {
  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  return (
    <Section tone="cream" className="py-14 sm:py-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.25rem] bg-leaf-gradient px-6 py-12 text-center text-white shadow-lift sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-lime/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-brand-orange/20 blur-3xl"
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            {eyebrow && (
              <span className="inline-flex rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-lime-soft">
                {eyebrow}
              </span>
            )}
            <h2 className="mt-4 font-heading text-fluid-h2 font-extrabold text-white">
              {title}
            </h2>
            <p className="mt-4 text-fluid-lead text-white/90">{subtitle}</p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              {primaryLabel && (
                <Button to={primaryTo} variant="primary" size="lg">
                  {primaryLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              )}
              {secondaryLabel &&
                (secondaryTo ? (
                  <Button to={secondaryTo} variant="outlineLight" size="lg">
                    {secondaryLabel}
                  </Button>
                ) : (
                  <Button
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    variant="outlineLight"
                    size="lg"
                    onClick={() => trackEvent('whatsapp_click', { source: 'cta_banner' })}
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    {secondaryLabel}
                  </Button>
                ))}
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
