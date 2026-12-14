import type { MetadataRoute } from 'next';
import { noIndex, siteUrl } from '../lib/site';

export default function robots(): MetadataRoute.Robots {
  // Staging/preview builds: block everything.
  if (noIndex) return { rules: { userAgent: '*', disallow: '/' } };
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
