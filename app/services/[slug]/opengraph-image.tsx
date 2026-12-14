import { services } from '../../../lib/content';
import { brandedOgImage, ogSize } from '../../../lib/og-image';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'Nestkey Digital service';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return brandedOgImage({
    label: s ? `Service ${s.number}` : 'Services',
    title: s?.name ?? 'Nestkey Digital',
    subtitle: s?.short ?? '',
  });
}
