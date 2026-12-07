import { categories, industries } from '@/content/taxonomy';
import { projects, type MediaKey, type Project } from '@/content/work';

/**
 * Case-study content (C1–C14). Typed content, no CMS. Every project in content/work.ts gets a case study built from
 * DEFAULTS below; real case studies override fields per slug in `overrides`. Copy stays [bracketed] until real
 * (PRD §11): no invented clients, numbers or quotes.
 *
 * Section order: C1 hero + C2 info row are position-locked (D4); C3–C14 follow `order` and can be toggled off with
 * `hidden`. Copy never refers to another section by position, so any order composes.
 */
export type SectionKey = 'about' | 'problem' | 'challenges' | 'approach' | 'features' | 'gallery' | 'results' | 'stack' | 'team' | 'voice' | 'next' | 'cta';

/** Per-asset confidential treatment (page-structures §3.15). */
export type Treatment = 'show' | 'blur' | 'replace' | 'hide';

export type Metric = { value: string; final?: number; prefix?: string; suffix?: string; label: string; how: string };
export type Feature = { title: string; text: string; media: MediaKey; treatment?: Treatment };
export type Shot = { media: MediaKey; alt: string; treatment?: Treatment };

export type CaseStudy = {
  project: Project;
  categoryName: string;
  subName: string;
  industryName: string;
  /** One-line result for C1: text before / the number / text after. Number is orange and count-up ready. */
  result: { before: string; num: string; final?: number; suffix?: string; after: string };
  client: string;
  country: string;
  timeline: string;
  services: string;
  liveUrl?: string;
  about: string;
  problem: { text: string; loss: string; media: MediaKey; treatment?: Treatment };
  challenges: string[];
  approach: { carry: string; harness: string; handover: string; diagramAlt: string; diagramText: string };
  features: Feature[];
  gallery: Shot[];
  metrics: Metric[];
  stack: string[];
  team: { slug: string; role: string }[];
  /** C12. `film` adds the recorded interview next to the quote (never on confidential projects: it would show the client). */
  voice?: { quote: string; name: string; role: string; film?: { transcript: string } };
  order: SectionKey[];
  hidden: SectionKey[];
};

export const DEFAULT_ORDER: SectionKey[] = ['about', 'problem', 'challenges', 'approach', 'features', 'gallery', 'results', 'stack', 'team', 'voice', 'next', 'cta'];

const loops: MediaKey[] = ['projectLoop1', 'projectLoop2', 'projectLoop3', 'projectLoop4', 'projectLoop5', 'projectLoop6'];
const rotate = (from: MediaKey, n: number) => {
  const i = loops.indexOf(from);
  return Array.from({ length: n }, (_, k) => loops[(i + 1 + k) % loops.length]!);
};

