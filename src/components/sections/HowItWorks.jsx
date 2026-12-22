import { home } from '../../content/home';
import { getIcon } from '../../lib/icons';
import { Section, SectionHeader } from '../ui/Section';
import { Card } from '../ui/Card';
import { Reveal, RevealItem, RevealStagger } from '../ui/Reveal';

export function HowItWorks() {
  const { howItWorks } = home;

  return (
    <Section id="how-it-works" tone="white">
      <Reveal>
        <SectionHeader
          eyebrow={howItWorks.eyebrow}
          title={howItWorks.title}
          subtitle={howItWorks.subtitle}
        />
      </Reveal>

      <RevealStagger className="mt-12 grid gap-6 md:grid-cols-3 lg:gap-8">
        {howItWorks.steps.map((step) => {
          const Icon = getIcon(step.icon);
          return (
            <RevealItem key={step.number}>
              <Card hoverable className="relative h-full bg-brand-cream/40">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-green text-white shadow-card">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="font-heading text-4xl font-extrabold text-brand-green/15">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-6 font-heading text-fluid-h3 font-bold text-brand-charcoal">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
                  {step.description}
                </p>
              </Card>
            </RevealItem>
          );
        })}
      </RevealStagger>
    </Section>
  );
}
