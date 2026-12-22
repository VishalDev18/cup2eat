import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { RotateCcw } from 'lucide-react';
import { products, productsPage } from '../content/products';
import { site } from '../content/site';
import { SeoHead } from '../components/seo/SeoHead';
import { PageTransition } from '../components/layout/PageTransition';
import { ProductCard } from '../components/sections/ProductCard';
import { ProductModal } from '../components/sections/ProductModal';
import { CtaBanner } from '../components/sections/CtaBanner';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';

export default function ProductsPage() {
  const { id: routeProductId } = useParams();
  const navigate = useNavigate();

  const [activeSize, setActiveSize] = useState(productsPage.filterLabels.all);
  const [activeFlavor, setActiveFlavor] = useState(productsPage.filterLabels.all);

  const sizeOptions = useMemo(() => {
    const groups = Array.from(new Set(products.map((p) => p.sizeGroup)));
    return [productsPage.filterLabels.all, ...groups];
  }, []);

  const flavorOptions = useMemo(() => {
    const flavors = Array.from(new Set(products.map((p) => p.flavor)));
    return [productsPage.filterLabels.all, ...flavors];
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const sizeMatch =
        activeSize === productsPage.filterLabels.all || p.sizeGroup === activeSize;
      const flavorMatch =
        activeFlavor === productsPage.filterLabels.all || p.flavor === activeFlavor;
      return sizeMatch && flavorMatch;
    });
  }, [activeSize, activeFlavor]);

  const selectedProduct = useMemo(
    () => products.find((p) => p.id === routeProductId) || null,
    [routeProductId]
  );

  const handleOpenDetails = (product) => {
    navigate(`/products/${product.id}`, { replace: false });
  };

  const handleCloseModal = () => {
    navigate('/products', { replace: false });
  };

  const resetFilters = () => {
    setActiveSize(productsPage.filterLabels.all);
    setActiveFlavor(productsPage.filterLabels.all);
  };

  // Product JSON-LD schema for catalog SEO
  const productSchemas = products.map((product) => ({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: `${site.brand.siteUrl}${product.image}`,
    description: product.description,
    brand: {
      '@type': 'Brand',
      name: site.brand.name,
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: product.currencyCode,
      price: product.price.toFixed(2),
      availability: 'https://schema.org/InStock',
      url: `${site.brand.siteUrl}/products/${product.id}`,
    },
  }));

  const countLabel =
    filteredProducts.length === 1
      ? productsPage.filterLabels.resultSingular
      : productsPage.filterLabels.resultPlural;

  return (
    <PageTransition>
      <SeoHead
        title={selectedProduct ? selectedProduct.name : productsPage.seo.title}
        description={
          selectedProduct ? selectedProduct.description : productsPage.seo.description
        }
        image={selectedProduct ? selectedProduct.image : undefined}
        path={selectedProduct ? `/products/${selectedProduct.id}` : '/products'}
        jsonLd={productSchemas}
      />

      {/* Page Hero */}
      <section className="bg-organic-glow bg-brand-cream pb-10 pt-28 sm:pb-14 sm:pt-36">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <span className="inline-flex rounded-full bg-brand-green-light px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-green">
            {productsPage.eyebrow}
          </span>
          <h1 className="mt-4 font-heading text-fluid-hero font-extrabold text-brand-charcoal">
            {productsPage.title}
          </h1>
          <p className="mt-4 text-fluid-lead text-brand-muted">
            {productsPage.subtitle}
          </p>
        </div>
      </section>

      {/* Filters & Grid */}
      <Section tone="white" className="pt-10 sm:pt-14">
        <div className="rounded-3xl border border-brand-brown/10 bg-brand-cream/55 p-5 sm:p-6">
          <div className="grid gap-5 lg:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-brown">
                {productsPage.filterLabels.sizeLabel}
              </p>
              <div className="no-scrollbar mt-2.5 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap">
                {sizeOptions.map((option) => {
                  const active = activeSize === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setActiveSize(option)}
                      aria-pressed={active}
                      className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                        active
                          ? 'bg-brand-green text-white shadow-sm'
                          : 'bg-white text-brand-charcoal hover:bg-brand-green-light'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-brown">
                {productsPage.filterLabels.flavorLabel}
              </p>
              <div className="no-scrollbar mt-2.5 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap">
                {flavorOptions.map((option) => {
                  const active = activeFlavor === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setActiveFlavor(option)}
                      aria-pressed={active}
                      className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                        active
                          ? 'bg-brand-green text-white shadow-sm'
                          : 'bg-white text-brand-charcoal hover:bg-brand-green-light'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-brand-brown/10 pt-4 text-sm text-brand-muted">
            <p>
              Showing <strong className="text-brand-charcoal">{filteredProducts.length}</strong>{' '}
              {countLabel}
            </p>
            {(activeSize !== productsPage.filterLabels.all ||
              activeFlavor !== productsPage.filterLabels.all) && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 font-semibold text-brand-green hover:underline"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                {productsPage.filterLabels.resetLabel}
              </button>
            )}
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {filteredProducts.map((product, idx) => (
              <Reveal key={product.id} delay={idx * 0.05}>
                <ProductCard product={product} onOpenDetails={handleOpenDetails} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-3xl border border-dashed border-brand-brown/25 bg-brand-cream/40 px-6 py-16 text-center">
            <h2 className="font-heading text-xl font-bold text-brand-charcoal">
              {productsPage.filterLabels.emptyTitle}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-brand-muted">
              {productsPage.filterLabels.emptyBody}
            </p>
            <Button variant="green" size="md" className="mt-6" onClick={resetFilters}>
              {productsPage.filterLabels.resetLabel}
            </Button>
          </div>
        )}
      </Section>

      <CtaBanner
        title={productsPage.bottomCta.title}
        subtitle={productsPage.bottomCta.subtitle}
        primaryLabel={productsPage.bottomCta.primaryLabel}
        primaryTo={productsPage.bottomCta.primaryTo}
        secondaryLabel={productsPage.bottomCta.secondaryLabel}
      />

      <ProductModal
        product={selectedProduct}
        isOpen={Boolean(selectedProduct)}
        onClose={handleCloseModal}
      />
    </PageTransition>
  );
}
