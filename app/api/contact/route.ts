import { NextRequest, NextResponse } from 'next/server';
import { buildEmail, createLimiter, validateContact } from '../../../lib/contact.mjs';
import { sendEnquiry } from '../../../lib/email';
import { siteUrl } from '../../../lib/site';

export const runtime = 'nodejs';

const MAX_BYTES = 20000;
const limit = createLimiter();

const failure = (message: string, status: number) =>
  NextResponse.json({ ok: false, message }, { status });

export async function POST(request: NextRequest) {
  // Same-origin check.
  const origin = request.headers.get('origin');
  const expected = new URL(siteUrl).origin;
  if (!origin || origin !== expected) {
    return failure('This request could not be verified. Please reload and try again.', 403);
  }

  if (!request.headers.get('content-type')?.includes('application/json')) {
    return failure('Unsupported request format.', 415);
  }

  // Rate limit. Per-client only behind a trusted proxy; otherwise one shared bucket.
  const ip =
    process.env.TRUST_PROXY === 'true'
      ? request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
      : 'shared';
  if (!limit.allow(ip)) {
    return failure('Too many enquiries. Please wait a few minutes and try again.', 429);
  }

  if (Number(request.headers.get('content-length') || 0) > MAX_BYTES) {
    return failure('Your enquiry is too large.', 413);
  }

  // Read the body with a hard size cap, regardless of the declared length.
  let body;
  try {
    const reader = request.body?.getReader();
    if (!reader) return failure('Please check the enquiry details.', 400);
    let size = 0;
    const chunks: Uint8Array[] = [];
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BYTES) {
        await reader.cancel();
        return failure('Your enquiry is too large.', 413);
      }
      chunks.push(value);
    }
    body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    return failure('Please check the enquiry details.', 400);
  }

  const valid = validateContact(body);
  if (!valid.ok || !valid.data) {
    return failure(valid.error || 'Please check the enquiry details.', 400);
  }

  if (!process.env.RESEND_API_KEY || !process.env.CONTACT_TO_EMAIL || !process.env.CONTACT_FROM_EMAIL) {
    return failure('The enquiry service is not available yet. Please try again later.', 503);
  }

  try {
    const mail = buildEmail(valid.data);
    await sendEnquiry({ replyTo: valid.data.email, ...mail });
    return NextResponse.json({ ok: true, message: 'Thank you. Your enquiry has been submitted.' });
  } catch {
    return failure(
      'We could not submit your enquiry. Your details are still here; please try again later.',
      502,
    );
  }
}
