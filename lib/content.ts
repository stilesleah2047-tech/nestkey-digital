/**
 * All editable site copy lives here: services, process, FAQs, projects and articles.
 * Images refer to files in /public/images (name without the .webp extension).
 */

export { brand } from './site';

export type ImageName = 'workspace' | 'experiences' | 'data' | 'systems' | 'studio' | 'hero';
export type IconName = 'window' | 'connect' | 'chart' | 'layers';

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export type Service = {
  slug: string;
  number: string;
  name: string;
  /** Short label used on compact cards. */
  shortName: string;
  /** Search-engine title: plain words people actually search for. */
  seoTitle: string;
  /** Search-engine description, roughly 140–160 characters. */
  seoDescription: string;
  /** schema.org serviceType. */
  serviceType: string;
  short: string;
  problem: string;
  audience: string;
  deliverables: string[];
  example: string;
  icon: IconName;
  image: ImageName;
  imageAlt: string;
};

export const services: Service[] = [
  {
    slug: 'digital-experiences',
    number: '01',
    name: 'Digital experiences & web platforms',
    shortName: 'Web development',
    seoTitle: 'Website Design & Web Development Services',
    seoDescription:
      'Business websites, landing pages, customer portals and web applications — responsive, accessible and built around a clear enquiry journey for your customers.',
    serviceType: 'Website design and web development',
    short: 'Make your business easier to find, understand and work with.',
    problem:
      'An unclear website or disconnected online experience makes it harder for people to take the next step.',
    audience:
      'Businesses improving their online presence and organisations bringing a service online.',
    deliverables: [
      'Business websites and landing pages',
      'Customer portals and web applications',
      'Responsive interface design',
      'SEO and accessibility foundations',
    ],
    example:
      'A service business website with a clear enquiry journey and useful service information.',
    icon: 'window',
    image: 'experiences',
    imageAlt: 'Conceptual workspace with a blank laptop and jade architectural form',
  },
  {
    slug: 'automation-integrations',
    number: '02',
    name: 'Business automation & integrations',
    shortName: 'Business automation',
    seoTitle: 'Business Automation & System Integration Services',
    seoDescription:
      'Workflow automation, API and system integrations, notifications and data synchronisation that reduce repeated manual work for growing teams.',
    serviceType: 'Business process automation and system integration',
    short: 'Connect your tools. Reduce the work between them.',
    problem: 'Repeated data entry and disconnected tools can slow down everyday operations.',
    audience:
      'Teams with recurring manual tasks, hand-offs or information spread across systems.',
    deliverables: [
      'Workflow mapping and automation',
      'API and system integrations',
      'Notifications and data synchronisation',
      'AI-assisted workflows where appropriate',
    ],
    example:
      'An enquiry workflow that routes a validated submission to the right team and sends a notification.',
    icon: 'connect',
    image: 'systems',
    imageAlt: 'Conceptual navy modules linked by jade paths',
  },
  {
    slug: 'data-analytics',
    number: '03',
    name: 'Data, analytics & reporting',
    shortName: 'Data solutions',
    seoTitle: 'Data Analytics, Dashboards & Reporting Services',
    seoDescription:
      'Data cleaning, dashboards, reporting tools and recurring report automation that help organisations see the information that matters.',
    serviceType: 'Data analytics, dashboards and reporting',
    short: 'Turn scattered information into a clearer next step.',
    problem:
      'When information is inconsistent or difficult to access, useful decisions take longer.',
    audience:
      'Organisations that need better visibility into their operations and recurring reports.',
    deliverables: [
      'Data cleaning and preparation',
      'Dashboards and reporting tools',
      'Recurring report automation',
      'Decision-support interfaces',
    ],
    example:
      'A reporting dashboard that brings agreed operational metrics into one readable view.',
    icon: 'chart',
    image: 'data',
    imageAlt: 'Conceptual jade and navy glass columns representing data clarity',
  },
  {
    slug: 'custom-software',
    number: '04',
    name: 'Custom software & digital products',
    shortName: 'Custom software',
    seoTitle: 'Custom Software & App Development Services',
    seoDescription:
      'Product discovery, prototypes, MVPs and purpose-built internal systems for founders and businesses, with testing and handover documentation.',
    serviceType: 'Custom software and application development',
    short: 'Build the tool your business actually needs.',
    problem:
      'Off-the-shelf software does not always fit a specific workflow or product idea.',
    audience:
      'Founders validating a product and businesses needing purpose-built internal tools.',
    deliverables: [
      'Product discovery and prototyping',
      'MVPs and internal systems',
      'Application design and development',
      'Testing and handover documentation',
    ],
    example:
      'A prototype that lets a team validate a defined workflow before investing in a larger application.',
    icon: 'layers',
    image: 'studio',
    imageAlt: 'Conceptual planning still life with a blank notebook and jade architectural forms',
  },
];

/* ------------------------------------------------------------------ */
/* Capability illustrations (home page) — not client case studies      */
/* ------------------------------------------------------------------ */

export const possibilities = [
  {
    image: 'experiences' as ImageName,
    label: 'Digital experiences',
    title: 'Make the next step easier.',
    copy: 'Websites and platforms that help people find, understand and use your services.',
    href: '/services/digital-experiences',
    alt: 'Conceptual workspace with a blank laptop and jade architectural form',
  },
  {
    image: 'data' as ImageName,
    label: 'Data & insight',
    title: 'See the information that matters.',
    copy: 'Clearer reporting and dashboards built around useful business questions.',
    href: '/services/data-analytics',
    alt: 'Conceptual jade and navy glass columns representing data clarity',
  },
  {
    image: 'systems' as ImageName,
    label: 'Automation & connection',
    title: 'Connect the work between tools.',
    copy: 'Integrations and workflows that reduce repeated manual tasks.',
    href: '/services/automation-integrations',
    alt: 'Conceptual navy modules linked by jade paths',
  },
];

