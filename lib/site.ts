export const siteConfig = {
  name: 'Nick Huguenard',
  url: 'https://nickhuguenard.com',
  role: 'Independent Consultant',
  tagline: '.NET & SQL systems architecture and performance',
  email: 'huguenardnr@gmail.com',
  linkedin: 'https://www.linkedin.com/in/nickhuguenard',
  github: 'https://github.com/nhuguenard',
  calLink: process.env.NEXT_PUBLIC_CAL_LINK ?? 'nick-huguenard-qpvvat/intro-call',
} as const;

export const primaryCta = { label: 'Book an intro call', href: '/book' } as const;

export const navItems: { label: string; href: string }[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
];

export const availability: string =
  'I take on a small number of engagements alongside a full-time architect role — typically 10–15 hours a week, with calls during business hours.';

export type Offer = {
  id: 'diagnostic' | 'implementation' | 'fractional-architect';
  name: string;
  summary: string;
  priceLabel?: string;
  details: string[];
};

export const offers: Offer[] = [
  {
    id: 'diagnostic',
    name: 'Performance & Architecture Review',
    summary:
      'A fixed-scope review of your .NET and SQL system that tells you what to fix first.',
    priceLabel: 'From $3,000',
    details: [
      'About 2 weeks from kickoff to walkthrough',
      'Read access to your code (and production metrics, if available) plus a 60-minute kickoff',
      'A written report ranking findings by impact and effort',
      'A 60-minute walkthrough of the report',
      'Implementation is not included',
    ],
  },
  {
    id: 'implementation',
    name: 'Implementation',
    summary: 'Hands-on work to fix the issues the review surfaces, scoped per engagement.',
    details: [
      'Scoped to the findings you choose to act on',
      'Delivered as code changes your team can review and own',
    ],
  },
  {
    id: 'fractional-architect',
    name: 'Fractional Architect',
    summary: 'Ongoing architectural guidance for your team on a part-time retainer.',
    details: [
      'About 20 hours per month',
      'Design reviews, technical direction, and mentoring for your engineers',
    ],
  },
];

export const bannedPhrases: string[] = [
  'Principal Software Engineer',
  'Principal Software Developer',
  'principal-level',
  'Staff / Principal',
  'staff and principal',
  'Upwork',
  'freelanc',
  '$150',
  'View Resume',
];
