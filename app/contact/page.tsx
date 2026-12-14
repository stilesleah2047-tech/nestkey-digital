import ContactForm from '../../components/ContactForm';
import { ContactRoutes, PageIntro } from '../../components/Sections';

export const metadata = {
  title: 'Contact — Start a Website, Automation or Software Project',
  description:
    'Contact Nestkey Digital by email, phone, WhatsApp or the project enquiry form. Tell us what needs to work better and we’ll start there.',
  alternates: { canonical: '/contact' },
};

const nextSteps = [
  ['We read your enquiry', 'and reply to the email address you provide.'],
  ['We talk it through', 'to understand the problem, the users and what success looks like.'],
  ['We agree the details:', 'scope, deliverables, timing and pricing before any work begins.'],
];

export default function Contact() {
  return (
    <>
      <PageIntro
        label="Contact / Let’s talk"
        title="What would you like to make better?"
        description="Share the problem or idea. We’ll start there."
      />
      <section className="section">
        <div className="container contact-layout">
          <aside className="contact-aside">
            <span className="pill">Direct contact</span>
            <h2>Let’s find the right next step.</h2>
            <p>
              Tell us who needs the solution, what isn’t working and what a useful outcome looks
              like.
            </p>
            <ContactRoutes />

            <div className="next-steps">
              <span className="eyebrow">What happens next</span>
              <ol>
                {nextSteps.map(([title, copy]) => (
                  <li key={title}>
                    <strong>{title}</strong> {copy}
                  </li>
                ))}
              </ol>
            </div>
            <p className="small-note">
              Use email or phone directly if the enquiry form is unavailable.
            </p>
          </aside>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
