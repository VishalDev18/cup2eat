import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { home } from '../../content/home';
import { Section, SectionHeader } from '../ui/Section';
import { Reveal } from '../ui/Reveal';

export function TestimonialsSlider() {
  const { testimonials } = home;
  const items = testimonials.items;
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);

  const active = items[index];

  return (
    <Section id="testimonials" tone="cream">
      <Reveal>
        <SectionHeader
          eyebrow={testimonials.eyebrow}
          title={testimonials.title}
          subtitle={testimonials.subtitle}
        />
      </Reveal>

      <div className="mx-auto mt-12 max-w-3xl">
        <div className="relative overflow-hidden rounded-[2rem] border border-brand-brown/10 bg-white p-7 shadow-card sm:p-11">
          <Quote
            className="h-10 w-10 text-brand-lime/70"
            aria-hidden="true"
          />

          <div className="mt-4 min-h-[168px] sm:min-h-[145px]">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={index}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex gap-1 text-brand-orange" aria-label={`${active.rating} out of 5 stars`}>
                  {Array.from({ length: active.rating }).map((_, starIdx) => (
                    <Star key={starIdx} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-4 text-lg leading-relaxed text-brand-charcoal sm:text-xl">
                  “{active.quote}”
                </p>
                <footer className="mt-6">
                  <p className="font-heading text-base font-bold text-brand-charcoal">
                    {active.name}
                  </p>
                  <p className="text-sm text-brand-muted">
                    {active.role} • {active.company}
                  </p>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-brand-brown/10 pt-6">
            <div className="flex items-center gap-2">
              {items.map((item, i) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`${testimonials.dotAriaPrefix} ${i + 1}`}
                  aria-current={i === index ? 'true' : undefined}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    i === index ? 'w-8 bg-brand-green' : 'w-2.5 bg-brand-brown/20 hover:bg-brand-green/50'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label={testimonials.prevAria}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-brown/15 bg-brand-cream text-brand-charcoal transition-colors hover:bg-brand-green hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label={testimonials.nextAria}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-brown/15 bg-brand-cream text-brand-charcoal transition-colors hover:bg-brand-green hover:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
