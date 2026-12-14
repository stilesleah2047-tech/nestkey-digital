import Image from 'next/image';
import Link from 'next/link';
import Icon from '../../components/Icon';
import { CTA, PageIntro, SectionHeading, ServicesGrid } from '../../components/Sections';
import { whyPoints } from '../../lib/content';

export const metadata = {
  title: 'About — A Practical Technology Partner',
  description:
    'Nestkey Digital is the technology and digital-solutions division of Nestkey, building websites, connected systems and software around real business needs.',
  alternates: { canonical: '/about' },
};

const principles = [
  ['01', 'Understand', 'Define the problem and agree the scope.'],
  ['02', 'Build', 'Bring design and engineering together.'],
  ['03', 'Improve', 'Test, refine and plan the handover.'],
];

export default function About() {
  return (
    <>
      <PageIntro
        label="About / The Nestkey way"
        title="Thoughtful by design. Practical by nature."
        description="Nestkey Digital is the technology and digital-solutions division of Nestkey. We build around real business needs."
      />

      <section className="section">
        <div className="container editorial">
          <figure className="image-panel">
            <Image
              src="/images/studio.webp"
              alt="Conceptual still life of a blank notebook and jade architectural forms, representing planning and craftsmanship"
              width={1400}
              height={788}
              sizes="(max-width:760px) 100vw, 50vw"
            />
            <figcaption>Plan carefully. Build purposefully.</figcaption>
          </figure>
          <div>
            <span className="pill">Our approach</span>
            <h2>Useful technology. No unnecessary complexity.</h2>
            <p>We start with your users, workflows and priorities—not a preselected tool.</p>
            <div className="mini-principles">
              {principles.map(([n, title, copy]) => (
                <div key={n}>
                  <strong>
                    {n} / {title}
                  </strong>
                  <span>{copy}</span>
                </div>
              ))}
            </div>
            <p className="small-note">
              One parent brand, distinct purposes: the Nestkey property platform remains a separate
              application.
            </p>
          </div>
        </div>
      </section>

      <section className="section tinted">
        <div className="container values-band">
          <div>
            <span className="pill">What you can expect</span>
            <h2>A practical partner.</h2>
          </div>
          <ul className="value-cards">
            {whyPoints.map((w) => (
              <li key={w}>
                <span className="icon">
                  <Icon name="check" />
                </span>
                {w}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            pill="Services"
            title="Where we can help."
            aside={
              <Link className="text-link" href="/services">
                All services <span aria-hidden="true">↗</span>
              </Link>
            }
          />
          <ServicesGrid />
        </div>
      </section>

      <CTA />
    </>
  );
}
