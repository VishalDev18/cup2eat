import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { home } from '../content/home';
import { products } from '../content/products';
import { SeoHead } from '../components/seo/SeoHead';
import { PageTransition } from '../components/layout/PageTransition';
import { HeroSection } from '../components/sections/HeroSection';
import { HowItWorks } from '../components/sections/HowItWorks';
import { WhyCup2Eat } from '../components/sections/WhyCup2Eat';
import { UseCasesSection } from '../components/sections/UseCasesSection';
import { ImpactSection } from '../components/sections/ImpactSection';
import { TestimonialsSlider } from '../components/sections/TestimonialsSlider';
import { FaqSection } from '../components/sections/FaqSection';
import { CtaBanner } from '../components/sections/CtaBanner';
import { ProductCard } from '../components/sections/ProductCard';
import { ProductModal } from '../components/sections/ProductModal';
import { Section, SectionHeader } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { Reveal, RevealItem, RevealStagger } from '../components/ui/Reveal';

export default function HomePage() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const featured = products.filter((p) => p.featured);
  const { featuredProducts, ctaBanner } = home;

  return (
    <PageTransition>
      <SeoHead
        title={home.seo.title}
        description={home.seo.description}
        path="/"
      />

      <HeroSection />
      <HowItWorks />

      {/* Featured Products */}
      <Section id="featured-products" tone="cream">
        <Reveal>
          <SectionHeader
            eyebrow={featuredProducts.eyebrow}
            title={featuredProducts.title}
            subtitle={featuredProducts.subtitle}
          />
        </Reveal>

        <RevealStagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {featured.map((product) => (
            <RevealItem key={product.id}>
              <ProductCard product={product} onOpenDetails={setSelectedProduct} />
            </RevealItem>
          ))}
        </RevealStagger>

        <Reveal delay={0.1} className="mt-10 text-center">
          <Button to={featuredProducts.viewAllTo} variant="outline" size="lg">
            {featuredProducts.viewAllLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </Reveal>
      </Section>

      <WhyCup2Eat />
      <UseCasesSection />
      <ImpactSection />
      <TestimonialsSlider />
      <FaqSection />

      <CtaBanner
        eyebrow={ctaBanner.eyebrow}
        title={ctaBanner.title}
        subtitle={ctaBanner.subtitle}
        primaryLabel={ctaBanner.primaryCta.label}
        primaryTo={ctaBanner.primaryCta.to}
        secondaryLabel={ctaBanner.secondaryCta.label}
        whatsappMessage={ctaBanner.secondaryCta.message}
      />

      <ProductModal
        product={selectedProduct}
        isOpen={Boolean(selectedProduct)}
        onClose={() => setSelectedProduct(null)}
      />
    </PageTransition>
  );
}
