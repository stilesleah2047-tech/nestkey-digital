import Image from 'next/image';
import Link from 'next/link';
import Logo from '../components/Logo';
import Icon from '../components/Icon';
import {
  ArticleCard,
  CTA,
  FAQ,
  ProcessTimeline,
  SectionHeading,
} from '../components/Sections';
import { possibilities, publishedArticles, services, whyPoints } from '../lib/content';
import { brand } from '../lib/site';

export const metadata = {
  alternates: { canonical: '/' },
  openGraph: { url: '/' },
};

export default function Home() {
  const latest = publishedArticles().slice(0, 2);

  return (
    <>
      {/* Hero ----------------------------------------------------------- */}
      <section className="hero">
        <Image
          className="hero-scene"
          src="/images/workspace.webp"
          alt="Conceptual workspace photograph with a laptop, plant and ivory mug"
          fill
          priority
          sizes="100vw"
        />
        <div className="hero-shade" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">Nestkey Digital</span>
            <h1>
              Technology that moves your business <em>forward.</em>
            </h1>
            <p>
              We design websites, connected systems and practical software around the problems
              your business needs to solve.
            </p>
            <div className="actions">
              <Link className="button" href="/services">
                Explore our services <span aria-hidden="true">↗</span>
              </Link>
              <Link className="button hero-outline" href="/portfolio">
                View our work <span aria-hidden="true">→</span>
              </Link>
            </div>
            <ul className="hero-tags" aria-label="What we do">
              {services.map((s) => (
                <li key={s.slug}>{s.shortName}</li>
              ))}
            </ul>
          </div>
          <div className="hero-brand-panel">
            <Logo inverse />
            <span>{brand.tagline}</span>
          </div>
        </div>
      </section>

      {/* Services ------------------------------------------------------- */}
      <section className="section home-services">
        <div className="container service-layout">
          <div className="section-lead">
            <span className="pill">Our services</span>
            <h2>What we do.</h2>
            <p>Practical technology, shaped around your next step.</p>
            <Link className="text-link" href="/services">
              Explore all services <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="home-service-cards">
            {services.map((s) => (
              <Link className="home-service-card" href={`/services/${s.slug}`} key={s.slug}>
                <span className="service-symbol">
                  <Icon name={s.icon} />
                </span>
                <span className="index">{s.number}</span>
                <h3>{s.shortName}</h3>
                <p>{s.short}</p>
                <span aria-hidden="true" className="service-arrow">
                  ↗
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* What's possible ----------------------------------------------- */}
      <section className="section tinted">
        <div className="container">
          <SectionHeading
            pill="What’s possible"
            title={
              <>
                Useful ideas. <span className="nowrap">Thoughtfully built.</span>
              </>
            }
            aside={
              <p>
                Explore the kind of problems we help solve. These are capability illustrations,
                not client case studies.
              </p>
            }
          />
          <div className="possibility-grid">
            {possibilities.map((p) => (
              <Link href={p.href} className="possibility-card" key={p.image}>
                <div className="media">
                  <Image
                    src={`/images/${p.image}.webp`}
                    alt={p.alt}
                    width={1376}
                    height={768}
                    sizes="(max-width:760px) 100vw, 33vw"
                  />
                </div>
                <div className="body">
                  <span className="eyebrow">{p.label}</span>
                  <h3>{p.title}</h3>
                  <p>{p.copy}</p>
                  <span className="text-link">
                    Explore solution <span aria-hidden="true">↗</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="project-status">
            <div>
              <strong>Selected work, with context.</strong>
              <span>Verified project stories are being prepared.</span>
            </div>
            <Link href="/portfolio" className="text-link">
              Visit the portfolio <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Nestkey ---------------------------------------------------- */}
      <section className="section">
        <div className="container editorial">
          <figure className="image-panel">
            <Image
              src="/images/studio.webp"
              alt="Conceptual planning still life with a blank notebook and jade architectural forms"
              width={1376}
              height={768}
              sizes="(max-width:760px) 100vw, 50vw"
            />
          </figure>
          <div>
            <span className="pill">Why Nestkey</span>
            <h2>A practical partner. A clearer way forward.</h2>
            <p>
              We start with your users, workflows and priorities. Then we bring design and
              engineering together to build something useful.
            </p>
            <ul className="check-list">
              {whyPoints.map((w) => (
                <li key={w}>
                  <Icon name="check" />
                  {w}
                </li>
              ))}
            </ul>
            <Link className="text-link" href="/about">
              Meet Nestkey Digital <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* How we work ---------------------------------------------------- */}
      <section className="section dark-section">
        <div className="container">
          <SectionHeading
            pill="How we work"
            title="From question to solution."
            aside={
              <p>
                Scope and delivery are agreed per project. The process stays clear from start to
                handover.
              </p>
            }
          />
          <ProcessTimeline />
        </div>
      </section>

      {/* Insights ------------------------------------------------------- */}
      {latest.length > 0 && (
        <section className="section tinted">
          <div className="container">
            <SectionHeading
              pill="Insights"
              title="A little clarity goes a long way."
              aside={
                <Link className="text-link" href="/insights">
                  All insights <span aria-hidden="true">↗</span>
                </Link>
              }
            />
            <div className="article-grid">
              {latest.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ ------------------------------------------------------------ */}
      <section className="section">
        <div className="container faq-layout">
          <div>
            <span className="pill">Questions</span>
            <h2>Good to know before we start.</h2>
            <p>Anything else? Ask us directly — there’s no obligation.</p>
            <Link className="text-link" href="/contact">
              Ask a question <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <FAQ />
        </div>
      </section>

      <CTA />
    </>
  );
}
