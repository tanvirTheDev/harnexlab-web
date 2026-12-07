/** Home page copy (typed content, no CMS). Numbers come only from the PRD: 25 / 15 / 375+ / 35+. */
/**
 * Which hero the home page shows. 'ribbon' = black + flowing orange light ribbon (procedural WebGL, no video).
 * 'glass' = the previous hero: stock video + liquid-glass Harnexlab logo (also saved as git tag hero-glass-v1).
 */
export const HOME_HERO: 'ribbon' | 'glass' = 'glass';

export const hero = {
  eyebrow: 'AI automation · Web · Mobile · Enterprise',
  title: 'Complex in. Simple out.',
  sub: "We turn your business's complex work into simple, controlled systems with AI and harness engineering.",
  primary: { label: 'Book a Harness Sprint', href: '/contact#book' },
  secondary: { label: 'See our work', href: '/work' },
  trust: ['25 senior people', '375+ combined years', '35+ skills'],
  trustLabel: 'Trust facts',
} as const;

export const PLACEHOLDER_TEAM: readonly { name: string; role: string; skills: readonly string[] }[] = [
    { name: 'Dimas Prakoso', role: 'AI Engineer', skills: ['LLM agents', 'Python', 'RAG'] },
    { name: 'Mei Zhao', role: 'Head of Design', skills: ['Product', 'Systems', 'Figma'] },
    { name: 'Marcus Oyelaran', role: 'Eng. Director', skills: ['Platform', 'Cloud', 'Kubernetes'] },
    { name: 'Katarina Novak', role: 'Delivery Lead', skills: ['Agile', 'Automation', 'Planning'] },
    { name: 'Elena Rossi', role: 'Solutions Architect', skills: ['Architecture', 'APIs', 'Integrations'] },
    { name: 'Sofia Marlow', role: 'UX Lead', skills: ['Research', 'Prototyping', 'Accessibility'] },
    { name: 'Kwame Mensah', role: 'Full-Stack Engineer', skills: ['TypeScript', 'Node', 'React'] },
    { name: 'Arjun Mehta', role: 'Mobile Lead', skills: ['React Native', 'iOS', 'Android'] },
    { name: 'Hannah Weiss', role: 'Data Engineer', skills: ['SQL', 'Pipelines', 'dbt'] },
    { name: 'Lucía Ferrer', role: 'Frontend Engineer', skills: ['Next.js', 'Motion', 'A11y'] },
    { name: 'Mateo Vargas', role: 'Automation Engineer', skills: ['n8n', 'Workflows', 'Zapier'] },
    { name: 'Irina Volkova', role: 'Security Engineer', skills: ['AppSec', 'Cloud', 'Compliance'] },
    { name: 'Camila Ortega', role: 'Product Manager', skills: ['Discovery', 'Roadmaps', 'Analytics'] },
    { name: 'Danielle Brooks', role: 'Enterprise Lead', skills: ['ERP', 'Governance', 'Change'] },
    { name: 'Freya Lindqvist', role: 'ML Engineer', skills: ['MLOps', 'Evaluation', 'Python'] },
    { name: 'Diego Salazar', role: 'Backend Engineer', skills: ['Go', 'Postgres', 'Queues'] },
    { name: 'Kenji Watanabe', role: 'DevOps Lead', skills: ['CI/CD', 'Terraform', 'AWS'] },
    { name: 'Luca Bianchi', role: 'Strategy Lead', skills: ['Discovery', 'Consulting', 'ROI'] },
    { name: 'Ana Beltrán', role: 'QA Lead', skills: ['Test automation', 'Playwright', 'Quality'] },
    { name: 'Rahul Iyer', role: 'Integration Architect', skills: ['SAP', 'APIs', 'ETL'] },
    { name: 'Zoe Hartley', role: 'Brand Designer', skills: ['Branding', 'Motion', 'Illustration'] },
    { name: 'Tomás Keller', role: 'Reliability Engineer', skills: ['Observability', 'Linux', 'Incidents'] },
    { name: 'Naomi Okafor', role: 'Delivery Director', skills: ['Operations', 'Risk', 'Planning'] },
    { name: 'Yara Haddad', role: 'Content Designer', skills: ['UX writing', 'Docs', 'Strategy'] },
    { name: 'Isabel Moreau', role: 'Client Partner', skills: ['Scoping', 'Success', 'Discovery'] },
];

/* ---------- H3 · Team (25 placeholder members; real photos + consented videos required pre-publish) ---------- */
export const team = {
  eyebrow: 'The people who do the work',
  sub: 'Senior engineers, designers and strategists. Open any card to meet them.',
  title: '25 people. 15 years each.',
  moreLabel: 'Meet the Lab',
  moreHref: '/lab',
  // 25 placeholder members split across two rows. Names/roles are INVENTED; photos come from content/media.ts (TEAM_PHOTOS).
  members: PLACEHOLDER_TEAM.map((m, i) => ({
    slug: `member-${String(i + 1).padStart(2, '0')}`,
    name: m.name,
    role: `${m.role} · 15 yrs`,
    skills: m.skills,
  })),
  rowSplit: 13,
};