/* ------------------------------------------------------------------ */
/* Why Nestkey                                                         */
/* ------------------------------------------------------------------ */

export const whyPoints = [
  'Clear scope and communication',
  'Thoughtful design and maintainable engineering',
  'Solutions shaped around your organisation',
];

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */

/** Full five-stage delivery process (home and service pages). */
export const process: [title: string, copy: string][] = [
  ['Discover the problem', 'Understand your organisation, users and what needs to improve.'],
  ['Define the solution', 'Agree the priorities, scope, deliverables and a practical delivery plan.'],
  ['Design and build', 'Bring the experience and engineering together around real use cases.'],
  ['Test and refine', 'Check the important journeys, review the details and improve what matters.'],
  ['Support and improve', 'Agree a handover and the right level of ongoing support for your project.'],
];

/** Condensed three-stage summary (services overview). */
export const processSummary = [
  {
    n: '01',
    title: 'Discover & define',
    copy: 'Understand the problem and agree what success should look like.',
    image: 'studio' as ImageName,
  },
  {
    n: '02',
    title: 'Design & build',
    copy: 'Create the experience and connect the technology around real use.',
    image: 'experiences' as ImageName,
  },
  {
    n: '03',
    title: 'Test & improve',
    copy: 'Review the important journeys, refine the details and plan handover.',
    image: 'systems' as ImageName,
  },
];

/* ------------------------------------------------------------------ */
/* FAQs — every answer restates commitments already made on the site   */
/* ------------------------------------------------------------------ */

export const faqs = [
  {
    q: 'Do I need a technical brief to get started?',
    a: 'No. Share the problem or idea in plain language: who needs the solution, what isn’t working and what a useful outcome looks like. We start there.',
  },
  {
    q: 'How are pricing and timelines decided?',
    a: 'Scope, deliverables, technology, timing and pricing are agreed per project after discovery, so the estimate reflects the work you actually need.',
  },
  {
    q: 'Can I see examples of your work?',
    a: 'Selected case studies are being prepared. Each one is published only once the scope, our contribution, the evidence and the client’s permission are confirmed.',
  },
  {
    q: 'What happens after the project is delivered?',
    a: 'Handover is planned as part of the work. We agree the right level of ongoing support for your project before it ends.',
  },
  {
    q: 'Is this the Nestkey property platform?',
    a: 'No. Nestkey Digital is the technology and digital-solutions division of Nestkey. The property platform remains a separate application.',
  },
];

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  context: string;
  challenge: string;
  contribution: string;
  solution: string;
  technology: string[];
  evidence: string;
  status: string;
  image?: string;
  url?: string;
  published: boolean;
  permissionConfirmed: boolean;
};

// Publish only after ownership, contribution, URL, evidence and permission are confirmed.
export const projects: Project[] = [];

export const visibleProjects = () => projects.filter((p) => p.published && p.permissionConfirmed);

/* ------------------------------------------------------------------ */
/* Articles                                                            */
/* ------------------------------------------------------------------ */

export type Article = {
  slug: string;
  title: string;
  description: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  image: ImageName;
  paragraphs: string[];
  published: boolean;
};

export const articles: Article[] = [
  {
    slug: 'before-you-build-a-business-website',
    title: 'Before you build a business website',
    description: 'Five useful questions to make your next website more focused.',
    date: '2026-12-14',
    image: 'experiences',
    published: true,
    paragraphs: [
      'A useful website starts with a clear purpose. Before choosing colours or technology, decide what someone should understand and what they should do next.',
      'First, define your main visitor: a customer, a partner or someone comparing service providers. Second, identify the information they need to make a decision. Third, choose the primary action, such as making an enquiry or requesting a discussion.',
      'Fourth, gather accurate content: service details, approved project examples and contact information you actually monitor. Leave out testimonials, client logos or results you cannot substantiate.',
      'Finally, plan ownership. Decide who will update the content, where enquiries will go and how you will check that the enquiry journey works. A clear launch scope is more useful than a long list of features.',
    ],
  },
  {
    slug: 'finding-the-right-workflow-to-automate',
    title: 'Finding the right workflow to automate',
    description: 'Start with the repeated task—not the newest tool.',
    date: '2026-12-14',
    image: 'systems',
    published: true,
    paragraphs: [
      'Automation works best when the task is understood. Start with a repeated workflow that has clear inputs, a predictable sequence and a useful outcome.',
      'Map what happens today: who starts the task, which information is needed, where it moves and which decisions require human judgement. A process with unresolved exceptions may need simplification before automation.',
      'Choose a small, testable scope. For example, a validated enquiry can trigger a notification and route information to an agreed destination. Define what should happen when the integration fails, not only when it succeeds.',
      'Keep permissions, sensitive information and ongoing maintenance in view. Agree who owns the workflow and how changes to connected systems will be handled. Automate to make the work clearer, not to add another layer of complexity.',
    ],
  },
];

export const publishedArticles = () =>
  articles.filter((a) => a.published).sort((a, b) => b.date.localeCompare(a.date));

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

/** "2026-12-14" → "14 December 2026" (timezone-safe). */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** Approximate reading time at ~200 words per minute. */
export function readingTime(paragraphs: string[]) {
  const words = paragraphs.join(' ').split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}
