/**
 * Insights: articles and videos (typed content, no CMS). Every title, summary and paragraph is a bracketed
 * placeholder; dates and reading times too. Authors are the placeholder Lab members. Replace before publishing.
 */
import { members, type Member } from './lab';
import type { MediaKey } from './media';

export const topics = [
  { slug: 'ai-automation', name: 'AI & Automation' },
  { slug: 'harness-engineering', name: 'Harness Engineering' },
  { slug: 'web-saas', name: 'Web & SaaS' },
  { slug: 'cloud-security', name: 'Cloud & Security' },
] as const;
export type TopicSlug = (typeof topics)[number]['slug'];

export type Section = { id: string; heading: string; paragraphs: string[]; list?: string[]; table?: { head: string[]; rows: string[][] } };

export type Post = {
  slug: string;
  type: 'article' | 'video';
  topic: TopicSlug;
  title: string;
  summary: string;
  author: string; // member slug
  date: string;
  minutes: string;
  cover: MediaKey;
  sections: Section[];
};

const para = (about: string) => `[Paragraph: ${about}. Two or three short sentences from real project experience.]`;

function sections(q1: string, q2: string, q3: string): Section[] {
  return [
    { id: 'what', heading: q1, paragraphs: [para('a direct answer in the first sentence'), para('one concrete example')] },
    { id: 'how', heading: q2, paragraphs: [para('how the team approaches it')], list: ['[Step 1: what happens first]', '[Step 2: what gets checked by a person]', '[Step 3: what gets handed over]'] },
    {
      id: 'when',
      heading: q3,
      paragraphs: [para('when it is worth it and when it is not')],
      table: { head: ['Situation', 'Good fit?', 'Why'], rows: [['[Situation A]', 'Yes', '[Reason]'], ['[Situation B]', 'Sometimes', '[Reason]'], ['[Situation C]', 'No', '[Reason]']] },
    },
  ];
}

const post = (n: number, p: Omit<Post, 'slug' | 'date' | 'minutes'> & { minutes?: string }): Post => ({
  slug: `post-${String(n).padStart(2, '0')}`,
  date: '[Publish date]',
  minutes: '[__ min read]',
  ...p,
});

/** Newest first. */
export const posts: Post[] = [
  post(1, { type: 'article', topic: 'ai-automation', title: '[Article title: where AI automation pays off first]', summary: '[Summary: the short answer in two sentences.]', author: 'member-01', cover: 'postCover1', sections: sections('Where does AI automation pay off first?', 'How do we find the first process?', 'When should you not automate?') }),
  post(2, { type: 'article', topic: 'harness-engineering', title: '[Article title: keeping people in control of AI]', summary: '[Summary: what a harness is and why it matters, in two sentences.]', author: 'member-05', cover: 'postCover2', sections: sections('What is a harness around an AI system?', 'How do people stay in control?', 'When is a harness overkill?') }),
  post(3, { type: 'video', topic: 'harness-engineering', title: '[Video title: inside a Harness Sprint]', summary: '[Summary: what the video shows, in one or two sentences.]', author: 'member-04', cover: 'postCover3', sections: sections('What happens in a Harness Sprint?', 'What do you get at the end?', 'Who is it for?') }),
  post(4, { type: 'article', topic: 'web-saas', title: '[Article title: replacing spreadsheets without a big rewrite]', summary: '[Summary: the short answer in two sentences.]', author: 'member-07', cover: 'projectLoop6', sections: sections('When has a spreadsheet become a system?', 'How do we move it safely?', 'When is the spreadsheet still fine?') }),
  post(5, { type: 'article', topic: 'cloud-security', title: '[Article title: where your data lives]', summary: '[Summary: the short answer in two sentences.]', author: 'member-03', cover: 'projectLoop5', sections: sections('Where is client data stored?', 'Who can access it?', 'What should you ask a vendor?') }),
  post(6, { type: 'article', topic: 'ai-automation', title: '[Article title: checking AI output before it ships]', summary: '[Summary: the short answer in two sentences.]', author: 'member-09', cover: 'projectLoop2', sections: sections('How do you know the answer is right?', 'What gets reviewed by a person?', 'When is sampling enough?') }),
  post(7, { type: 'article', topic: 'web-saas', title: '[Article title: handing software over, fully]', summary: '[Summary: what you own at the end, in two sentences.]', author: 'member-02', cover: 'projectLoop1', sections: sections('What does full ownership include?', 'How does the handover work?', 'What happens after handover?') }),
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const topicName = (slug: TopicSlug) => topics.find((t) => t.slug === slug)!.name;
export const authorOf = (p: Post): Member => members.find((m) => m.slug === p.author)!;
/** Same topic first, then newest. */
export const relatedTo = (p: Post) =>
  [...posts.filter((o) => o.slug !== p.slug && o.topic === p.topic), ...posts.filter((o) => o.slug !== p.slug && o.topic !== p.topic)].slice(0, 3);

export const PAGE_SIZE = 6;

export const insightsCopy = {
  eyebrow: 'Insights',
  title: 'Latest thinking',
  sub: 'Articles and videos from the people doing the work.',
  videoTranscript: '[Full transcript of the video, checked against the audio before publishing.]',
};
