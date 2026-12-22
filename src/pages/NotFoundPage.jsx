import { ArrowLeft, Cookie } from 'lucide-react';
import { notFoundPage } from '../content/pages';
import { SeoHead } from '../components/seo/SeoHead';
import { PageTransition } from '../components/layout/PageTransition';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';

export default function NotFoundPage() {
  return (
    <PageTransition>
      <SeoHead
        title={notFoundPage.seo.title}
        description={notFoundPage.seo.description}
        path="/404"
        noIndex
      />

      <section className="flex min-h-[75vh] items-center bg-organic-glow bg-brand-cream pb-20 pt-32">
        <Container className="max-w-xl text-center">
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-brand-green-light text-brand-green shadow-soft">
            <Cookie className="h-8 w-8" aria-hidden="true" />
          </span>
          <p className="mt-6 font-heading text-6xl font-extrabold text-brand-green sm:text-7xl">
            {notFoundPage.code}
          </p>
          <h1 className="mt-3 font-heading text-2xl font-bold text-brand-charcoal sm:text-3xl">
            {notFoundPage.title}
          </h1>
          <p className="mt-3 text-base text-brand-muted">{notFoundPage.subtitle}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button to={notFoundPage.primaryTo} variant="primary" size="lg">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {notFoundPage.primaryLabel}
            </Button>
            <Button to={notFoundPage.secondaryTo} variant="outline" size="lg">
              {notFoundPage.secondaryLabel}
            </Button>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}
