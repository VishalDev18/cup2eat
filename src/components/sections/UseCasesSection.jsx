import { home } from '../../content/home';
import { getIcon } from '../../lib/icons';
import { Section, SectionHeader } from '../ui/Section';
import { Badge } from '../ui/Badge';
import { Reveal, RevealItem, RevealStagger } from '../ui/Reveal';

export function UseCasesSection() {
  const { useCases } = home;

  return (
    <Section id="who-its-for" tone="softGreen">
      <Reveal>
        <SectionHeader
          eyebrow={useCases.eyebrow}
          title={useCases.title}
          subtitle={useCases.subtitle}
        />
      </Reveal>

      <RevealStagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {useCases.items.map((item) => {
          const Icon = getIcon(item.icon);
          return (
            <RevealItem key={item.title}>
              <div className="flex h-full flex-col rounded-3xl border border-brand-green/10 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-cream text-brand-brown">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div className="mt-4">
                  <Badge variant="lime">{item.highlight}</Badge>
                </div>
                <h3 className="mt-3 font-heading text-lg font-bold text-brand-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-muted">
                  {item.description}
                </p>
              </div>
            </RevealItem>
          );
        })}
      </RevealStagger>
    </Section>
  );
}