/* ---------- H4 · Project showcase (6 featured; real case studies replace these) ---------- */
export type FeaturedProject = {
  slug: string;
  category: string; // taxonomy slug
  categoryName: string;
  title: string;
  result: string;
  media: 'projectLoop1' | 'projectLoop2' | 'projectLoop3' | 'projectLoop4' | 'projectLoop5' | 'projectLoop6';
};
export const showcase = {
  title: 'Work that speaks.',
  viewAll: { label: 'View all work', href: '/work' },
  projects: [
    { slug: 'project-01', category: 'ai-automation', categoryName: 'AI & Automation', title: '[Project name]', result: '[Result: __% faster reporting]', media: 'projectLoop1' },
    { slug: 'project-02', category: 'web-saas', categoryName: 'Web & SaaS', title: '[Project name]', result: '[One measured result number]', media: 'projectLoop2' },
    { slug: 'project-03', category: 'mobile-apps', categoryName: 'Mobile Apps', title: '[Project name]', result: '[__ hours/week saved]', media: 'projectLoop3' },
    { slug: 'project-04', category: 'enterprise-systems', categoryName: 'Enterprise Systems', title: '[Project name]', result: '[__× throughput]', media: 'projectLoop4' },
    { slug: 'project-05', category: 'cloud-security', categoryName: 'Cloud & Security', title: '[Project name]', result: '[__% cost cut]', media: 'projectLoop5' },
    { slug: 'project-06', category: 'ai-automation', categoryName: 'AI & Automation', title: '[Project name]', result: '[__ days → __ days]', media: 'projectLoop6' },
  ] as FeaturedProject[],
};

/* ---------- H5 · Stats (PRD numbers only; [__] stats stay hidden until real) ---------- */
export const stats = [
  { value: '25', final: 25, label: 'Senior people' },
  { value: '15', final: 15, label: 'Years of experience each' },
  { value: '375+', final: 375, suffix: '+', label: 'Combined years of experience' },
  { value: '35+', final: 35, suffix: '+', label: 'Skills on the team' },
];

/* ---------- H6 · What we solve ---------- */
export const solve = {
  eyebrow: 'What we solve',
  title: 'Problems we solve',
  cards: [
    { title: 'Manual reports', body: '[One-line solution]', href: '/services' },
    { title: 'Slow customer support', body: '[One-line solution]', href: '/services' },
    { title: '[Problem name]', body: '[One-line solution]', href: '/services' },
    { title: '[Problem name]', body: '[One-line solution]', href: '/services' },
    { title: '[Problem name]', body: '[One-line solution]', href: '/services' },
    { title: '[Problem name]', body: '[One-line solution]', href: '/services' },
  ],
};

/* ---------- H7 · Harness method ---------- */
export const method = {
  eyebrow: 'The Harness method',
  title: 'Carry. Harness. Hand over.',
  steps: [
    { n: 1, title: 'Carry', body: '[We take the weight of the complex work]' },
    { n: 2, title: 'Harness', body: '[Engineer it into a controlled system]' },
    { n: 3, title: 'Hand over', body: '[You own it: code, data, prompts. No lock-in]', terminal: true },
  ],
};

/* ---------- H8 · Ownership promise (fixed copy) ---------- */
export const ownership = { title: 'You own 100%', body: 'Code, data and prompts all belong to you. No lock-in.' };

/* ---------- H9 · Culture (bracketed: real office photos + day video pre-publish) ---------- */
export const culture = {
  eyebrow: 'Culture',
  title: 'A day at Harnexlab',
  photos: ['[Office photo]', '[Hangout photo]', '[Collaboration photo]', '[Office photo]', '[Team photo]'],
  videoLabel: '[“A day at Harnexlab” video, 1–2 min · poster + ▶ play · sound, VTT subtitles, pause, transcript below]',
  caption: '[Culture tied to delivery quality: retention line, admin-editable]',
};

/* ---------- H12 · Insights (latest 3; hidden when none) ---------- */
export const insights = {
  eyebrow: 'Insights',
  title: 'Latest thinking',
  posts: [
    { slug: 'post-01', title: '[Article title]', meta: '[Author name] · [Date] · [__ min read]', cover: 'postCover1' as const },
    { slug: 'post-02', title: '[Article title]', meta: '[Author name] · [Date] · [__ min read]', cover: 'postCover2' as const },
    { slug: 'post-03', title: '[Video title]', meta: '[Author name] · [Date]', cover: 'postCover3' as const },
  ],
};

/* ---------- H13 · FAQ (JSON-LD only for answers that are real, never for [bracketed] ones) ---------- */
export const faq = {
  eyebrow: 'FAQ',
  title: 'Questions, answered',
  items: [
    { q: 'How much does AI automation cost?', a: '[Answer with real starting price / Sprint price. No invented numbers]' },
    { q: 'How long does it take?', a: '[Answer: Sprint 5 days; project timelines from case studies]' },
    { q: 'Will you sign our NDA?', a: '[Answer]' },
    { q: 'Who owns the code?', a: 'You own 100%: code, data and prompts. No lock-in.' },
    { q: 'Which countries do you work with?', a: '[Answer: USA, UK, UAE … timezone overlap]' },
    { q: '[Question 6]', a: '[Answer]' },
    { q: '[Question 7]', a: '[Answer]' },
    { q: '[Question 8]', a: '[Answer]' },
  ],
};

/* ---------- H14 · Final CTA (fixed copy) ---------- */
export const finalCta = { before: "Big problem? Let's make it ", keyword: 'simple.' };
