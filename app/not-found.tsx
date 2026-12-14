import Link from 'next/link';
import { PageIntro } from '../components/Sections';

export default function NotFound() {
  return (
    <>
      <PageIntro
        label="404 / Page not found"
        title="Let’s find a better direction."
        description="This page does not exist or is not published yet."
      >
        <div className="actions">
          <Link className="button" href="/">
            Back to home <span aria-hidden="true">→</span>
          </Link>
          <Link className="button secondary" href="/services">
            Browse services
          </Link>
          <Link className="button secondary" href="/contact">
            Start a conversation
          </Link>
        </div>
      </PageIntro>
    </>
  );
}
