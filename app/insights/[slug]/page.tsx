import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { formatDate, publishedArticles, readingTime } from '../../../lib/content';
import { ArticleCard, CTA } from '../../../components/Sections';
import { articleSchema, breadcrumbSchema, JsonLd } from '../../../lib/seo';

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => publishedArticles().find((a) => a.slug === slug);

export function generateStaticParams() {
  return publishedArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const a = find(slug);
  if (!a) return { title: 'Article' };
  return {
    title: a.title,
    description: a.description,
    alternates: { canonical: `/insights/${slug}` },
    openGraph: {
      type: 'article',
      title: a.title,
      description: a.description,
      url: `/insights/${slug}`,
      publishedTime: a.date,
    },
  };
}

export default async function Article({ params }: Props) {
  const { slug } = await params;
  const a = find(slug);
  if (!a) notFound();

  const more = publishedArticles().filter((x) => x.slug !== a.slug).slice(0, 2);
  return (
    <>
      <section className="page-intro article-intro">
        <div className="container narrow">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/insights">Insights</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Practical guide</span>
          </nav>
          <h1>{a.title}</h1>
          <p className="lead">{a.description}</p>
          <p className="article-meta">
            <time dateTime={a.date}>{formatDate(a.date)}</time>
            <span aria-hidden="true">·</span>
            {readingTime(a.paragraphs)}
          </p>
        </div>
      </section>

      <section className="section article-body">
        <article className="container narrow">
          <figure className="image-panel">
            <Image
              src={`/images/${a.image}.webp`}
              alt=""
              width={1376}
              height={768}
              priority
              sizes="(max-width:760px) 100vw, 760px"
            />
          </figure>
          <div className="prose">
            {a.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <Link className="back-link" href="/insights">
            ← All insights
          </Link>
        </article>
      </section>

      {more.length > 0 && (
        <section className="section tinted">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="pill">Keep reading</span>
                <h2>More practical guides.</h2>
              </div>
            </div>
            <div className="article-grid">
              {more.map((m) => (
                <ArticleCard key={m.slug} article={m} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTA />
      <JsonLd
        data={[
          articleSchema(a),
          breadcrumbSchema([
            ['Insights', '/insights'],
            [a.title, `/insights/${a.slug}`],
          ]),
        ]}
      />
    </>
  );
}
