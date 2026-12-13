/**
 * Harness Sprint (/sprint). The wording is a DRAFT for the owner to review. Price, guarantee and terms are real
 * promises, so they stay [bracketed] until the owner writes them.
 */
import type { Faq } from './services';

export const sprint = {
  title: 'Five days. One problem. A plan you can act on.',
  answer:
    'The Harness Sprint is a paid five-day first step. We take one complex problem, map how the work really happens, design a controlled solution with clear rules and human approval, and try the riskiest part in a prototype. You leave with a written plan you keep, whether or not we build it.',
  fit: [
    'A manual process eats hours every week, and hiring more people is not the fix.',
    'You have an AI idea but no safe way to test it on real work.',
    'Your system is slow or fragile and nobody wants to touch it.',
    'You need a clear plan and price before you commit a budget.',
    'A past software project overran, and you want a smaller first step.',
    'Decisions wait on data that lives in five different places.',
  ],
  days: [
    { name: 'Understand', text: 'We sit with the people who do the work and map it as it really runs, exceptions included.', out: 'Workflow map' },
    { name: 'Choose', text: 'We pick the one slice worth solving first and agree what success looks like.', out: 'Problem statement and success measure' },
    { name: 'Design', text: 'We design the harness: rules, checks, approval points and who can access what.', out: 'System design and harness rules' },
    { name: 'Prototype', text: 'We build the riskiest part far enough to try it, on safe sample data.', out: 'A prototype you can click through' },
    { name: 'Hand over', text: 'We walk you through it: what to build, in what order, what it costs and what could go wrong.', out: 'Written plan, price and timeline' },
  ],
  gets: [
    { title: 'Workflow map', text: 'How the work runs today and where it breaks.' },
    { title: 'System design', text: 'What the software does, and what a person still decides.' },
    { title: 'Harness rules', text: 'The checks, limits and approvals that keep it under control.' },
    { title: 'Prototype', text: 'The riskiest part, working well enough to judge.' },
    { title: 'Build plan', text: 'Order of work, price, timeline and open risks.' },
  ],
  price: {
    value: '[Price]',
    lines: ['Five days of focused work', 'All five deliverables', 'A walk-through with your team', 'Yours to keep, build or not'],
    terms: '[Payment terms, and whether the price counts toward the build]',
  },
  guarantee: {
    promise: '[Guarantee: the exact promise in one or two sentences, for example what happens if the plan does not help you.]',
    points: [
      { title: 'The plan is yours', text: 'Keep it and use it with any team.' },
      { title: 'You own what we make', text: 'Code, data and prompts. No lock-in.' },
      { title: 'No obligation to build', text: 'The Sprint stands on its own.' },
    ],
  },
  faq: [
    { q: 'What is a Harness Sprint?', a: 'A paid five-day first step that turns one complex problem into a designed, prototyped and priced plan.' },
    { q: 'How much does it cost?', a: '[The real Sprint price. No invented numbers.]' },
    { q: 'How much of our time does it take?', a: '[Who needs to join, and for how many hours.]' },
    { q: 'Do we have to build with Harnexlab afterwards?', a: 'No. The plan is written so your own team or another one can follow it.' },
    { q: 'Will you sign an NDA?', a: '[How you handle NDAs and when it is signed.]' },
  ] satisfies Faq[],
};
