import { home } from '../../content/home';
import { getIcon } from '../../lib/icons';
import { Section, SectionHeader } from '../ui/Section';
import { Reveal, RevealItem, RevealStagger } from '../ui/Reveal';
import { AnimatedCounter } from './AnimatedCounter';

export function ImpactSection() {
  const { impact } = home;

  return (
    <Section id="impact" tone="green" className="overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-lime/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-white/10 blur-3xl"
      />

      <div className="relative z-10">
        <Reveal>
          <SectionHeader
            eyebrow={impact.eyebrow}
            title={impact.title}
            subtitle={impact.subtitle}
            light
          />
        </Reveal>

        <RevealStagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {impact.stats.map((stat) => {
            const Icon = getIcon(stat.icon);
            return (
              <RevealItem key={stat.label}>
                <div className="flex h-full flex-col items-center rounded-3xl border border-white/15 bg-white/10 p-7 text-center backdrop-blur-sm">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-brand-lime-soft">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <p className="mt-5 font-heading text-4xl font-extrabold text-white lg:text-[2.6rem]">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-2 text-sm font-medium text-white/85">{stat.label}</p>
                </div>
              </RevealItem>
            );
          })}
        </RevealStagger>
      </div>
    </Section>
  );
}
