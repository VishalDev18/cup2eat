import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { site } from '../../content/site';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';

export function BrandLogo({ className = '' }) {
  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2.5 font-heading text-xl font-bold tracking-tight text-brand-charcoal ${className}`}
    >
      <img
        src="/favicon.svg"
        alt={site.brand.logoAlt}
        width="36"
        height="36"
        className="h-9 w-9 rounded-xl shadow-sm"
      />
      <span>
        {site.brand.name.slice(0, 3)}
        <span className="text-brand-green">{site.brand.name.slice(3)}</span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (window.__lenis) window.__lenis.stop();
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      if (window.__lenis) window.__lenis.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-brand-brown/10 bg-brand-cream/95 py-3 shadow-soft backdrop-blur-md'
          : 'bg-transparent py-5'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-brand-green focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {site.nav.skipToContentLabel}
      </a>

      <Container className="flex items-center justify-between gap-4">
        <BrandLogo />

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {site.nav.links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-brand-green-light text-brand-green-dark font-semibold'
                    : 'text-brand-charcoal/85 hover:bg-brand-green-light/60 hover:text-brand-green-dark'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <Button to={site.nav.ctaTo} variant="primary" size="sm">
            {site.nav.ctaLabel}
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label={site.nav.mobileMenuOpenLabel}
          aria-expanded={mobileOpen}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-brand-charcoal shadow-soft md:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
      </Container>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 bg-brand-charcoal/50 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 flex h-full w-80 max-w-[85vw] flex-col justify-between bg-brand-cream p-6 shadow-lift"
            >
              <div>
                <div className="flex items-center justify-between">
                  <BrandLogo />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label={site.nav.mobileMenuCloseLabel}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-charcoal shadow-soft"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <ul className="mt-8 space-y-2">
                  {site.nav.links.map((link) => (
                    <li key={link.to}>
                      <NavLink
                        to={link.to}
                        end={link.to === '/'}
                        className={({ isActive }) =>
                          `block rounded-2xl px-4 py-3 font-heading text-base font-semibold transition-colors ${
                            isActive
                              ? 'bg-brand-green text-white'
                              : 'text-brand-charcoal hover:bg-brand-green-light'
                          }`
                        }
                      >
                        {link.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 border-t border-brand-brown/10 pt-5">
                <Button to={site.nav.ctaTo} variant="primary" size="lg" className="w-full">
                  {site.nav.ctaLabel}
                </Button>
                <p className="text-center text-xs text-brand-muted">
                  {site.footer.sustainabilityNote}
                </p>
              </div>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