function defaults(p: Project): CaseStudy {
  const cat = categories.find((c) => c.slug === p.category)!;
  const industryName = industries.find((i) => i.slug === p.industry)?.name ?? '[Industry]';
  const conf = !!p.confidential;
  const [f1, f2, f3, g4] = rotate(p.media, 4) as [MediaKey, MediaKey, MediaKey, MediaKey];
  const member = (n: number) => `member-${String(n).padStart(2, '0')}`;
  const seed = parseInt(p.slug.replace(/\D/g, ''), 10) || 1;
  return {
    project: p,
    categoryName: cat.name,
    subName: cat.subs.find((s) => s.slug === p.sub)?.name ?? '[Sub-category]',
    industryName,
    result: { before: '[Reporting time cut by]', num: '[__%]', after: '' },
    client: conf ? `a ${p.country ?? '[country]'} ${industryName.toLowerCase()} company` : '[Client name]',
    country: p.country ?? '[Country]',
    timeline: '[__ weeks]',
    services: '[Services provided]',
    liveUrl: conf ? undefined : '[live-url]',
    about: conf
      ? `For a ${p.country ?? '[country]'} ${industryName.toLowerCase()} company. [What they do, and what we took on. Plain, confident copy; the client stays unnamed.]`
      : '[Who the client is, what they do, and what we took on. Two or three sentences.]',
    problem: {
      text: '[What happened before: the manual steps, the tools that did not talk to each other, the people stuck doing it.]',
      loss: '[__] hours a week on manual reporting · [__] days of delayed closes · [$__] a year in rework',
      media: g4,
      treatment: conf ? 'replace' : 'show',
    },
    challenges: ['[Data challenge, e.g. five sources with no shared ID]', '[Security or compliance constraint, e.g. data could not leave the EU]', '[Legacy system constraint, e.g. a 15-year-old ERP with no API]'],
    approach: {
      carry: '[How we took on this project’s complexity: discovery, the workflow map, what we measured first.]',
      harness: '[How we engineered the controlled system: the agents, the guardrails, the human checkpoints, the tests.]',
      handover: '[What the client received and owns: code, data, prompts, runbooks, training.]',
      diagramAlt: '[Architecture diagram: sources → harness → outputs]',
      diagramText: '[Text version of the diagram: each box and arrow in one line, for screen readers and AI answers.]',
    },
    features: [
      { title: '[Feature 1]', text: '[What it does and who it saves time for. One or two sentences.]', media: f1, treatment: conf ? 'blur' : 'show' },
      { title: '[Feature 2]', text: '[What it does and who it saves time for.]', media: f2, treatment: conf ? 'blur' : 'show' },
      { title: '[Feature 3]', text: '[What it does and who it saves time for.]', media: f3, treatment: conf ? 'blur' : 'show' },
    ],
    gallery: [p.media, f1, f2, f3].map((m, i) => ({ media: m, alt: `[Screenshot ${i + 1} in device frame]`, treatment: conf ? 'blur' : 'show' })),
    metrics: [
      { value: '[__%]', suffix: '%', label: '[Label, e.g. faster reporting]', how: 'Measured: [method, period, baseline]' },
      { value: '[__ h/wk]', suffix: ' h/wk', label: '[Label, e.g. hours saved per week]', how: 'Measured: [method]' },
      { value: '[__×]', suffix: '×', label: '[Label, e.g. more throughput]', how: 'Measured: [method]' },
    ],
    stack: ['[Tech]', '[Tech]', '[Tech]', '[Tech]', '[Tech]', '[Tech]'],
    team: [0, 7, 14, 21].map((k, i) => ({ slug: member(((seed * 3 + k) % 25) + 1), role: ['[Lead engineer]', '[Product designer]', '[AI engineer]', '[Delivery lead]'][i]! })),
    // C12: bracketed placeholders + a stock interview film until the client approves a real quote and recording.
    // Set `voice: undefined` in `overrides` to drop the section for a project with no testimonial.
    voice: conf
      ? { quote: '[What the client said about the result, in their own words. Approved in writing.]', name: '[Client role]', role: `at ${p.country ?? '[country]'} ${industryName.toLowerCase()} company` }
      : {
          quote: '[What the client said about the result, in their own words. Two or three sentences, approved in writing.]',
          name: '[Client name]',
          role: '[Role, Company]',
          film: { transcript: '[Full transcript of the client interview, word for word, for viewers who cannot play the film.]' },
        },
    order: DEFAULT_ORDER,
    hidden: [],
  };
}

/** Real case studies: override any field per project slug. */
const overrides: Record<string, Partial<Omit<CaseStudy, 'project'>>> = {};

export function getCaseStudy(slug: string): CaseStudy | null {
  const p = projects.find((x) => x.slug === slug);
  if (!p) return null;
  return { ...defaults(p), ...(overrides[slug] ?? {}) };
}

/** C13: two from the same category, then same industry, then latest. */
export function nextProjects(p: Project, n = 2): Project[] {
  const others = projects.filter((x) => x.slug !== p.slug);
  const picked: Project[] = [];
  for (const pool of [others.filter((x) => x.category === p.category), others.filter((x) => x.industry === p.industry), [...others].reverse()]) {
    for (const x of pool) if (picked.length < n && !picked.includes(x)) picked.push(x);
  }
  return picked;
}
