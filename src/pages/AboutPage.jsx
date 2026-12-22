import { CheckCircle2 } from 'lucide-react';
import { aboutPage } from '../content/pages';
import { getIcon } from '../lib/icons';
import { SeoHead } from '../components/seo/SeoHead';
import { PageTransition } from '../components/layout/PageTransition';
import { CtaBanner } from '../components/sections/CtaBanner';
import { Container } from '../components/ui/Container';
import { Section, SectionHeader } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { OptimizedImage } from '../components/ui/OptimizedImage';
import { Reveal, RevealItem, RevealStagger } from '../components/ui/Reveal';

export default function AboutPage() {
  const { hero, mission, sustainability, ingredients, cta } = aboutPage;

  return (
    <PageTransition>
      <SeoHead
        title={aboutPage.seo.title}
        description={aboutPage.seo.description}
        image={hero.image}
        path="/about"
      />

      {/* Story Hero */}
      <section className="bg-organic-glow bg-brand-cream pb-16 pt-28 sm:pb-24 sm:pt-36">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-6">
              <span className="inline-flex rounded-full bg-brand-green-light px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-green">
                {hero.eyebrow}
              </span>
              <h1 className="mt-4 font-heading text-fluid-hero font-extrabold text-brand-charcoal">
                {hero.title}
              </h1>
              <p className="mt-5 text-fluid-lead text-brand-muted">{hero.subtitle}</p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="overflow-hidden rounded-[2rem] border border-white/80 bg-white p-2.5 shadow-lift">
                <OptimizedImage
                  src={hero.image}
                  alt={hero.imageAlt}
                  width={1024}
                  height={768}
                  eager
                  containerClassName="aspect-[4/3] w-full rounded-[1.5rem]"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Mission */}
      <Section tone="white">
        <Reveal>
          <SectionHeader eyebrow={mission.eyebrow} title={mission.title} />
        </Reveal>
        <RevealStagger className="mt-12 grid gap-6 md:grid-cols-3">
          {mission.cards.map((card) => {
            const Icon = getIcon(card.icon);
            return (
              <RevealItem key={card.title}>
                <Card hoverable className="h-full bg-brand-cream/40">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-green text-white shadow-sm">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 font-heading text-xl font-bold text-brand-charcoal">
                    {card.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-brand-muted sm:text-base">
                    {card.description}
                  </p>
                </Card>
              </RevealItem>
            );
          })}
        </RevealStagger>
      </Section>

      {/* Sustainability Promise */}
      <Section tone="softGreen">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <SectionHeader
              eyebrow={sustainability.eyebrow}
              title={sustainability.title}
              align="left"
            />
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-brand-muted sm:text-base">
              {sustainability.body.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <Card className="bg-white p-7 sm:p-8">
              <ul className="space-y-4">
                {sustainability.commitments.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-brand-green"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-brand-charcoal sm:text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
      </Section>

      {/* Ingredients */}
      <Section tone="white">
        <Reveal>
          <SectionHeader
            eyebrow={ingredients.eyebrow}
            title={ingredients.title}
            subtitle={ingredients.subtitle}
          />
        </Reveal>
        <RevealStagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ingredients.items.map((item) => (
            <RevealItem key={item.name}>
              <Card hoverable className="h-full border-brand-green/10 bg-brand-cream/40">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-green">
                  {item.role}
                </p>
                <h3 className="mt-2 font-heading text-lg font-bold text-brand-charcoal">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  {item.detail}
                </p>
              </Card>
            </RevealItem>
          ))}
        </RevealStagger>
      </Section>

      <CtaBanner
        eyebrow={cta.eyebrow}
        title={cta.title}
        subtitle={cta.subtitle}
        primaryLabel={cta.primaryLabel}
        primaryTo={cta.primaryTo}
        secondaryLabel={cta.secondaryLabel}
        secondaryTo={cta.secondaryTo}
      />
    </PageTransition>
  );
}
