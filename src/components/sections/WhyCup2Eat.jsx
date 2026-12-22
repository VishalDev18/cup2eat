import { home } from '../../content/home';
import { getIcon } from '../../lib/icons';
import { Section, SectionHeader } from '../ui/Section';
import { Card } from '../ui/Card';
import { Reveal, RevealItem, RevealStagger } from '../ui/Reveal';

export function WhyCup2Eat() {
  const { whyCup2Eat } = home;

  return (
    <Section id="why-cup2eat" tone="white">
      <Reveal>
        <SectionHeader
          eyebrow={whyCup2Eat.eyebrow}
          title={whyCup2Eat.title}
          subtitle={whyCup2Eat.subtitle}
        />
      </Reveal>

      <RevealStagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {whyCup2Eat.benefits.map((benefit) => {
          const Icon = getIcon(benefit.icon);
          return (
            <RevealItem key={benefit.title}>
              <Card hoverable className="h-full border-brand-green/10 bg-brand-cream/35">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-green-light text-brand-green">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-heading text-lg font-bold text-brand-charcoal">
                  {benefit.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-brand-muted sm:text-base">
                  {benefit.description}
                </p>
              </Card>
            </RevealItem>
          );
        })}
      </RevealStagger>
    </Section>
  );
}
