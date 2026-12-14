# Nestkey Digital
A separate Next.js / TypeScript / Tailwind website for digital.nestkey.co.ke. Updated three-colour identity: midnight navy #122538, jade teal #168C80 and warm ivory #F5F1E8. A darker jade #0C776C is used for accessible text and buttons. No changes are made to the property platform.

## Local setup (Windows PowerShell)
Install Node.js 22 LTS or newer. Extract the archive: it contains one `nestkey-digital` folder.
```powershell
cd nestkey-digital
npm ci
Copy-Item .env.example .env.local
npm run dev
```
For local form testing set `NEXT_PUBLIC_SITE_URL=http://localhost:3000` in `.env.local`. Open http://localhost:3000. Restart after environment changes.
```powershell
npm test
npm run typecheck
npm run build
npm start
```

## Included
Home, About, Services, four service detail pages, Portfolio, evidence-gated case-study templates, Insights and article templates, Contact, Privacy, 404, loading/error states, navigation, responsive CSS, reduced-motion support, favicon, brand SVG assets, social image, sitemap and robots. Shared content is in `lib/content.ts`; navigation and brand strings are in `lib/site.ts`; all styles are in `app/globals.css`.

## Email setup — required before accepting enquiries
1. Create a Resend account and verify a sending domain you control. Use the DNS records provided by Resend; do not invent records. Check your account's regional availability, quotas and current pricing.
2. Set CONTACT_FROM_EMAIL to a sender on that verified domain. Set CONTACT_TO_EMAIL to the inbox you actually monitor. Set RESEND_API_KEY in server environment settings. Never put a secret in NEXT_PUBLIC variables or Git.
3. Optional: set NEXT_PUBLIC_CONTACT_EMAIL only after verifying that mailbox. It is public.
4. Submit a real test enquiry from the deployed Contact page. Confirm the notification arrives in the owner inbox and Reply-To points to the visitor. Provider acceptance does not guarantee inbox delivery. A delivery failure shows an error, not success; form values are preserved.
5. Test missing credentials, invalid form inputs, spam protection and provider failure in staging. A timeout may leave provider acceptance uncertain; check the inbox before retrying to avoid duplicates.

The application sends plain-text email via the server only. There is no enquiry database. `lib/email.ts` is the provider adapter: replace it if switching provider. Basic honeypot, body-size limits, validation and a bounded in-memory limiter are included. The limiter is per process and is not a distributed anti-abuse service. For production replicas/serverless deployment, add shared rate limiting or edge protection. TRUST_PROXY defaults false and therefore all clients share a process-wide limit; enable only if your hosting proxy overwrites x-forwarded-for with trusted client addresses. Review your provider documentation first.

## Render deployment (nothing deployed by this delivery)
Use a NEW Web Service, separate from the property site. Connect a repository whose root is this `nestkey-digital` folder. Select Node, set Node 20+ via NODE_VERSION (for example 22), build command `npm ci && npm run build`, start command `npm start`, and add the environment values above. If your repository contains a nested nestkey-digital folder, set Root Directory to nestkey-digital. Configure NEXT_PUBLIC_SITE_URL before the build.
Add digital.nestkey.co.ke as a custom domain on the new service. At your actual DNS provider add the record Render specifies for the `digital` host only; do not change root-domain records or property-platform settings. Verify domain and HTTPS in Render. Do not go live until the owner approves. Set staging indexing restrictions separately if using a public staging domain.

## Content handover
Edit services, process, FAQs, home-page cards, projects and articles in `lib/content.ts`. Each article and service names an image from public/images. Portfolio entries render only when both published and permissionConfirmed are true. A direct draft case-study URL returns 404. Draft candidates in `content/project-drafts.json` are internal and never displayed. Put permission-cleared screenshots in public/projects; use descriptive alt text and compress images. Never substitute imaginary screenshots or outcomes. Complete all template fields before publication. Article paragraphs are text, not HTML. Keep dates accurate. No fabricated testimonials or statistics are included.

## Branding
The site uses an original SVG N logo and three custom generated editorial images embedded locally as optimised WebP assets. Imagery is conceptual, not a claim of real client work or office/team photography. The image-led homepage and tighter shared layouts reduce scrolling. It is not an exact vector tracing of the generated PNG concepts. Logo assets: public/brand/logo-light.svg, logo-dark.svg, logo-mono.svg, mark.svg. SVG wordmarks use live text; convert lettering to outlines in a vector editor for final production typography. A 1200×630 PNG social card is included and configured for sharing. No external font download is required; Inter/Manrope use system fallback when unavailable.

