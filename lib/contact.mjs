// Contact-form validation, email body and a bounded in-memory rate limiter.
// Plain JavaScript so it can be unit-tested with `node --test` without a build.

export const limits = {
  name: 100,
  email: 254,
  organisation: 150,
  message: 5000,
  budget: 120,
  timing: 120,
  service: 80,
  website: 200, // honeypot
};

const serviceValues = [
  '',
  'digital-experiences',
  'automation-integrations',
  'data-analytics',
  'custom-software',
  'not-sure',
];

const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export function validateContact(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { ok: false, error: 'Please check the enquiry details.' };
  }

  /** @type {Record<string,string>} */
  const data = /** @type {Record<string,string>} */ ({});
  for (const [key, max] of Object.entries(limits)) {
    const value = input[key] ?? '';
    if (typeof value !== 'string' || value.length > max) {
      return { ok: false, error: 'Please check the field lengths and try again.' };
    }
    data[key] = value.replace(CONTROL_CHARS, '').trim();
  }

  if (data.website) return { ok: false, error: 'Unable to submit this enquiry.' };
  if (data.name.length < 2 || /[\r\n]/.test(data.name)) {
    return { ok: false, error: 'Please enter a valid name.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  if (data.message.length < 20) {
    return { ok: false, error: 'Please describe your project in at least 20 characters.' };
  }
  if (!serviceValues.includes(data.service)) {
    return { ok: false, error: 'Please select a valid service.' };
  }
  return { ok: true, data };
}

export function buildEmail(data) {
  return {
    subject: 'New Nestkey Digital project enquiry',
    text: [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Organisation: ${data.organisation || 'Not supplied'}`,
      `Service: ${data.service || 'Not specified'}`,
      `Budget: ${data.budget || 'Not supplied'}`,
      `Timing: ${data.timing || 'Not supplied'}`,
      '',
      'Project description:',
      data.message,
    ].join('\n'),
  };
}

export function createLimiter({ max = 5, windowMs = 600000, maxKeys = 10000 } = {}) {
  const buckets = new Map();
  return {
    allow(key, now = Date.now()) {
      for (const [k, b] of buckets) {
        if (now >= b.reset) buckets.delete(k);
      }
      const old = buckets.get(key);
      if (old) {
        if (old.count >= max) return false;
        old.count++;
        return true;
      }
      if (buckets.size >= maxKeys) return false;
      buckets.set(key, { count: 1, reset: now + windowMs });
      return true;
    },
  };
}
