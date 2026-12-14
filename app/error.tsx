'use client';

import Link from 'next/link';

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="section">
      <div className="container blank-state">
        <span className="eyebrow">Something went wrong</span>
        <h1>Let’s try that again.</h1>
        <p>The page could not load. Please retry or return to the home page.</p>
        <div className="actions">
          <button className="button" onClick={reset}>
            Try again
          </button>
          <Link className="button secondary" href="/">
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
