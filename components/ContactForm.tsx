'use client';

import Link from 'next/link';
import { FormEvent, useEffect, useRef, useState } from 'react';
import { services } from '../lib/content';

type Status = { kind: '' | 'success' | 'error'; message: string };

const FALLBACK_ERROR = 'Unable to submit your enquiry. Please try again.';

export default function ContactForm() {
  const [state, setState] = useState<Status>({ kind: '', message: '' });
  const [busy, setBusy] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const notice = useRef<HTMLDivElement>(null);

  // Pre-select a service when arriving from /contact?service=<slug>.
  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get('service');
    if (value && services.some((s) => s.slug === value)) {
      const select = form.current?.elements.namedItem('service') as HTMLSelectElement | null;
      if (select) select.value = value;
    }
  }, []);

  // Move focus to the result so keyboard and screen-reader users hear it.
  useEffect(() => {
    if (state.message) notice.current?.focus();
  }, [state]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setState({ kind: '', message: '' });

    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.message || FALLBACK_ERROR);
      setState({ kind: 'success', message: result.message });
      form.current?.reset();
    } catch (error) {
      setState({
        kind: 'error',
        message: error instanceof Error ? error.message : FALLBACK_ERROR,
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form ref={form} onSubmit={submit} className="contact-card" aria-busy={busy}>
      <div className="form-head">
        <span className="eyebrow">Project enquiry</span>
        <h2>Tell us what you need.</h2>
      </div>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" required minLength={2} maxLength={100} autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="email">Work email</label>
          <input id="email" name="email" type="email" required maxLength={254} autoComplete="email" />
        </div>
        <div className="field full">
          <label htmlFor="organisation">
            Organisation <span>(optional)</span>
          </label>
          <input id="organisation" name="organisation" maxLength={150} autoComplete="organization" />
        </div>
        <div className="field full">
          <label htmlFor="service">What can we help with?</label>
          <select id="service" name="service" defaultValue="not-sure">
            <option value="not-sure">I’m not sure yet</option>
            {services.map((s) => (
              <option value={s.slug} key={s.slug}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <div className="field full">
          <label htmlFor="message">Tell us about the problem or project</label>
          <textarea
            id="message"
            name="message"
            required
            minLength={20}
            maxLength={5000}
            placeholder="What would you like to improve, and who needs the solution?"
          />
        </div>
        <div className="field">
          <label htmlFor="budget">
            Budget <span>(optional)</span>
          </label>
          <input id="budget" name="budget" maxLength={120} placeholder="An estimate is fine" />
        </div>
        <div className="field">
          <label htmlFor="timing">
            Timing <span>(optional)</span>
          </label>
          <input id="timing" name="timing" maxLength={120} placeholder="When would you like to start?" />
        </div>
      </div>

      {/* Honeypot: hidden from people, filled in by bots. */}
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Leave this blank</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" maxLength={200} />
      </div>

      <p className="form-note">
        We’ll use these details to respond to your enquiry. Please don’t include passwords or
        confidential information. Read our <Link href="/privacy">privacy notice</Link>.
      </p>

      {state.message && (
        <div
          ref={notice}
          tabIndex={-1}
          className={`notice ${state.kind}`}
          role={state.kind === 'error' ? 'alert' : 'status'}
        >
          {state.message}
        </div>
      )}

      <button type="submit" className="button" disabled={busy}>
        {busy ? 'Submitting…' : 'Send enquiry'} <span aria-hidden="true">↗</span>
      </button>
    </form>
  );
}
