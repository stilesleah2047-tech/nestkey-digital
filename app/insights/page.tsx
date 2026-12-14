import Link from 'next/link';
import { publishedArticles } from '../../lib/content';
import { ArticleCard, CTA, PageIntro } from '../../components/Sections';

export const metadata = {
  title: 'Insights — Practical Guides on Websites, Automation & Data',
  description: 'Practical guides, explainers and notes on digital products and business technology.',
  alternates: { canonical: '/insights' },
};

export default function Insights() {
  const list = publishedArticles();
  return (
    <>
      <PageIntro
        label="Insights"
        title="Useful ideas. Less noise."
        description="Practical notes on digital products and better business systems."
      />
      <section className="section">
        <div className="container">
          {list.length ? (
            <div className="article-grid">
              {list.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          ) : (
            <div className="blank-state">
              <span className="eyebrow">More to come</span>
              <h2>A space for useful ideas.</h2>
              <p>No articles yet. Practical guides and project notes will appear here when ready.</p>
              <Link className="text-link" href="/contact">
                Have a question? Start a conversation <span aria-hidden="true">↗</span>
              </Link>
            </div>
          )}
        </div>
      </section>
      <CTA />
    </>
  );
}
