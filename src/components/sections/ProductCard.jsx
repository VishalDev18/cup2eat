import { MessageCircle } from 'lucide-react';
import { productsPage } from '../../content/products';
import { buildProductWhatsAppUrl } from '../../lib/whatsapp';
import { trackEvent } from '../../lib/analytics';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { OptimizedImage } from '../ui/OptimizedImage';

function getBadgeVariant(badge = '') {
  const lower = badge.toLowerCase();
  if (lower.includes('best') || lower.includes('starter')) return 'orange';
  if (lower.includes('new') || lower.includes('seasonal')) return 'brown';
  return 'lime';
}

export function ProductCard({ product, onOpenDetails }) {
  const labels = productsPage.cardLabels;
  const whatsappUrl = buildProductWhatsAppUrl(product);
  const unitLabel = product.unitLabel || labels.perUnitSuffix;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-brand-brown/10 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <button
        type="button"
        onClick={() => onOpenDetails(product)}
        className="relative block text-left focus-visible:outline-offset-[-3px]"
        aria-label={`${labels.viewDetails}: ${product.name}`}
      >
        <OptimizedImage
          src={product.image}
          alt={product.imageAlt}
          width={800}
          height={800}
          containerClassName="aspect-square w-full"
          className="transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <div className="absolute left-4 top-4">
            <Badge variant={getBadgeVariant(product.badge)}>{product.badge}</Badge>
          </div>
        )}
      </button>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 text-xs font-medium text-brand-brown">
          <span>{product.size}</span>
          <span aria-hidden="true">•</span>
          <span className="truncate">{product.flavor}</span>
        </div>

        <h3 className="mt-2 font-heading text-lg font-bold text-brand-charcoal sm:text-xl">
          <button
            type="button"
            onClick={() => onOpenDetails(product)}
            className="text-left transition-colors hover:text-brand-green"
          >
            {product.name}
          </button>
        </h3>

        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-brand-muted">
          {product.description}
        </p>

        <div className="mt-5 flex items-baseline gap-1.5 border-t border-brand-brown/10 pt-4">
          <span className="text-xs font-medium text-brand-muted">{labels.pricePrefix}</span>
          <span className="font-heading text-2xl font-bold text-brand-green-dark">
            {product.currency}
            {product.price.toFixed(2)}
          </span>
          <span className="text-xs text-brand-muted">{unitLabel}</span>
        </div>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <Button
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer noopener"
            variant="primary"
            size="sm"
            className="flex-1"
            onClick={() =>
              trackEvent('whatsapp_click', { source: 'product_card', product: product.id })
            }
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {labels.orderWhatsApp}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onOpenDetails(product)}
          >
            {labels.viewDetails}
          </Button>
        </div>
      </div>
    </article>
  );
}
