import { Link } from 'react-router-dom';
import { Leaf, Mail, MapPin, Phone } from 'lucide-react';
import { site } from '../../content/site';
import { getIcon } from '../../lib/icons';
import { Container } from '../ui/Container';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-brown/10 bg-[#1B331E] text-white">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5 font-heading text-2xl font-bold text-white">
              <img
                src="/favicon.svg"
                alt={site.brand.logoAlt}
                width="38"
                height="38"
                className="h-9 w-9 rounded-xl"
              />
              <span>
                {site.brand.name.slice(0, 3)}
                <span className="text-brand-lime">{site.brand.name.slice(3)}</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
              {site.brand.shortDescription}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-brand-lime-soft">
              <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{site.footer.sustainabilityNote}</span>
            </div>
            <div className="mt-6 flex items-center gap-3">
              {site.social.map((item) => {
                const Icon = getIcon(item.icon);
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={item.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand-lime hover:text-brand-charcoal"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Link Columns */}
          {site.footer.columns.map((column) => (
            <div key={column.heading} className="lg:col-span-2">
              <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-brand-lime-soft">
                {column.heading}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-white/80 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Column */}
          <div className="lg:col-span-4">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-brand-lime-soft">
              {site.footer.contactHeading}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-lime" aria-hidden="true" />
                <span>{site.contact.addressLines.join(', ')}</span>
              </li>
              <li>
                <a
                  href={site.contact.phoneHref}
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-brand-lime" aria-hidden="true" />
                  <span>{site.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-brand-lime" aria-hidden="true" />
                  <span>{site.contact.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/70 sm:flex-row">
          <p>
            © {year} {site.brand.name}. {site.footer.copyrightSuffix}
          </p>
          <p>{site.footer.madeWithLabel}</p>
        </div>
      </Container>
    </footer>
  );
}
