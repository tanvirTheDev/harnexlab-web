/**
 * Security, privacy and 404 copy. DRAFT for the owner (and a legal check). Anything that states a fact about how the
 * company works stays [bracketed] until confirmed; never add a certificate or control we do not have.
 */
import { site } from './site';

export const security = {
  title: 'Your data, your code, your call.',
  answer:
    'You own the code, data and prompts we build for you, with no lock-in. This page sets out where data is stored, who can reach it, how we handle NDAs and which certifications we actually hold. Anything we have not confirmed yet is shown in brackets, never as a badge.',
  data: [
    { what: 'Your project data', where: '[Region]', who: '[Provider]' },
    { what: 'Source code', where: '[Region]', who: '[Code hosting provider]' },
    { what: 'Backups', where: '[Region]', who: '[Backup provider]' },
    { what: 'This website', where: '[Region]', who: '[Hosting provider]' },
    { what: 'Messages you send us', where: '[Region]', who: '[Email or CRM provider]' },
  ],
  access: [
    { title: 'Who can open it', text: '[Who has access to client data, and how access is given and removed.]' },
    { title: 'Two-factor sign-in', text: '[Which accounts require it.]' },
    { title: 'Audit log', text: '[What is logged, who reviews it and how long it is kept.]' },
    { title: 'AI tools', text: '[Which AI providers may see client data, and whether they store or train on it.]' },
  ],
  nda: [
    { title: 'Send yours or ask for ours', text: 'Tell us which you prefer in your first message.' },
    { title: 'We review and sign', text: 'Usually within [__ working days].' },
    { title: 'Then share the details', text: 'Keep sensitive material back until the NDA is signed.' },
  ],
  owned: [
    { title: 'Code', text: 'The repository and everything needed to run it.' },
    { title: 'Data', text: 'Yours before, during and after the work.' },
    { title: 'Prompts', text: 'The instructions and rules your AI runs on.' },
  ],
  certs: [
    { name: 'ISO/IEC 27001', status: '[Not started, in progress or certified]' },
    { name: 'SOC 2', status: '[Not started, in progress or certified]' },
    { name: 'UK and EU GDPR', status: '[How we meet it: agreements, records, requests]' },
  ],
};

const sendsToServer = Boolean(process.env.NEXT_PUBLIC_CONTACT_ENDPOINT);

export type PolicySection = { id: string; title: string; body: string[] };

export const privacy = {
  title: 'Privacy Policy',
  updated: '[Date this policy goes live]',
  draft: '[Draft: have a qualified person review this before launch]',
  intro: 'What this website collects, why, and what you can ask us to do with it, in plain words.',
  sections: [
    { id: 'who', title: 'Who we are', body: [`${site.name} ([legal company name], [registered address]) runs this website and decides how the data below is used.`, `For any privacy question, write to ${site.email}.`] },
    { id: 'collect', title: 'What we collect', body: ['Only what you choose to send us: your name, email address, company, a description of your problem and a budget range.', 'Please do not put passwords or sensitive personal data in the form.'] },
    {
      id: 'form',
      title: 'How the form sends your message',
      body: [
        sendsToServer
          ? 'The form sends your message to our server over an encrypted connection, and from there to our team.'
          : 'The form opens a ready-made email in your own email app. Nothing reaches us until you press send there.',
      ],
    },
    { id: 'use', title: 'Why we use it', body: ['To answer you and, if you ask, to prepare a proposal.', 'Under UK and EU GDPR our basis is taking steps you ask for before a contract, and our legitimate interest in replying to you.', 'We do not sell your data.'] },
    {
      id: 'cookies',
      title: 'Cookies and tracking',
      body: [
        'This website sets no cookies and runs no analytics or advertising trackers. Fonts, images and videos come from this site itself.',
        ...(site.calUrl ? ['The booking calendar is provided by Cal.com, which may set its own cookies when it loads.'] : []),
        'If we add analytics or other tools, we will update this page first and ask for consent where the law requires it.',
      ],
    },
    { id: 'share', title: 'Who else sees it', body: ['The companies that provide our hosting and email, only to run those services: [list each provider and its region].'] },
    { id: 'transfers', title: 'Where it is processed', body: ['[Countries where data is processed, and the safeguard used for transfers.]'] },
    { id: 'keep', title: 'How long we keep it', body: ['[How long enquiries are kept before they are deleted.]'] },
    { id: 'rights', title: 'Your rights', body: ['You can ask to see, correct, delete or receive a copy of your data, or object to how we use it.', `Write to ${site.email}. If you are in the UK or EU you can also complain to your data protection authority.`] },
    { id: 'changes', title: 'Changes to this policy', body: ['When this page changes, the date at the top changes with it.'] },
  ] satisfies PolicySection[],
};

export const notFoundLinks = [
  { label: 'Work', text: 'Projects we have built', href: '/work' },
  { label: 'Services', text: 'Problems we solve', href: '/services' },
  { label: 'Lab', text: 'The people behind it', href: '/lab' },
  { label: 'Contact', text: 'Tell us what you need', href: '/contact' },
];
