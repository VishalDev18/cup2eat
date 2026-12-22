import { Helmet } from 'react-helmet-async';
import { site } from '../../content/site';

export function SeoHead({ title, description, image, path = '/', jsonLd, noIndex = false }) {
  const fullTitle = title
    ? title.includes(site.brand.name)
      ? title
      : site.seo.titleTemplate.replace('%s', title)
    : site.seo.defaultTitle;

  const metaDescription = description || site.seo.defaultDescription;
  const canonicalUrl = `${site.brand.siteUrl}${path.startsWith('/') ? path : `/${path}`}`;
  const imageUrl = image
    ? image.startsWith('http')
      ? image
      : `${site.brand.siteUrl}${image}`
    : `${site.brand.siteUrl}${site.seo.defaultImage}`;

  const schemaBlocks = [site.seo.organization];
  if (jsonLd) {
    if (Array.isArray(jsonLd)) {
      schemaBlocks.push(...jsonLd);
    } else {
      schemaBlocks.push(jsonLd);
    }
  }

  return (
    <Helmet>
      <html lang="en" />
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={canonicalUrl} />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.brand.name} />
      <meta property="og:locale" content={site.seo.locale} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={imageUrl} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={site.seo.twitterHandle} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={imageUrl} />

      {/* Structured Data (JSON-LD) */}
      {schemaBlocks.map((schema, idx) => (
        <script key={idx} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
