import Image from 'next/image';
import { CTA, FAQ, PageIntro, SectionHeading, ServicesGrid } from '../../components/Sections';
import { processSummary } from '../../lib/content';

export const metadata = {
  title: 'Web Development, Automation, Data & Software Services',
  description:
    'Website design, business automation, data dashboards and custom software for businesses anywhere. Scope, timing and pricing are agreed after discovery.',
  alternates: { canonical: '/services' },
};

export default function Services() {
  return (
    <>
      <PageIntro
        label="Services / Built around you"
        title="The right solution. Not more complexity."
        description="Choose a starting point—or simply tell us what needs to work better."
      />

      <section className="section">
        <div className="container">
          <ServicesGrid />
          <div className="service-banner">
            <Image
              src="/images/systems.webp"
              alt="Conceptual connected navy and jade modules"
              width={600}
              height={338}
              sizes="(max-width:760px) 100vw, 30vw"
            />
            <div>
              <span className="eyebrow">Problem first. Technology second.</span>
              <h3>You don’t need a technical brief to start.</h3>
              <p>Scope, deliverables, timing and pricing are agreed after discovery.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section tinted">
        <div className="container">
          <SectionHeading
            pill="How a project runs"
            title="From question to solution."
            aside={
              <p>
                Scope and delivery are agreed per project. The process stays clear from start to
                handover.
              </p>
            }
          />
          <div className="visual-process">
            {processSummary.map((p) => (
              <div className="visual-step" key={p.n}>
                <Image
                  src={`/images/${p.image}.webp`}
                  alt=""
                  width={1376}
                  height={768}
                  sizes="(max-width:760px) 30vw, 12vw"
                />
                <div>
                  <span>{p.n}</span>
                  <h3>{p.title}</h3>
                  <p>{p.copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container faq-layout">
          <div>
            <span className="pill">Questions</span>
            <h2>Common questions.</h2>
          </div>
          <FAQ limit={4} />
        </div>
      </section>

      <CTA />
    </>
  );
}
