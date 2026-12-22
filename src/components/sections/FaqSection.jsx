import { home } from '../../content/home';
import { Section, SectionHeader } from '../ui/Section';
import { Accordion } from '../ui/Accordion';
import { Reveal } from '../ui/Reveal';

export function FaqSection() {
  const { faqs } = home;

  return (
    <Section id="faq" tone="white">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <SectionHeader
            eyebrow={faqs.eyebrow}
            title={faqs.title}
            subtitle={faqs.subtitle}
          />
        </Reveal>
        <Reveal delay={0.1} className="mt-10">
          <Accordion items={faqs.items} defaultOpenIndex={0} />
        </Reveal>
      </div>
    </Section>
  );
}
