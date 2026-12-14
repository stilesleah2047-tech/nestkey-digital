/**
 * Email provider adapter (Resend). Replace this file to switch provider.
 * Sends plain text from the server only; secrets never reach the browser.
 */
export async function sendEnquiry({
  replyTo,
  subject,
  text,
}: {
  replyTo: string;
  subject: string;
  text: string;
}) {
  const { RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL || !CONTACT_TO_EMAIL) {
    throw new Error('email_not_configured');
  }

  const result = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: CONTACT_FROM_EMAIL,
      to: [CONTACT_TO_EMAIL],
      reply_to: replyTo,
      subject,
      text,
    }),
    signal: AbortSignal.timeout(12000),
    cache: 'no-store',
  });

  if (!result.ok) throw new Error('email_provider_failed');
  const response = await result.json();
  if (!response.id) throw new Error('email_provider_failed');
  return response.id as string;
}
