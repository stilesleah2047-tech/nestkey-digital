import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import Icon from './Icon';
import { contact } from '../lib/contact-details';
import {
  faqs,
  formatDate,
  process,
  readingTime,
  services,
  visibleProjects,
  type Article,
} from '../lib/content';

/* ------------------------------------------------------------------ */
/* Page structure                                                      */
/* ------------------------------------------------------------------ */

export function PageIntro({
  label,
  title,
  description,
  children,
}: {
  label: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-intro">
      <div className="container">
        <span className="eyebrow">{label}</span>
        <h1>{title}</h1>
        <p className="lead">{description}</p>
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({
  pill,
  title,
  aside,
}: {
  pill: string;
  title: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <span className="pill">{pill}</span>
        <h2>{title}</h2>
      </div>
      {aside && <div className="section-heading-aside">{aside}</div>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Calls to action                                                     */
/* ------------------------------------------------------------------ */

export function CTA() {
  return (
    <section className="cta-section">
      <div className="container cta-inner">
        <div>
          <span className="eyebrow">Let’s make it useful</span>
          <h2>What would you like to improve?</h2>
          <p>Share the problem or idea. We’ll start there.</p>
        </div>
        <div className="cta-actions">
          <Link className="button light" href="/contact">
            Start a conversation <span aria-hidden="true">↗</span>
          </Link>
          <div className="cta-direct">
            <a href={`mailto:${contact.email}`}>
              <Icon name="mail" /> {contact.email}
            </a>
            <a href={`tel:${contact.international}`}>
              <Icon name="phone" /> {contact.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactRoutes() {
  return (
    <div className="contact-routes">
      <a href={`mailto:${contact.email}`}>
        <span className="route-icon">
          <Icon name="mail" />
        </span>
        <span>
          <small>Email</small>
          <strong>{contact.email}</strong>
        </span>
      </a>
      <a href={`tel:${contact.international}`}>
        <span className="route-icon">
          <Icon name="phone" />
        </span>
        <span>
          <small>Phone</small>
          <strong>{contact.phone}</strong>
        </span>
      </a>
      <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
        <span className="route-icon">
          <Icon name="message" />
        </span>
        <span>
          <small>Prefer a message?</small>
          <strong>
            Chat on WhatsApp <span aria-hidden="true">↗</span>
          </strong>
        </span>
      </a>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export function ServicesGrid({ exclude }: { exclude?: string }) {
  const list = services.filter((s) => s.slug !== exclude);
  return (
    <div className={`service-grid count-${list.length}`}>
      {list.map((s) => (
        <Link className="service-card" href={`/services/${s.slug}`} key={s.slug}>
          <div className="card-top">
            <span className="icon">
              <Icon name={s.icon} />
            </span>
            <span className="index">{s.number}</span>
          </div>
          <h3>{s.name}</h3>
          <p>{s.short}</p>
          <span className="text-link">
            Explore <span aria-hidden="true">↗</span>
          </span>
        </Link>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */

export function ProcessTimeline() {
  return (
    <ol className="process-timeline">
      {process.map(([title, copy], i) => (
        <li key={title}>
          <span className="step-number">{String(i + 1).padStart(2, '0')}</span>
          <h3>{title}</h3>
          <p>{copy}</p>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ — native <details> so it works without JavaScript               */
/* ------------------------------------------------------------------ */

export function FAQ({ limit }: { limit?: number }) {
  return (
    <div className="faq-list">
      {faqs.slice(0, limit).map((f) => (
        <details key={f.q}>
          <summary>
            {f.q}
            <span className="faq-toggle" aria-hidden="true" />
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Portfolio                                                           */
/* ------------------------------------------------------------------ */

export function WorkGrid() {
  const live = visibleProjects();
  if (!live.length) {
    return (
      <div className="work-empty">
        <span className="empty-symbol" aria-hidden="true">
          N
        </span>
        <div>
          <span className="eyebrow">Project stories / coming soon</span>
          <h3>Real work. Clear context.</h3>
          <p>
            Selected case studies are being prepared with verified scope, contribution and
            evidence.
          </p>
          <Link className="text-link" href="/contact">
            Tell us what you’re building <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    );
  }
  return (
    <div className="work-grid">
      {live.map((p) => (
        <Link href={`/portfolio/${p.slug}`} className="work-card" key={p.slug}>
          {p.image && <img src={p.image} alt={`${p.name} project interface`} loading="lazy" />}
          <span className="eyebrow">{p.category}</span>
          <h3>{p.name}</h3>
          <p>{p.summary}</p>
          <span className="text-link">
            View case study <span aria-hidden="true">↗</span>
          </span>
        </Link>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Insights                                                            */
/* ------------------------------------------------------------------ */

export function ArticleCard({ article, label = 'Practical guide' }: { article: Article; label?: string }) {
  return (
    <Link className="article-card" href={`/insights/${article.slug}`}>
      <Image
        src={`/images/${article.image}.webp`}
        alt=""
        width={1376}
        height={768}
        sizes="(max-width:760px) 100vw, 25vw"
      />
      <div>
        <span className="eyebrow">{label}</span>
        <h3>{article.title}</h3>
        <p>{article.description}</p>
        <span className="article-meta">
          <time dateTime={article.date}>{formatDate(article.date)}</time>
          <span aria-hidden="true">·</span>
          {readingTime(article.paragraphs)}
        </span>
      </div>
    </Link>
  );
}
