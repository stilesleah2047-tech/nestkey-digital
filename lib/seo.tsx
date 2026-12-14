/**
 * Structured data (schema.org JSON-LD) helpers.
 * Only facts already published on the site are used — no ratings, prices or addresses.
 */
import { contact } from './contact-details';
import { brand, siteUrl } from './site';
import type { Article, Service } from './content';

const orgId = `${siteUrl}/#organization`;

export function organisationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': orgId,
    name: brand.name,
    url: siteUrl,
    logo: `${siteUrl}/brand/social-card.png`,
    slogan: brand.promise,
    description: brand.seoDescription,
    email: contact.email,
    telephone: contact.international,
    parentOrganization: { '@type': 'Organization', name: 'Nestkey' },
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: brand.name,
    url: siteUrl,
    inLanguage: 'en',
    publisher: { '@id': orgId },
  };
}

export function serviceSchema(s: Service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    serviceType: s.serviceType,
    description: s.seoDescription,
    url: `${siteUrl}/services/${s.slug}`,
    provider: { '@id': orgId },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${s.name} deliverables`,
      itemListElement: s.deliverables.map((d) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: d },
      })),
    },
  };
}

export function articleSchema(a: Article) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    datePublished: a.date,
    dateModified: a.date,
    image: `${siteUrl}/insights/${a.slug}/opengraph-image`,
    mainEntityOfPage: `${siteUrl}/insights/${a.slug}`,
    author: { '@id': orgId },
    publisher: { '@id': orgId },
    inLanguage: 'en',
  };
}

/** Breadcrumb trail. Pass [name, path] pairs, starting after Home. */
export function breadcrumbSchema(trail: [name: string, path: string][]) {
  const items: [string, string][] = [['Home', '/'], ...trail];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: `${siteUrl}${path === '/' ? '' : path}`,
    })),
  };
}

/** Renders one or more schema objects as a JSON-LD script tag. */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here; escape "<" so text can never close the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
