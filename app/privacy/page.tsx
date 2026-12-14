import { contact } from '../../lib/contact-details';
import { PageIntro } from '../../components/Sections';

export const metadata = {
  title: 'Privacy notice',
  description: 'How Nestkey Digital handles project enquiry information.',
  alternates: { canonical: '/privacy' },
};

export default function Privacy() {
  return (
    <>
      <PageIntro
        label="Privacy"
        title="Your information. A clear purpose."
        description="How this website handles the details you share."
      />
      <section className="section">
        <div className="container privacy-grid">
          <div>
            <span className="step-number">01</span>
            <h2>What we collect</h2>
            <p>
              The enquiry form requests your name, email, service and project description.
              Organisation, budget and timing are optional. Please do not include passwords or
              sensitive information.
            </p>
          </div>
          <div>
            <span className="step-number">02</span>
            <h2>Why we use it</h2>
            <p>
              To respond to your enquiry and discuss the proposed work. This implementation does
              not send enquiry details to advertising analytics.
            </p>
          </div>
          <div>
            <span className="step-number">03</span>
            <h2>How it is processed</h2>
            <p>
              When configured, enquiries are sent through Resend to the owner’s inbox. No
              application database stores them. Email and hosting providers may process data
              outside Kenya; messages may remain in their systems and the inbox.
            </p>
          </div>
          <div>
            <span className="step-number">04</span>
            <h2>Your choices</h2>
            <p>
              Email <a href={`mailto:${contact.email}`}>{contact.email}</a> for access, correction
              or deletion requests. No advertising trackers or analytics tools are included in this
              website implementation.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
