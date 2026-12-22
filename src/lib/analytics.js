/**
 * Cookie-free, privacy-friendly analytics placeholder (e.g. Plausible / Umami).
 * Configure VITE_ANALYTICS_SRC and VITE_ANALYTICS_DOMAIN in your environment
 * to enable automatic script loading without tracking cookies.
 */

export function initAnalytics() {
  const src = import.meta.env.VITE_ANALYTICS_SRC;
  const domain = import.meta.env.VITE_ANALYTICS_DOMAIN;

  if (!src || !domain || typeof document === 'undefined') {
    return;
  }

  if (document.querySelector(`script[src="${src}"]`)) {
    return;
  }

  const script = document.createElement('script');
  script.defer = true;
  script.setAttribute('data-domain', domain);
  script.src = src;
  document.head.appendChild(script);
}

/**
 * Lightweight custom event tracker. Safe no-op when no analytics provider is attached.
 */
export function trackEvent(eventName, props = {}) {
  if (typeof window === 'undefined') return;
  if (typeof window.plausible === 'function') {
    window.plausible(eventName, { props });
  }
}
