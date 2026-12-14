# v4.1 — Search visibility

- Search-focused titles and descriptions for the homepage, services, each service page, About, Contact and Insights (worldwide wording; visible headings unchanged).
- Each service page shows a plain-language line (e.g. "Website Design & Web Development Services") above its heading.
- Structured data: Organization + WebSite on every page; Service + BreadcrumbList on service pages; Article + BreadcrumbList on articles. Facts only — no ratings, prices or addresses.
- Branded 1200×630 share images generated for each service and article.
- Sitemap now includes lastModified dates and clearer priorities.
- `SITE_NOINDEX=true` switch blocks indexing of staging/preview builds (robots.txt and meta robots).
- Page language set to `en`. Build script no longer forces webpack (`next build`).

# v4 — Restructure and readability pass

## Code structure
- Every source file reformatted from single-line/minified code into readable, commented TypeScript.
- Three stacked stylesheets (globals.css, redesign.css, reference.css) consolidated into one organised `app/globals.css` with design tokens; dead styles from v1/v2 removed.
- New `lib/site.ts` holds site URL, brand strings and navigation (header, footer, robots, sitemap and API share it).
- `lib/content.ts` now also holds home-page copy (capability cards, "Why Nestkey" points, process summary, FAQs), service images and short names, article images, and date/reading-time helpers.
- Shared components: PageIntro, SectionHeading, CTA, ContactRoutes, ServicesGrid, ProcessTimeline, FAQ, WorkGrid, ArticleCard.

## Design and UX
- Readable type scale: no text below 12px (previously 7–9px in places); body 15–17px; form inputs 16px (stops iOS zoom).
- Sticky header with blur and scroll shadow; full-screen mobile menu with animated icon and scroll lock.
- Hero: service tags added; height adapts to screen.
- Home: the unused five-stage `process` is now shown as a timeline on a navy band (fewer repeated images); new FAQ section; direct email/phone merged into the closing CTA.
- Service detail pages: image-led intro with breadcrumb, sticky deliverables card, process timeline and "other services".
- Articles: formatted dates, reading time, lead image, "keep reading" and Article structured data.
- Contact: icon contact routes, "What happens next" steps, focused success/error notice.
- About: "What you can expect" band and services grid. Portfolio: "What every case study will include". Privacy: card layout.
- Footer: services column and contact icons. Organisation JSON-LD added (owner-supplied facts only).

## Preserved
All routes, all existing copy, the contact API, validation, rate limiting, honeypot, security headers, publication gates for projects, brand colours, logo and images. The 16 tests still pass. No testimonials, statistics or client claims added; FAQ answers restate commitments already on the site.

# v3 — Reference-led visual layout

- New header follows the supplied navigation/brand arrangement, with original Nestkey logo and six links.
- Wide workspace-photo hero with real HTML text, navy gradient, two CTAs and original logo panel.
- Four service cards arranged beside a compact section introduction.
- Three image-led capability cards, clearly not represented as client projects.
- Image-led About, three-step process and two practical Insights cards.
- Direct contact strip and email, telephone and WhatsApp routes in Contact/footer.
- Owner email recipient filled in .env.example. No provider secret or sender invented.
- Responsive mobile layout, readable footer contact details and existing server-side form protection preserved.

## Undo
Keep the v2 source ZIP or previous Git commit to restore the compact layout. This is a source-package revision only: nothing deployed or changed in DNS. Never change root-domain/property-platform settings for this separate application.
