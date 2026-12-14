import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '../../../components/Icon';
import {
  CTA,
  ProcessTimeline,
  SectionHeading,
  ServicesGrid,
} from '../../../components/Sections';
import { services } from '../../../lib/content';
import { breadcrumbSchema, JsonLd, serviceSchema } from '../../../lib/seo';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const s = services.find((s) => s.slug === slug);
  if (!s) return { title: 'Service' };
  return {
    title: s.seoTitle,
    description: s.seoDescription,
    alternates: { canonical: `/services/${slug}` },
    openGraph: { title: s.seoTitle, description: s.seoDescription, url: `/services/${slug}` },
  };
}

export default async function Service({ params }: Props) {
  const { slug } = await params;
  const s = services.find((s) => s.slug === slug);
  if (!s) notFound();

  return (
    <>
      <section className="page-intro detail-intro">
        <div className="container detail-intro-grid">
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/services">Services</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Service {s.number}</span>
            </nav>
            <span className="detail-icon">
              <Icon name={s.icon} />
            </span>
            <span className="eyebrow">{s.seoTitle}</span>
            <h1>{s.name}</h1>
            <p className="lead">{s.short}</p>
            <div className="actions">
              <Link className="button" href={`/contact?service=${s.slug}`}>
                Discuss this service <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
          <figure className="image-panel">
            <Image
              src={`/images/${s.image}.webp`}
              alt={s.imageAlt}
              width={1376}
              height={768}
              priority
              sizes="(max-width:760px) 100vw, 45vw"
            />
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="container two-column">
          <div className="prose">
            <h2>The problem we help address</h2>
            <p>{s.problem}</p>
            <h2>Who it’s for</h2>
            <p>{s.audience}</p>
            <div className="example-box">
              <span className="eyebrow">Illustrative use case</span>
              <p>{s.example}</p>
            </div>
          </div>
          <aside className="deliverables-card">
            <h2>Typical deliverables</h2>
            <ul className="deliverables">
              {s.deliverables.map((d) => (
                <li key={d}>
                  <Icon name="check" />
                  {d}
                </li>
              ))}
            </ul>
            <p className="small-note">
              Deliverables, technology, pricing and timelines are agreed after discovery. The
              example describes a possible use case, not a claimed client result.
            </p>
            <Link className="button" href={`/contact?service=${s.slug}`}>
              Discuss this service <span aria-hidden="true">↗</span>
            </Link>
          </aside>
        </div>
      </section>

      <section className="section dark-section">
        <div className="container">
          <SectionHeading
            pill="How we work"
            title="From question to solution."
            aside={<p>Scope and delivery are agreed per project.</p>}
          />
          <ProcessTimeline />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            pill="Other services"
            title="Explore other services."
            aside={
              <Link className="back-link" href="/services">
                ← All services
              </Link>
            }
          />
          <ServicesGrid exclude={s.slug} />
        </div>
      </section>

      <CTA />
      <JsonLd
        data={[
          serviceSchema(s),
          breadcrumbSchema([
            ['Services', '/services'],
            [s.name, `/services/${s.slug}`],
          ]),
        ]}
      />
    </>
  );
}
