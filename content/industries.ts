/**
 * Industries (typed content, no CMS). Slugs and names come from the taxonomy tags, so related projects are automatic.
 * The wording is a DRAFT for the owner to review. It describes common problems and what we would build; it claims no
 * clients, results or compliance. Anything needing a fact stays [bracketed]. Answers are 40–60 words (AEO rule).
 */
import type { Faq } from './services';
import { industries as tags } from './taxonomy';

/** `service` is the slug of the service page that delivers the fix. */
export type IndustryProblem = { title: string; pain: string; fix: string; service: string };
export type Industry = {
  slug: string;
  name: string;
  /** Problem-led card title on the hub. */
  headline: string;
  answer: string;
  problems: IndustryProblem[];
  faq: Faq[];
};

type Draft = Omit<Industry, 'slug' | 'name' | 'faq'> & { question: string };

const p = (title: string, pain: string, fix: string, service: string): IndustryProblem => ({ title, pain, fix, service });

const drafts: Record<(typeof tags)[number]['slug'], Draft> = {
  healthcare: {
    headline: 'Staff spend the day on paperwork instead of patients',
    answer:
      'Harnexlab builds software and AI assistants for healthcare teams: intake, scheduling, records search and patient messaging. A person approves anything that touches care or money, access is limited by role, and you own the code and data. We start with one painful workflow and prove it before going wider.',
    problems: [
      p('Intake is typed twice', 'Forms arrive on paper or chat and someone re-enters them.', 'Digital intake that checks fields and files them once.', 'web-saas'),
      p('Phones never stop', 'The front desk answers the same booking questions all day.', 'An assistant that books and reminds, and hands over to staff when unsure.', 'ai-automation'),
      p('Records are hard to search', 'Finding one detail means opening many documents.', 'Search over your own documents that shows its source.', 'ai-automation'),
      p('Sensitive data is everywhere', 'Files sit in inboxes and personal drives.', 'Role-based access, audit logs and a hardened cloud setup.', 'cloud-security'),
    ],
    question: 'Do you handle patient data rules in our country?',
  },
  'manufacturing-garments': {
    headline: 'You find out about delays after the shipment date slips',
    answer:
      'Harnexlab builds production tracking, ERP modules and mobile tools for factories and garment makers. Line output, material stock and order status sit in one place, updated from the floor on a phone or tablet. Managers see trouble early, while there is still time to act on it.',
    problems: [
      p('Status lives in calls', 'Order progress is collected by phone and spreadsheet.', 'One order board from cutting to shipment.', 'enterprise-systems'),
      p('Floor data is on paper', 'Output is written down and typed in the next day.', 'A simple mobile entry screen that works on a weak network.', 'mobile-apps'),
      p('Materials run short', 'Fabric and trim shortages show up when a line stops.', 'Stock tracking with reorder alerts tied to orders.', 'enterprise-systems'),
      p('Buyer reports take days', 'Compliance and progress reports are built by hand.', 'Reports generated from live data and checked before sending.', 'ai-automation'),
    ],
    question: 'Can it work with our existing ERP?',
  },
  'real-estate': {
    headline: 'Leads go cold while agents chase details',
    answer:
      'Harnexlab builds listing platforms, CRM workflows and tenant apps for property businesses. Enquiries are captured and answered quickly, viewings are scheduled without back-and-forth, and documents stay attached to the right property. Your team spends its time with buyers and tenants, not moving information between tools.',
    problems: [
      p('Enquiries get lost', 'Messages arrive from portals, chat and email.', 'One inbox that records and assigns every lead.', 'enterprise-systems'),
      p('Replies are slow', 'Buyers ask simple questions after office hours.', 'An assistant that answers from your listings and books viewings.', 'ai-automation'),
      p('Listings go stale', 'Price and availability are edited in several places.', 'A single listing source that publishes to your site.', 'web-saas'),
      p('Tenants keep calling', 'Payments and repairs are tracked by hand.', 'A tenant app for requests, receipts and status.', 'mobile-apps'),
    ],
    question: 'Can you connect to property portals?',
  },
  fintech: {
    headline: 'Every new check makes onboarding slower',
    answer:
      'Harnexlab builds web and mobile products for fintech teams, with the controls money requires: clear permissions, audit trails, tests and human review on risky actions. We help you shorten onboarding and reconciliation without cutting corners, and hand over code your own engineers can maintain and audit.',
    problems: [
      p('Sign-up takes too long', 'Users drop off while documents are reviewed by hand.', 'Guided onboarding with automated document reading and review queues.', 'ai-automation'),
      p('Books do not match', 'Reconciliation across providers is a monthly scramble.', 'Automated matching that lists only the exceptions.', 'web-saas'),
      p('The app feels fragile', 'Releases are risky and bugs reach real money.', 'Tested releases, monitoring and a safe rollback path.', 'cloud-security'),
      p('Mobile is an afterthought', 'Customers manage money on phones that the product was not built for.', 'iOS and Android apps designed for short, secure sessions.', 'mobile-apps'),
    ],
    question: 'Which financial compliance standards do you work with?',
  },
  edtech: {
    headline: 'Teachers answer the same questions every week',
    answer:
      'Harnexlab builds learning platforms, mobile apps and study assistants for schools and edtech products. Course material becomes searchable, progress is visible, and routine questions are answered from your own content. Teachers stay in charge of grading and feedback, and learners get help when they need it.',
    problems: [
      p('Content is scattered', 'Lessons live in drives, chats and video links.', 'One platform for courses, files and progress.', 'web-saas'),
      p('Help arrives too late', 'Learners get stuck at night and give up.', 'A study assistant that answers from course material, with sources.', 'ai-automation'),
      p('Grading eats evenings', 'Routine marking takes hours.', 'Auto-checks for objective work, with teacher review for the rest.', 'ai-automation'),
      p('Phones are the classroom', 'The desktop site is painful on small screens.', 'An app that works on weak connections.', 'mobile-apps'),
    ],
    question: 'Can it connect to our current learning system?',
  },
  'retail-e-commerce': {
    headline: 'Orders grow and the manual work grows with them',
    answer:
      'Harnexlab builds online stores, order operations and support assistants for retail businesses. Stock, orders and customer messages stay in step across channels, routine questions answer themselves, and your team handles the exceptions. We improve the store you have or build a new one, and you own it.',
    problems: [
      p('Stock is never right', 'Store, warehouse and website disagree.', 'One stock record that every channel reads.', 'enterprise-systems'),
      p('Support repeats itself', '“Where is my order?” fills the inbox.', 'An assistant that checks order status and escalates real problems.', 'ai-automation'),
      p('The store is slow', 'Buyers leave before pages load, mostly on phones.', 'A fast storefront with a short checkout.', 'web-saas'),
      p('Reports are guesswork', 'Margins and best sellers are worked out by hand.', 'A daily dashboard built from real orders.', 'web-saas'),
    ],
    question: 'Can you work with our current store platform?',
  },
  logistics: {
    headline: 'Nobody knows where the shipment is without calling',
    answer:
      'Harnexlab builds dispatch dashboards, driver apps and tracking portals for logistics companies. Jobs are assigned in one place, proof of delivery arrives from the phone, and customers check status themselves. The goal is fewer calls, fewer disputes and a clear record of what happened on every job.',
    problems: [
      p('Dispatch runs on chat', 'Jobs are assigned in message threads and forgotten.', 'A dispatch board with owners and deadlines.', 'enterprise-systems'),
      p('Proof arrives late', 'Signed slips come back days later.', 'A driver app for photos, signatures and location, even offline.', 'mobile-apps'),
      p('Customers keep calling', 'Status updates depend on someone being free.', 'A tracking page and automatic updates.', 'web-saas'),
      p('Invoices lag behind', 'Billing waits for paperwork to be collected.', 'Delivery records that turn into invoices.', 'ai-automation'),
    ],
    question: 'Can you use data from our GPS devices?',
  },
  'blockchain-web3': {
    headline: 'The chain works, but users cannot get through the product',
    answer:
      'Harnexlab builds the product around blockchain systems: web and mobile interfaces, dashboards, indexing and admin tools. We focus on making actions understandable and safe for ordinary users, testing carefully before anything moves value, and saying plainly when a normal database would serve you better.',
    problems: [
      p('Wallet steps confuse people', 'Users abandon before their first action.', 'Plain-language flows that explain each step and its cost.', 'design'),
      p('Data is slow to read', 'Screens wait on the chain for every view.', 'Indexing and caching for fast dashboards.', 'web-saas'),
      p('Mistakes are permanent', 'One wrong transaction cannot be undone.', 'Simulation, confirmations and limits before signing.', 'cloud-security'),
      p('Teams run it by hand', 'Operations depend on scripts one person understands.', 'Admin tools with roles and logs.', 'enterprise-systems'),
    ],
    question: 'Do you audit smart contracts?',
  },
  'b2b-services': {
    headline: 'Your experts spend billable hours on admin',
    answer:
      'Harnexlab builds client portals, internal tools and AI assistants for agencies, consultancies and other service firms. Proposals, onboarding, reporting and follow-ups move with far less hand work, and your knowledge becomes searchable. People review what goes to a client, so quality stays yours while the busywork shrinks.',
    problems: [
      p('Proposals start from zero', 'Past work is hard to find and reuse.', 'Drafts assembled from your own approved material.', 'ai-automation'),
      p('Onboarding drags', 'New clients wait on emails and missing files.', 'A portal with a checklist, uploads and reminders.', 'web-saas'),
      p('Hours go untracked', 'Time and delivery are reconstructed at month end.', 'Project, time and billing in one system.', 'enterprise-systems'),
      p('Know-how walks out', 'Answers sit in a few people’s heads.', 'A searchable knowledge base with sources.', 'ai-automation'),
    ],
    question: 'Can you integrate with our CRM and accounting tools?',
  },
};

