/**
 * Lab page + member profiles (typed content, no CMS).
 * Names, roles, skills and client countries are INVENTED placeholders paired with stock portraits (launch blocker):
 * swap in real people, consented photos/videos and reviewed bios before publishing.
 * Numbers come only from the PRD: 25 people, 15 years each, 35+ skills.
 */
import { getCaseStudy } from './case-studies';
import { PLACEHOLDER_TEAM } from './home';
import { projects, type Project } from './work';

/* ---------- skill filter (L2). Derived from members; one place to edit. ---------- */
export const skillGroups = [
  { slug: 'ai', name: 'AI' },
  { slug: 'cloud', name: 'Cloud' },
  { slug: 'web', name: 'Web' },
  { slug: 'mobile', name: 'Mobile' },
  { slug: 'data', name: 'Data' },
  { slug: 'erp', name: 'ERP' },
  { slug: 'design', name: 'Design' },
  { slug: 'delivery', name: 'Delivery' },
] as const;
export type SkillGroup = (typeof skillGroups)[number]['slug'];

const GROUPS: SkillGroup[][] = [
  ['ai', 'data'], ['design'], ['cloud', 'web'], ['delivery', 'ai'], ['cloud', 'erp'],
  ['design', 'web'], ['web', 'cloud'], ['mobile'], ['data', 'ai'], ['web', 'design'],
  ['ai', 'erp'], ['cloud'], ['delivery', 'mobile'], ['erp', 'delivery'], ['ai', 'data'],
  ['web', 'data'], ['cloud'], ['delivery', 'ai'], ['web', 'mobile'], ['erp', 'data'],
  ['design'], ['cloud'], ['delivery'], ['design'], ['delivery'],
];

/* ---------- client countries (flags always carry the country name: never colour/emoji alone) ---------- */
const COUNTRIES = [
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'AE', name: 'United Arab Emirates', flag: '🇦🇪' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪' },
  { code: 'SG', name: 'Singapore', flag: '🇸🇬' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'NL', name: 'Netherlands', flag: '🇳🇱' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺' },
  { code: 'SA', name: 'Saudi Arabia', flag: '🇸🇦' },
] as const;
export type Country = (typeof COUNTRIES)[number];

export type Cert = { name: string; issuer: string; year: string; status: 'earned' | 'in-progress' };

export type Member = {
  slug: string;
  name: string;
  firstName: string;
  role: string;
  years: number;
  skills: readonly string[];
  groups: readonly SkillGroup[];
  countries: readonly Country[];
  linkedin: string; // '[linkedin-url]' until real: rendered as pending, omitted from schema
  bio: string[];
  certs: Cert[];
  /** Intro video (30–60 s, sound, VTT). Undefined = poster slot with bracketed label. */
  intro?: { src: string; captions: string; transcript: string };
};

export const members: Member[] = PLACEHOLDER_TEAM.map((m, i) => {
  const n = (k: number) => COUNTRIES[(i * 2 + k * 5) % COUNTRIES.length]!;
  const countries = [n(0), n(1), ...(i % 3 === 0 ? [n(2)] : [])].filter((c, k, a) => a.findIndex((x) => x.code === c.code) === k);
  return {
    slug: `member-${String(i + 1).padStart(2, '0')}`,
    name: m.name,
    firstName: m.name.split(' ')[0]!,
    role: m.role,
    years: 15,
    skills: m.skills,
    groups: GROUPS[i]!,
    countries,
    linkedin: '[linkedin-url]',
    bio: [
      `[Bio: what ${m.name.split(' ')[0]} does at Harnexlab and the problems they like most. One or two sentences.]`,
      '[Experience: years in the field, domains and industries, notable work with verifiable facts. Stays bracketed until the member reviews it.]',
    ],
    certs: [
      { name: '[Certification]', issuer: '[Issuer]', year: '[Year]', status: 'earned' },
      { name: '[Certification]', issuer: '[Issuer]', year: '[Year]', status: 'earned' },
      { name: '[Certification]', issuer: '[Issuer]', year: '[In progress]', status: 'in-progress' },
    ],
  };
});

export const getMember = (slug: string) => members.find((m) => m.slug === slug);

/** P5: case studies this member is credited on (from each case study's C11 team). */
export function projectsFor(slug: string): Project[] {
  return projects.filter((p) => getCaseStudy(p.slug)?.team.some((t) => t.slug === slug));
}

export function filterMembers(skill?: string) {
  const g = skillGroups.find((s) => s.slug === skill)?.slug;
  return { active: g, list: g ? members.filter((m) => m.groups.includes(g)) : members };
}

export const isReal = (v: string) => !v.startsWith('[');

/* ---------- page copy ---------- */
export const labCopy = {
  hero: { eyebrow: 'The Lab', title: '25 people, 35+ skills, one team', sub: 'Senior engineers, designers and strategists who carry the complex work so you get the simple result.' },
  members: { eyebrow: 'The people', title: 'Meet the Lab' },
  culture: { eyebrow: 'Culture', title: 'Office, collaboration, hangouts' },
  day: {
    eyebrow: 'Culture film',
    title: 'A day at Harnexlab',
    label: 'A day at Harnexlab · 25 s · no sound',
    transcript:
      'No narration. Morning coffee and a quick chat about the day. The team works a problem through together around laptops. A stand-up that ends in laughter. A sticky-note guessing game after a release. Everyone stacks hands to celebrate.',
  },
  values: {
    eyebrow: 'Values',
    title: 'How we work',
    items: [
      { title: '[Value 1]', text: '[One or two sentences on what this value means in day-to-day delivery.]' },
      { title: '[Value 2]', text: '[One or two sentences on what this value means in day-to-day delivery.]' },
      { title: '[Value 3]', text: '[One or two sentences on what this value means in day-to-day delivery.]' },
      { title: '[Value 4]', text: '[One or two sentences on what this value means in day-to-day delivery.]' },
    ],
  },
  careers: { eyebrow: 'Careers', title: 'Work with us', sub: 'Senior and curious? Tell us what you do best. We read every message.', success: "Thanks, we've got it. We'll reply within [__] working days." },
  cta: { before: "Big problem? Let's make it ", keyword: 'simple.', sprint: { label: 'What is a Harness Sprint?', href: '/sprint' } },
};
