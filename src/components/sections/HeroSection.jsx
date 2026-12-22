import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { home } from '../../content/home';
import { getIcon } from '../../lib/icons';
import { buildWhatsAppUrl } from '../../lib/whatsapp';
import { trackEvent } from '../../lib/analytics';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { OptimizedImage } from '../ui/OptimizedImage';

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const { hero } = home;
  const TopIcon = getIcon(hero.floatingCardTop.icon);
  const BottomIcon = getIcon(hero.floatingCardBottom.icon);
  const whatsappUrl = buildWhatsAppUrl(hero.primaryCta.message);

  return (
    <section className="relative overflow-hidden bg-brand-cream bg-organic-glow pb-16 pt-28 sm:pb-24 sm:pt-36 lg:pb-28 lg:pt-40">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-green/15 bg-white/80 px-4 py-1.5 text-xs font-semibold tracking-wide text-brand-green-dark shadow-soft backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-brand-lime" aria-hidden="true" />
              {hero.badge}
            </span>

            <h1 className="mt-6 font-heading text-fluid-hero font-extrabold text-brand-charcoal">
              {hero.headline}
            </h1>

            <p className="mt-5 max-w-xl text-fluid-lead text-brand-muted">
              {hero.subtext}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer noopener"
                variant="primary"
                size="lg"
                onClick={() => trackEvent('whatsapp_click', { source: 'hero' })}
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                {hero.primaryCta.label}
              </Button>
              <Button to={hero.secondaryCta.to} variant="outline" size="lg">
                {hero.secondaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {hero.trustChips.map((chip) => {
                const Icon = getIcon(chip.icon);
                return (
                  <div
                    key={chip.text}
                    className="inline-flex items-center gap-2 rounded-full bg-white/75 px-3.5 py-2 text-xs font-medium text-brand-brown shadow-sm"
                  >
                    <Icon className="h-4 w-4 text-brand-green" aria-hidden="true" />
                    <span>{chip.text}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Product Image Column */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            {/* Subtle decorative ring behind image */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 -z-0 rounded-[2.5rem] bg-gradient-to-br from-brand-lime-soft/60 via-transparent to-brand-orange/15 blur-xl"
            />

            <motion.div
              animate={prefersReduced ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 overflow-hidden rounded-[2rem] border border-white/80 bg-white p-2.5 shadow-lift"
            >
              <OptimizedImage
                src={hero.image}
                alt={hero.imageAlt}
                width={1024}
                height={768}
                eager
                containerClassName="aspect-[4/3] w-full rounded-[1.5rem]"
              />
            </motion.div>

            {/* Floating Stat Card Top */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.35 }}
              className="absolute -left-2 top-8 z-20 hidden items-center gap-3 rounded-2xl border border-brand-brown/10 bg-white/95 px-4 py-3 shadow-card backdrop-blur-sm sm:flex lg:-left-6"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-green-light text-brand-green">
                <TopIcon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-heading text-sm font-bold text-brand-charcoal">
                  {hero.floatingCardTop.value}
                </p>
                <p className="text-xs text-brand-muted">{hero.floatingCardTop.label}</p>
              </div>
            </motion.div>

            {/* Floating Stat Card Bottom */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.45 }}
              className="absolute -bottom-4 right-4 z-20 hidden items-center gap-3 rounded-2xl border border-brand-brown/10 bg-white/95 px-4 py-3 shadow-card backdrop-blur-sm sm:flex lg:-right-4"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-lime-soft text-brand-green-dark">
                <BottomIcon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-heading text-sm font-bold text-brand-charcoal">
                  {hero.floatingCardBottom.value}
                </p>
                <p className="text-xs text-brand-muted">{hero.floatingCardBottom.label}</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
