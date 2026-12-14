/**
 * Site-wide configuration: URL, brand strings and navigation.
 * Change navigation here and both the header and footer update.
 */

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://digital.nestkey.co.ke';

/**
 * Set SITE_NOINDEX=true on staging/preview builds so search engines ignore them.
 * Leave unset (or false) on the live site.
 */
export const noIndex = process.env.SITE_NOINDEX === 'true';

export const brand = {
  name: 'Nestkey Digital',
  promise: 'Technology that moves businesses forward.',
  tagline: 'Design. Build. Connect.',
  description:
    'Practical websites, digital products, automation and data solutions designed around real business problems.',
  /** Homepage <title>: what people search for, then the brand. */
  seoTitle: 'Nestkey Digital — Web Development, Business Automation & Custom Software',
  seoDescription:
    'Nestkey Digital designs websites, web applications, business automation, data dashboards and custom software for businesses and organisations worldwide.',
};

export type NavLink = { label: string; href: string };

export const mainNav: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
];

export const footerNav: NavLink[] = [
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'About', href: '/about' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
];

/** True when `href` should be marked as the current page for `path`. */
export function isCurrent(path: string, href: string) {
  return href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`);
}
