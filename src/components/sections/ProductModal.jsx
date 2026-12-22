import { Check, MessageCircle } from 'lucide-react';
import { productsPage } from '../../content/products';
import { buildProductWhatsAppUrl } from '../../lib/whatsapp';
import { trackEvent } from '../../lib/analytics';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { OptimizedImage } from '../ui/OptimizedImage';

export function ProductModal({ product, isOpen, onClose }) {
  if (!product) return null;

  const { modalLabels, cardLabels } = productsPage;
  const whatsappUrl = buildProductWhatsAppUrl(product);
  const unitLabel = product.unitLabel || cardLabels.perUnitSuffix;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={product.name}
      closeAria={modalLabels.closeAria}
      maxWidth="max-w-4xl"
    >
      <div className="grid md:grid-cols-2">
        <div className="relative bg-white">
          <OptimizedImage
            src={product.image}
            alt={product.imageAlt}
            width={800}
            height={800}
            eager
            containerClassName="aspect-square w-full md:h-full"
          />
          {product.badge && (
            <div className="absolute left-5 top-5">
              <Badge variant="orange">{product.badge}</Badge>
            </div>
          )}
        </div>

        <div className="flex flex-col p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-green">
            {product.size} • {product.flavor}
          </p>
          <h2 className="mt-2 font-heading text-2xl font-bold text-brand-charcoal sm:text-3xl">
            {product.name}
          </h2>

          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="text-sm text-brand-muted">{cardLabels.pricePrefix}</span>
            <span className="font-heading text-3xl font-bold text-brand-green-dark">
              {product.currency}
              {product.price.toFixed(2)}
            </span>
            <span className="text-sm text-brand-muted">{unitLabel}</span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-brand-muted sm:text-base">
            {product.description}
          </p>

          <dl className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-white p-4 text-sm shadow-sm">
            <div>
              <dt className="text-xs font-medium text-brand-muted">{modalLabels.holdTime}</dt>
              <dd className="mt-0.5 font-semibold text-brand-charcoal">{product.holdTime}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-brand-muted">{modalLabels.shelfLife}</dt>
              <dd className="mt-0.5 font-semibold text-brand-charcoal">{product.shelfLife}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-brand-muted">{modalLabels.moq}</dt>
              <dd className="mt-0.5 font-semibold text-brand-charcoal">{product.moq}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-brand-muted">{modalLabels.size}</dt>
              <dd className="mt-0.5 font-semibold text-brand-charcoal">{product.size}</dd>
            </div>
          </dl>

          {product.highlights && (
            <div className="mt-5">
              <h3 className="font-heading text-sm font-bold text-brand-charcoal">
                {modalLabels.highlights}
              </h3>
              <ul className="mt-2 space-y-1.5">
                {product.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm text-brand-muted">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {product.ingredients && (
            <p className="mt-5 text-xs leading-relaxed text-brand-muted">
              <strong className="font-semibold text-brand-charcoal">
                {modalLabels.ingredients}:{' '}
              </strong>
              {product.ingredients}
            </p>
          )}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer noopener"
              variant="primary"
              size="md"
              className="flex-1"
              onClick={() =>
                trackEvent('whatsapp_click', { source: 'product_modal', product: product.id })
              }
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {modalLabels.orderWhatsApp}
            </Button>
            <Button to="/contact" variant="outline" size="md" onClick={onClose}>
              {modalLabels.requestQuote}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
