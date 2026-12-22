import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { site } from '../../content/site';
import { buildWhatsAppUrl } from '../../lib/whatsapp';
import { trackEvent } from '../../lib/analytics';

export function WhatsAppFloat() {
  const prefersReduced = useReducedMotion();
  const href = buildWhatsAppUrl();

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={site.floatingWhatsApp.ariaLabel}
      onClick={() => trackEvent('whatsapp_click', { source: 'floating_button' })}
      initial={prefersReduced ? false : { opacity: 0, scale: 0.85, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.5 }}
      whileHover={prefersReduced ? undefined : { scale: 1.05 }}
      whileTap={prefersReduced ? undefined : { scale: 0.96 }}
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-[#0B2E16] shadow-lift transition-colors hover:bg-[#1EC05B] sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-5 w-5 fill-current" aria-hidden="true" />
      <span className="hidden sm:inline">{site.floatingWhatsApp.tooltip}</span>
    </motion.a>
  );
}
