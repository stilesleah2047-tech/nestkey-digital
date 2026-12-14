import Link from 'next/link';
import { notFound } from 'next/navigation';
import { visibleProjects } from '../../../lib/content';
import { CTA, PageIntro } from '../../../components/Sections';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return visibleProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = visibleProjects().find((p) => p.slug === slug);
  return {
    title: p?.name || 'Project',
    description: p?.summary,
    alternates: { canonical: `/portfolio/${slug}` },
  };
}

export default async function Project({ params }: Props) {
  const { slug } = await params;
  const p = visibleProjects().find((p) => p.slug === slug);
  if (!p) notFound();

  const sections: [string, string][] = [
    ['Context', p.context],
    ['Challenge', p.challenge],
    ['Our contribution', p.contribution],
    ['Solution', p.solution],
    ['Evidence', p.evidence],
  ];

  return (
    <>
      <PageIntro label={p.category} title={p.name} description={p.summary} />
      <section className="section">
        <div className="container prose">
          <Link href="/portfolio" className="back-link">
            ← All work
          </Link>
          {p.image && <img className="case-image" src={p.image} alt={`${p.name} interface`} />}
          {sections.map(([title, body]) => (
            <div key={title}>
              <h2>{title}</h2>
              <p>{body}</p>
            </div>
          ))}
          <h2>Technology</h2>
          <ul>
            {p.technology.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <h2>Status</h2>
          <p>{p.status}</p>
          {p.url && (
            <a className="text-link" href={p.url} target="_blank" rel="noopener noreferrer">
              Visit project <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </section>
      <CTA />
    </>
  );
}
