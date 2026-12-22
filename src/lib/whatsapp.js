import { site } from '../content/site';

/**
 * Builds a prefilled wa.me link using the central WhatsApp number in src/content/site.js.
 */
export function buildWhatsAppUrl(customMessage) {
  const number = (site.contact.whatsappNumber || '').replace(/\D/g, '');
  const message = customMessage || site.contact.whatsappDefaultMessage;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a product-specific WhatsApp order link.
 */
export function buildProductWhatsAppUrl(product) {
  const message = `Hi ${site.brand.name}! I would like to order "${product.name}" (${product.size}, ${product.flavor}). Could you share pricing and delivery details?`;
  return buildWhatsAppUrl(message);
}

/**
 * Builds a WhatsApp fallback link containing submitted contact form data.
 */
export function buildFormWhatsAppUrl(formValues) {
  const lines = [
    `Hi ${site.brand.name}! I'd like a bulk quote:`,
    formValues.name ? `Name: ${formValues.name}` : null,
    formValues.phone ? `Phone: ${formValues.phone}` : null,
    formValues.email ? `Email: ${formValues.email}` : null,
    formValues.businessType ? `Type: ${formValues.businessType}` : null,
    formValues.quantity ? `Quantity: ${formValues.quantity}` : null,
    formValues.message ? `Message: ${formValues.message}` : null,
  ].filter(Boolean);

  return buildWhatsAppUrl(lines.join('\n'));
}
