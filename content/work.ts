import { categories, industries, visibleCategories } from '@/content/taxonomy';
import type { media } from '@/content/media';

/**
 * Work listing content. All 14 projects are placeholders (bracketed). Real ones replace this file's `projects` list,
 * and slug/category rules follow sitemap §1.1: a project slug may never equal a category slug.
 */
export type MediaKey = Extract<keyof typeof media, `projectLoop${number}`>;
export type Project = {
  slug: string;
  title: string;
  category: string; // category slug
  sub: string; // sub-category slug
  industry: string; // industry slug
  result: string; // exactly one result number (bracketed until real)
  media: MediaKey;
  video: boolean; // false = poster image only
  confidential?: boolean;
  country?: string;
};

const P = (slug: string, category: string, sub: string, industry: string, result: string, mediaKey: MediaKey, video = true, confidential = false): Project => ({
  slug, title: '[Project name]', category, sub, industry, result, media: mediaKey, video, confidential, country: confidential ? '[country]' : undefined,
});

export const projects: Project[] = [
  P('project-01', 'ai-automation', 'workflow-automation', 'b2b-services', '[Result: __% faster reporting]', 'projectLoop1'),
  P('project-02', 'web-saas', 'saas-platforms', 'fintech', '[One measured result number]', 'projectLoop2'),
  P('project-03', 'mobile-apps', 'cross-platform', 'healthcare', '[__ hours/week saved]', 'projectLoop3'),
  P('project-04', 'enterprise-systems', 'erp', 'manufacturing-garments', '[__× throughput]', 'projectLoop4'),
  P('project-05', 'cloud-security', 'devops-cicd', 'logistics', '[__% cost cut]', 'projectLoop5'),
  P('project-06', 'ai-automation', 'ai-agents', 'healthcare', '[__ days → __ days]', 'projectLoop6'),
  P('project-07', 'web-saas', 'e-commerce', 'retail-e-commerce', '[__% conversion lift]', 'projectLoop2', false),
  P('project-08', 'enterprise-systems', 'crm', 'real-estate', '[__%]', 'projectLoop4', false, true),
  P('project-09', 'ai-automation', 'rag-knowledge-bases', 'edtech', '[__× faster answers]', 'projectLoop1'),
  P('project-10', 'mobile-apps', 'ios', 'fintech', '[__ stars]', 'projectLoop3'),
  P('project-11', 'cloud-security', 'cybersecurity', 'fintech', '[__ incidents → 0]', 'projectLoop5', false),
  P('project-12', 'web-saas', 'web-apps', 'blockchain-web3', '[__ ms load]', 'projectLoop6'),
  P('project-13', 'ai-automation', 'chatbots-voice-ai', 'retail-e-commerce', '[__% tickets automated]', 'projectLoop1'),
  P('project-14', 'enterprise-systems', 'hr-payroll', 'b2b-services', '[__ hours → __ hours]', 'projectLoop4'),
];

export const PAGE_SIZE = 12;

export type Scope = { category?: string; sub?: string };
export type Filters = Scope & { industry?: string; q?: string; page: number };

export function filterProjects(f: Filters) {
  const q = f.q?.trim().toLowerCase();
  const catName = (slug: string) => categories.find((c) => c.slug === slug)?.name ?? '';
  const indName = (slug: string) => industries.find((i) => i.slug === slug)?.name ?? '';
  const all = projects.filter((p) => {
    if (f.category && p.category !== f.category) return false;
    if (f.sub && p.sub !== f.sub) return false;
    if (f.industry && p.industry !== f.industry) return false;
    if (q && !`${p.title} ${catName(p.category)} ${indName(p.industry)} ${p.result}`.toLowerCase().includes(q)) return false;
    return true;
  });
  const pages = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
  const page = Math.min(Math.max(1, f.page), pages);
  return { total: all.length, pages, page, items: all.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE) };
}

export function resolveScope(segments: string[]): { kind: 'category'; category: string; sub?: string } | { kind: 'project'; slug: string } | null {
  const cat = visibleCategories.find((c) => c.slug === segments[0]);
  if (cat) {
    if (segments.length === 1) return { kind: 'category', category: cat.slug };
    if (segments.length === 2) {
      const sub = cat.subs.find((s) => s.slug === segments[1]);
      return sub ? { kind: 'category', category: cat.slug, sub: sub.slug } : null;
    }
    return null;
  }
  if (segments.length === 1 && projects.some((p) => p.slug === segments[0])) return { kind: 'project', slug: segments[0]! };
  return null;
}

/** Taxonomy-page copy slots (W1/W5). Bracketed on purpose: the 40–60 word direct answer and FAQs are written per category later. */
export const taxonomyCopy = {
  directAnswer: '[40–60 word direct answer, e.g. “How Harnexlab builds {name} for your business”]',
  description: '[2–3 line category description]',
  faqs: [
    { q: '[Question 1, phrased as a real question]', a: '[Answer with specific facts: numbers, durations]' },
    { q: '[Question 2]', a: '[Answer]' },
    { q: '[Question 3]', a: '[Answer]' },
  ],
};

export const workCopy = {
  title: 'Work',
  sub: 'Every project, filterable by what we built and who we built it for.',
  cta: { title: 'Need something like this?', label: 'Book a Harness Sprint', href: '/contact#book' },
};
