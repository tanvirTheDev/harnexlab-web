/**
 * Services (typed content, no CMS). One service per visible project category, same slug, so related projects are
 * automatic. The wording is a DRAFT for the owner to review; anything needing a fact (price, timeline) stays
 * [bracketed]. Answers are 40–60 words (AEO rule).
 */
import { categories } from './taxonomy';

export type Faq = { q: string; a: string };
export type Service = {
  slug: string;
  name: string;
  /** Problem-led card title and one-line solution (index page and home H6). */
  problem: string;
  solution: string;
  /** Direct answer shown first on the service page. */
  answer: string;
  pains: [string, string, string];
  /** One line per sub-category of the matching project category, in the same order. */
  offers: string[];
  faq: Faq[];
};

const shared = (name: string): Faq[] => [
  { q: `How much does ${name} cost?`, a: '[Answer with a real starting price or the Sprint price. No invented numbers.]' },
  { q: 'How long does it take?', a: '[Typical timeline, taken from real projects.]' },
  { q: 'Who owns the code?', a: 'You own 100%: code, data and prompts. No lock-in.' },
];

export const services: Service[] = [
  {
    slug: 'ai-automation',
    name: 'AI & Automation',
    problem: 'Your team repeats the same work every day',
    solution: 'AI agents and workflows that do the routine part, with people approving what matters.',
    answer:
      'Harnexlab builds AI agents, workflow automation and knowledge assistants that take repetitive work off your team. Every system runs inside a harness: clear rules, checks and human approval where mistakes would cost you. You keep control, and you own the code, data and prompts when we hand it over.',
    pains: ['Copying data between tools by hand', 'Answering the same questions all day', 'Reports that take days to assemble'],
    offers: ['Agents that complete multi-step tasks and ask before anything risky.', 'Connected steps that move work forward without chasing.', 'Chat and voice assistants that hand over to a person cleanly.', 'Search that answers from your own documents, with sources.', 'Models that read images, documents and patterns.'],
    faq: [...shared('AI automation'), { q: 'Can AI work with our existing systems?', a: '[Which systems you connect to, and how.]' }],
  },
  {
    slug: 'web-saas',
    name: 'Web & SaaS',
    problem: 'Your business runs on spreadsheets and workarounds',
    solution: 'Web apps and SaaS platforms shaped around how your team really works.',
    answer:
      'Harnexlab designs and builds web applications and SaaS platforms, from internal tools to customer products. We start with the workflow, not the screens, then ship in small steps you can test. The result is software your team can use on day one and your developers can maintain after handover.',
    pains: ['One spreadsheet that everyone is afraid to touch', 'Customers waiting on manual steps', 'Tools that do not talk to each other'],
    offers: ['Multi-tenant products with billing, roles and reporting.', 'Online stores that stay fast when orders grow.', 'Internal tools and portals that replace manual work.', 'Sites that explain the offer and load quickly.'],
    faq: [...shared('a web application'), { q: 'Can you take over an existing codebase?', a: '[When you take over code, and what you check first.]' }],
  },
  {
    slug: 'mobile-apps',
    name: 'Mobile Apps',
    problem: 'Your people and customers are not at a desk',
    solution: 'iOS, Android and cross-platform apps that stay reliable on a weak connection.',
    answer:
      'Harnexlab builds mobile apps for field teams and customers on iOS and Android, natively or with one shared codebase. We design for short sessions, small screens and poor networks, then handle store release and updates. You get the source code, the accounts and the documentation needed to run it.',
    pains: ['Field work written on paper and typed in later', 'A website squeezed onto a phone', 'No way to reach customers once they leave'],
    offers: ['Native apps for iPhone and iPad.', 'Native apps for Android phones and devices.', 'One codebase for both stores, with Flutter or React Native.'],
    faq: [...shared('a mobile app'), { q: 'Should we build native or cross-platform?', a: '[Your honest rule of thumb for choosing.]' }],
  },
  {
    slug: 'enterprise-systems',
    name: 'Enterprise Systems',
    problem: 'Departments keep different versions of the truth',
    solution: 'ERP, CRM and operations systems that keep one record everyone trusts.',
    answer:
      'Harnexlab builds and connects ERP, CRM, point of sale, inventory and payroll systems so finance, sales and operations work from the same data. We move you over in stages, keep the old system running until the new one is proven, and train the people who will use it daily.',
    pains: ['Stock figures that never match', 'Month end that takes all week', 'Customer history spread across inboxes'],
    offers: ['Planning, finance and operations in one system.', 'One view of each customer, from first contact on.', 'Sales and stock that update together.', 'People, attendance and pay without retyping.'],
    faq: [...shared('an ERP or CRM system'), { q: 'What happens to our current data?', a: '[How migration is planned, checked and rolled back.]' }],
  },
  {
    slug: 'cloud-security',
    name: 'Cloud & Security',
    problem: 'Releases feel risky and nobody is sure the system is safe',
    solution: 'Cloud architecture, automated releases and security work you can show to a client.',
    answer:
      'Harnexlab designs cloud architecture on AWS and Azure, automates testing and releases, reviews security and migrates existing systems. The goal is boring releases: repeatable, reversible and monitored. You receive the infrastructure as code, so your team can see exactly what runs, what it costs and who has access.',
    pains: ['Deploying by hand, late at night', 'A cloud bill nobody can explain', 'A client security questionnaire you cannot answer'],
    offers: ['Architecture sized for your load and budget.', 'Pipelines that test and ship the same way each time.', 'Reviews, hardening and access control.', 'Moves to the cloud in reversible steps.'],
    faq: [...shared('a cloud migration'), { q: 'Can you work inside our own cloud account?', a: '[How access is granted and removed.]' }],
  },
  {
    slug: 'design',
    name: 'Design',
    problem: 'People cannot work out how to use your product',
    solution: 'Research, interface design and design systems that make the next step obvious.',
    answer:
      'Harnexlab designs interfaces, brands and design systems for complex products. We watch how people do the work today, remove steps before we style anything and test with real users. You get working prototypes, reusable components and written rules, so new screens stay consistent after we have gone.',
    pains: ['Training needed for simple tasks', 'Every screen looking like a different product', 'Support tickets that are really design problems'],
    offers: ['Flows and screens tested with real users.', 'A name, mark and voice that hold together.', 'Components and rules your developers reuse.'],
    faq: [...shared('product design'), { q: 'Can you design without building?', a: '[When design is offered on its own.]' }],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
/** Sub-category names paired with this service's one-liners. */
export const offersFor = (s: Service) => categories.find((c) => c.slug === s.slug)!.subs.map((sub, i) => ({ ...sub, text: s.offers[i] ?? '' }));

export const servicesCopy = {
  eyebrow: 'Services',
  title: 'Complex problem in. Simple system out.',
  answer:
    'Harnexlab turns complex business work into simple, controlled systems. We build AI automation, web and mobile products, enterprise systems and cloud infrastructure, and design them so people can use them. Pick the problem closest to yours, or start with a short Harness Sprint and we will work it out together.',
  method: [
    { title: 'Carry', text: 'We take the weight of the complex work and learn how it really runs.' },
    { title: 'Harness', text: 'We engineer it into a controlled system with checks where they matter.' },
    { title: 'Hand over', text: 'You own it: code, data and prompts. No lock-in.' },
  ],
  faq: [
    { q: 'Which service do I need?', a: 'Start from the problem, not the technology. Tell us what slows your team down and we will say which service fits, or if none does.' },
    { q: 'Who owns the code?', a: 'You own 100%: code, data and prompts. No lock-in.' },
    { q: 'How do we start?', a: '[The Harness Sprint: what it is, how long it takes and what it costs.]' },
    { q: 'Will you sign our NDA?', a: '[Answer]' },
  ] as Faq[],
};