export const industryList: Industry[] = tags.map((tag) => {
  const { question, ...d } = drafts[tag.slug];
  return {
    ...tag,
    ...d,
    faq: [
      { q: question, a: '[A true, specific answer: what we support today and what we check first.]' },
      { q: 'Where do we start?', a: 'With one workflow that costs you the most time. A short Harness Sprint turns it into a written plan you keep.' },
      { q: 'Who owns the software and data?', a: 'You do: code, data and prompts. No lock-in.' },
    ],
  };
});

export const getIndustry = (slug: string) => industryList.find((i) => i.slug === slug);

export const industriesCopy = {
  eyebrow: 'Industries',
  title: 'Your industry, your bottleneck.',
  answer:
    'Harnexlab builds software and AI systems for healthcare, manufacturing, real estate, fintech, edtech, retail, logistics, Web3 and B2B service businesses. Each page names the problems we would expect to find, what we would build to fix them, and the related projects, so you can judge the fit quickly.',
  faq: [
    { q: 'My industry is not listed. Can you still help?', a: 'Often, yes. Tell us the workflow that hurts and we will say honestly whether we are a good fit.' },
    { q: 'Have you worked in my industry before?', a: 'Each industry page shows the projects tagged to it. Ask us on the call for the detail behind them.' },
    { q: 'Who will know our domain?', a: '[How you learn a new domain and who on the team has worked in it.]' },
  ] satisfies Faq[],
};
