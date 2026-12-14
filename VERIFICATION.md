# v4 verification
- TypeScript check, production build (Node 22) and 16 contact tests passed.
- All routes (/, /about, /services, a service page, /portfolio, /insights, an article, /contact, /privacy, 404) rendered at 1440px and 390px: no horizontal overflow, no broken images, no runtime errors (only the intentional 404).
- Mobile menu opens full-screen, closes on Escape and on navigation.
- /contact?service=data-analytics preselects the service; a failed submission shows an error and keeps the form values.
- Not tested: real email delivery (needs CONTACT_FROM_EMAIL and RESEND_API_KEY), deployment, full accessibility audit.

# Reference-led v3 verification

- Production build and TypeScript validation passed on Node 22.
- 16 contact validation and rate-limit tests passed.
- Desktop 1440 px and mobile 390 px route, navigation, overflow and image-loading checks passed.
- Header/hero, full homepage and Contact renders visually reviewed; mobile footer/contact readability improved and affected renders rechecked.
- Supplied contact values checked: bronalezekiel@gmail.com / 0795721845; telephone URI +254795721845.
- Original geometric Nestkey logo retained in header, hero brand panel and footer. Navy/jade/ivory identity retained.
- Six local WebP images are available. They are conceptual, not real client deliverables or photographs of a claimed Nestkey office.
- Two newly authored practical guides have working article routes and sitemap entries.

## Browser checks
- / desktop OK, images loaded
- /services desktop OK, images loaded
- /services/digital-experiences desktop OK, images loaded
- /services/automation-integrations desktop OK, images loaded
- /services/data-analytics desktop OK, images loaded
- /services/custom-software desktop OK, images loaded
- /about desktop OK, images loaded
- /portfolio desktop OK, images loaded
- /insights desktop OK, images loaded
- /contact desktop OK, images loaded
- /privacy desktop OK, images loaded
- /insights/before-you-build-a-business-website desktop OK, images loaded
- /insights/finding-the-right-workflow-to-automate desktop OK, images loaded
- Owner email, phone and international telephone link correct
- Missing email credentials produce error; form data preserved
- Mocked success state and form reset OK (not an email delivery test)
- Draft/unknown URLs return 404
- Sitemap, robots and SVG assets served
- / mobile OK
- /services mobile OK
- /services/digital-experiences mobile OK
- /services/automation-integrations mobile OK
- /services/data-analytics mobile OK
- /services/custom-software mobile OK
- /about mobile OK
- /portfolio mobile OK
- /insights mobile OK
- /contact mobile OK
- /privacy mobile OK
- /insights/before-you-build-a-business-website mobile OK
- /insights/finding-the-right-workflow-to-automate mobile OK
- Mobile menu opens, Escape closes
- No browser runtime errors

## Unverified / pre-launch
No live deployment, DNS edits or property-platform changes. Real email delivery is not tested: verified CONTACT_FROM_EMAIL and RESEND_API_KEY are still needed. The success-state test used a mocked response, not a real email. Owner email is supplied in the environment example; use it as recipient, not an unverified sender. WhatsApp-account availability has not been checked. Portfolio entries remain unpublished pending verified contribution and permission. Legal identity, privacy retention period and provider-location decisions require owner confirmation. Targeted checks are not a complete accessibility or security audit.
