import { formatDate, publishedArticles } from '../../../lib/content';
import { brandedOgImage, ogSize } from '../../../lib/og-image';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'Nestkey Digital practical guide';

export function generateStaticParams() {
  return publishedArticles().map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = publishedArticles().find((x) => x.slug === slug);
  return brandedOgImage({
    label: a ? `Practical guide · ${formatDate(a.date)}` : 'Insights',
    title: a?.title ?? 'Nestkey Digital',
    subtitle: a?.description ?? '',
  });
}
