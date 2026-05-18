import React from 'react';
import { Helmet } from 'react-helmet-async';

/**
 * SEO component — Prompt 10
 * Universal SEO wrapper injecting all meta tags and structured data.
 */
const SEO = ({
  title = 'ClinicBook',
  description = 'Book doctor appointments instantly across India. Find verified specialists, check real-time slot availability, and consult via video — all on ClinicBook.',
  keywords = [],
  ogImage = 'https://res.cloudinary.com/clinicbook/image/upload/v1/og-default.png',
  ogType = 'website',
  canonicalUrl,
  structuredData = [],
  noIndex = false,
}) => {
  const fullTitle = title === 'ClinicBook' ? title : `${title} — ClinicBook`;
  const canonical = canonicalUrl || (typeof window !== 'undefined' ? window.location.href : '');

  /* Default WebSite + MedicalOrganization schema on every page */
  const defaultSchemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'ClinicBook',
      url: 'https://clinicbook.in',
      potentialAction: {
        '@type': 'SearchAction',
        target: 'https://clinicbook.in/doctors?q={search_term_string}',
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'MedicalOrganization',
      name: 'ClinicBook',
      description,
      url: 'https://clinicbook.in',
      logo: 'https://clinicbook.in/logo.png',
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+91-9999999999',
          contactType: 'customer service',
          areaServed: 'IN',
          availableLanguage: ['English', 'Hindi', 'Marathi', 'Gujarati'],
        },
      ],
      sameAs: [
        'https://twitter.com/clinicbook',
        'https://linkedin.com/company/clinicbook',
        'https://instagram.com/clinicbook',
      ],
    },
    ...structuredData,
  ];

  return (
    <Helmet>
      {/* Primary */}
      <html lang="en-IN" />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords.length > 0 && <meta name="keywords" content={keywords.join(', ')} />}
      <meta name="robots" content={noIndex ? 'noindex, nofollow' : 'index, follow'} />
      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content="ClinicBook" />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@clinicbook" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* hreflang */}
      <link rel="alternate" hreflang="en-IN" href={canonical} />
      <link rel="alternate" hreflang="hi" href={`${canonical}?lang=hi`} />
      <link rel="alternate" hreflang="mr" href={`${canonical}?lang=mr`} />
      <link rel="alternate" hreflang="gu" href={`${canonical}?lang=gu`} />
      <link rel="alternate" hreflang="x-default" href="https://clinicbook.in" />

      {/* Resource hints */}
      <link rel="dns-prefetch" href="//res.cloudinary.com" />
      <link rel="preconnect" href="https://res.cloudinary.com" />
      <link rel="dns-prefetch" href="//fonts.googleapis.com" />

      {/* Structured data */}
      {defaultSchemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;
export { SEO };
