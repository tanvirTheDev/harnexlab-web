/** Fixed copy and navigation (PRD + navigation spec). Bracketed items are placeholders. */
export const site = {
  name: 'Harnexlab',
  wordmark: 'harnexlab', // R-m17: lowercase in the logo only
  tagline: 'Complex in. Simple out.',
  ctaLabel: 'Book a Harness Sprint', // never shortened
  ctaHref: '/contact#book',
  email: 'hello@harnexlab.com',
  description: '[One-line company description. Must match Organization schema and llms.txt verbatim.]',
  address: ['[Office address line 1]', '[City, Country]'],
  whatsapp: '[whatsapp-url]',
  socials: [
    { label: 'LinkedIn', short: 'in', href: '[linkedin-url]' },
    { label: 'X', short: 'X', href: '[x-url]' },
    { label: 'GitHub', short: 'gh', href: '[github-url]' },
  ],
  deckHref: undefined as string | undefined, // slot off until a deck exists
  calUrl: undefined as string | undefined, // Cal.com booking page URL; the /contact calendar appears once set
  founder: { name: '[Founder name]', role: '[Founder role]' },
  facts: { people: 25, yearsEach: 15, combinedYears: '375+', skills: '35+' }, // PRD numbers only
} as const;

export const primaryNav = [
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/services' },
  { label: 'Industries', href: '/industries' },
  { label: 'Lab', href: '/lab' },
  { label: 'Insights', href: '/insights' },
] as const;

export const companyLinks = [
  { label: 'Lab', href: '/lab' },
  { label: 'Harness Sprint', href: '/sprint' },
  { label: 'Insights', href: '/insights' },
  { label: 'Security', href: '/security' },
  { label: 'Contact', href: '/contact' },
] as const;
