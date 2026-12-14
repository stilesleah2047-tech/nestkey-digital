import type { MetadataRoute } from 'next';
import { publishedArticles, services, visibleProjects } from '../lib/content';
import { siteUrl } from '../lib/site';

/** Update when page content changes meaningfully; Google uses lastModified as a hint. */
const SITE_UPDATED = '2026-12-14';

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (
    path: string,
    priority: number,
    lastModified = SITE_UPDATED,
  ): MetadataRoute.Sitemap[number] => ({
    url: `${siteUrl}${path}`,
    lastModified,
    changeFrequency: 'monthly',
    priority,
  });

  return [
    entry('', 1),
    entry('/services', 0.9),
    ...services.map((s) => entry(`/services/${s.slug}`, 0.9)),
    entry('/about', 0.7),
    entry('/contact', 0.8),
    entry('/portfolio', 0.6),
    ...visibleProjects().map((p) => entry(`/portfolio/${p.slug}`, 0.7)),
    entry('/insights', 0.7),
    ...publishedArticles().map((a) => entry(`/insights/${a.slug}`, 0.6, a.date)),
    entry('/privacy', 0.2),
  ];
}