## Launch checklist
- Confirm logo approval, business identity, privacy contact, retention rules and email/hosting locations; finalise Privacy before production enquiries.
- Confirm project permissions, exact URLs, contributions, technologies and screenshots; only then publish entries.
- Complete a full Node 20+ build, mobile and desktop browser checks, keyboard navigation, menu Escape, form errors and success.
- Confirm real email delivery and Reply-To in the recipient inbox.
- Check canonical URLs, sitemap.xml, robots.txt, custom 404 and social preview.
- Check trusted proxy policy and strengthen shared spam/rate-limit controls as needed.
- Obtain owner approval before deployment or DNS changes. No analytics or marketing trackers are included.

## Rollback
This is a new separate application. Keep the last known good Git commit and use Render's previous deploy rollback if required. Remove only the new digital-subdomain DNS record if cancelling this site's launch. Never remove or alter root-domain/property-platform records. Environment settings are independent of Git and must be recorded securely by the owner.

## Compact redesign
Home is reduced to hero, service cards, one image-led approach section and a compact CTA. About, Contact, Services, Portfolio, Insights and Privacy are tightened. Detail pages retain useful scope/deliverables and evidence. Do not restore fake project imagery to fill the portfolio empty state. Review privacy owner/contact/retention details before launch.

## Reference-led layout revision (v3)
The supplied image is used as layout inspiration: brand header, wide photographic hero, four service cards and three image cards. Original Nestkey geometric logo retained; navy/jade/ivory colours preserved. Extra image-led About, process and Insights sections added while keeping copy concise. Generated imagery is conceptual, not real client evidence. The three capability cards are intentionally not labelled completed projects.

Owner-supplied contact: bronalezekiel@gmail.com / 0795721845. `lib/contact-details.ts` controls displayed contact links. The international telephone URI is +254795721845. WhatsApp link opens this number; account availability has not been checked. CONTACT_TO_EMAIL is populated in `.env.example`, but sender identity and RESEND_API_KEY are still required before the form can send. Never use Gmail as the From identity without provider verification; a verified sending domain is recommended. The owner email is a recipient, not a hardcoded provider credential.
Two short practical guides were authored for this revision and published under Insights. Review or edit them in lib/content.ts. Privacy identifies the contact address; retention and responsible legal identity still require owner confirmation. No deployment or DNS edits were performed.

## v4 restructure
See CHANGELOG.md. Project layout:
```
app/            routes (one folder per page) + globals.css (single stylesheet)
components/     Header, Footer, Logo, Icon, ContactForm, Sections (shared blocks)
lib/site.ts     site URL, brand strings, navigation
lib/content.ts  all editable copy
lib/contact.mjs form validation + limiter (unit-tested)
lib/email.ts    Resend adapter
```

## Search engines (SEO)
Built in: per-page titles and descriptions written around what people search for (edit `seoTitle`/`seoDescription` per service in `lib/content.ts`, homepage in `lib/site.ts`); canonical URLs; `sitemap.xml` with lastModified dates; `robots.txt`; Organization, WebSite, Service, Article and BreadcrumbList structured data (`lib/seo.tsx`); branded share images for each service and article (`lib/og-image.tsx`). The site targets clients worldwide; no country is assumed in titles or structured data.

Before the live build set `NEXT_PUBLIC_SITE_URL=https://digital.nestkey.co.ke`, otherwise canonical and sitemap URLs will be wrong. On any staging/preview deployment set `SITE_NOINDEX=true` so it is never indexed; leave it false on the live site. When content changes meaningfully, update `SITE_UPDATED` in `app/sitemap.ts`.

After launch:
1. Google Search Console: add the property, verify via the DNS TXT record (add only that record; do not alter root-domain/property-platform records), submit `/sitemap.xml`, then use URL Inspection → Request indexing for the homepage and service pages.
2. Bing Webmaster Tools: import from Search Console.
3. Link to digital.nestkey.co.ke from the main nestkey.co.ke site.
4. Keep publishing verified case studies and practical Insights articles; these drive ranking more than any setting.
5. Check structured data with Google's Rich Results Test after deployment.
