import type { Metadata } from 'next';
import Link from "next/link";
import { notFound } from "next/navigation";
import '@/styles/styleguide.css';
import {
  Badge, Breadcrumb, Button, ChipGroup, ChipRow, ConfidentialChip, FaqAccordion, FilterChipLink, FormSuccess,
  GlassCard, GlowStage, InfoCard, MemberCard, MobileMenu, ProjectCard, SelectField, SiteFooter, SiteHeader,
  SkillTagLink, SkillTags, StatsStrip, SubmitButton, TextAreaField, TextField, TrustBar, TrustChip, TurnstileSlot,
} from '@/components/ds';
import { ContactForm } from '@/components/ds/ContactForm';
import { ChipDemo, ModalDemos } from '@/components/styleguide/ClientDemos';
import { industries } from '@/content/taxonomy';

export const metadata: Metadata = { title: 'Styleguide', robots: { index: false, follow: false } };

const OFF = process.env.NODE_ENV === 'production' && process.env.STYLEGUIDE !== '1';

const S = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="state">
    <span className="state-label">{label}</span>
    {children}
  </div>
);

const sections = ['Button', 'Filter chip', 'Badge and chips', 'Glass cards', 'Stats', 'FAQ', 'Breadcrumb', 'Forms', 'Video modal', 'Header', 'Footer'];
const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, '-');

export default function Styleguide() {
  if (OFF) notFound();
  return (
    <main id="main" className="container sg" style={{ paddingBlockStart: 'calc(var(--header-h) + var(--space-8))', paddingBlockEnd: 'var(--space-8)' }}>
      <h1 style={{ fontSize: 'var(--h1-size)', lineHeight: 'var(--h1-height)' }}>Styleguide</h1>
      <p className="note">
        All 11 DS components in every state. Simulated states use the DS <code>.is-hover</code> / <code>.is-focus</code> / <code>.is-active</code> classes; live states work too, so Tab through. Staging only.
      </p>
      <nav aria-label="Styleguide sections">
        <ul className="sg-toc">
          {sections.map((s) => (
            <li key={s}><a href={`#${slug(s)}`}>{s}</a></li>
          ))}
        </ul>
      </nav>

      <section id="button" className="sg-section" aria-labelledby="h-button">
        <h2 className="sg-h2" id="h-button">Button</h2>
        <p className="note">Primary label is ink on orange (6.01:1). White would be 3.30:1 and fails AA (D5). Primary focus ring flips to white.</p>
        <h3 className="sg-h3">Primary</h3>
        <div className="row">
          <S label="Default"><Button>Book a Harness Sprint</Button></S>
          <S label="Hover"><Button className="is-hover" tabIndex={-1}>Book a Harness Sprint</Button></S>
          <S label="Focus"><Button className="is-focus" tabIndex={-1}>Book a Harness Sprint</Button></S>
          <S label="Active"><Button className="is-active" tabIndex={-1}>Book a Harness Sprint</Button></S>
          <S label="Disabled"><Button disabled>Book a Harness Sprint</Button></S>
        </div>
        <h3 className="sg-h3">Glass</h3>
        <div className="row">
          <S label="Default"><Button variant="glass">See our work</Button></S>
          <S label="Hover"><Button variant="glass" className="is-hover" tabIndex={-1}>See our work</Button></S>
          <S label="Focus"><Button variant="glass" className="is-focus" tabIndex={-1}>See our work</Button></S>
          <S label="Disabled"><Button variant="glass" disabled>See our work</Button></S>
        </div>
        <h3 className="sg-h3">Ghost, sizes, full width</h3>
        <div className="row">
          <S label="Ghost"><Button variant="ghost">Meet the Lab</Button></S>
          <S label="Ghost hover"><Button variant="ghost" className="is-hover" tabIndex={-1}>Meet the Lab</Button></S>
          <S label="Ghost disabled"><Button variant="ghost" disabled>Meet the Lab</Button></S>
          <S label="Small (44px)"><Button size="sm">Book a Harness Sprint</Button></S>
          <S label="Large"><Button size="lg">Book a Harness Sprint</Button></S>
        </div>
        <div style={{ maxInlineSize: 360 }}><Button full>Book a Harness Sprint</Button></div>
      </section>

      <section id="filter-chip" className="sg-section" aria-labelledby="h-chip">
        <h2 className="sg-h2" id="h-chip">Filter chip</h2>
        <p className="note">Active chip is the only chip with neon. JS-on uses <code>aria-pressed</code> buttons; JS-off uses real links.</p>
        <div className="row">
          <S label="Default"><button type="button" className="chip" aria-pressed="false">AI &amp; Automation</button></S>
          <S label="Hover"><button type="button" className="chip is-hover" aria-pressed="false" tabIndex={-1}>AI &amp; Automation</button></S>
          <S label="Focus"><button type="button" className="chip is-focus" aria-pressed="false" tabIndex={-1}>AI &amp; Automation</button></S>
          <S label="Active"><button type="button" className="chip" aria-pressed="true">AI &amp; Automation <span className="chip__count">6</span></button></S>
          <S label="Active hover"><button type="button" className="chip is-active is-hover" tabIndex={-1}>AI &amp; Automation</button></S>
          <S label="Disabled"><button type="button" className="chip" disabled>Design</button></S>
        </div>
        <h3 className="sg-h3">Interactive (toggle)</h3>
        <ChipDemo />
        <h3 className="sg-h3">Link chips (JS-off path)</h3>
        <ChipRow label="Category links">
          <FilterChipLink href="/work" active>All</FilterChipLink>
          <FilterChipLink href="/work/ai-automation">AI &amp; Automation</FilterChipLink>
          <FilterChipLink href="/work/web-saas">Web &amp; SaaS</FilterChipLink>
        </ChipRow>
      </section>

      <section id="badge-and-chips" className="sg-section" aria-labelledby="h-badge">
        <h2 className="sg-h2" id="h-badge">Badge and chips</h2>
        <h3 className="sg-h3">Trust bar</h3>
        <div className="row">
          <TrustBar><TrustChip>25 senior people</TrustChip><TrustChip>375+ combined years</TrustChip><TrustChip>35+ skills</TrustChip></TrustBar>
        </div>
        <p className="note">Clutch rating chip stays off until earned (data-clutch=&quot;earned&quot; switches it on).</p>
        <h3 className="sg-h3">Skill tags, confidential chip, partner badge</h3>
        <div className="row">
          <S label="Skill tags"><SkillTags tags={['[Skill]', '[Skill]', '[Skill]']} /></S>
          <S label="Link tag"><SkillTagLink href="/lab?skill=ai">AI</SkillTagLink></S>
          <S label="Link tag hover"><SkillTagLink href="/lab?skill=ai" className="is-hover">AI</SkillTagLink></S>
          <S label="Confidential"><ConfidentialChip /></S>
          <S label="Badge (earned only)"><Badge href="[issuer-url]" mark="cl">[Badge name]</Badge></S>
          <S label="Badge hover"><Badge href="[issuer-url]" mark="cl" className="is-hover">[Badge name]</Badge></S>
        </div>
      </section>

      <section id="glass-cards" className="sg-section" aria-labelledby="h-cards">
        <h2 className="sg-h2" id="h-cards">Glass cards</h2>
        <p className="note">Card grids never blur (R-M14). One shared glow layer sits behind the section. Placeholder portraits are abstract, never stock faces.</p>
        <GlowStage>
          <h3 className="sg-h3" style={{ marginBlockStart: 0 }}>Problem card</h3>
          <div className="grid">
            <GlassCard href="/services" title="[Problem name]" cta="See how">[One line on the problem and the outcome.]</GlassCard>
            <GlassCard href="/services" title="[Problem name, hover]" cta="See how" className="is-hover">[Hover state.]</GlassCard>
            <GlassCard href="/services" title="[Problem name, focus]" cta="See how" className="is-focus">[Focus state.]</GlassCard>
          </div>
          <h3 className="sg-h3">Member card</h3>
          <div className="grid">
            <MemberCard member={{ slug: '[member-slug]', name: '[Member name]', role: '[Role]', skills: ['[Skill]', '[Skill]', '[Skill]'], previewHint: 'Hover plays preview' }} />
            <MemberCard className="is-hover" member={{ slug: '[member-slug]', name: '[Member name]', role: '[Role]', skills: ['[Skill]', '[Skill]', '[Skill]'] }} />
          </div>
          <h3 className="sg-h3">Project card</h3>
          <div className="grid">
            <ProjectCard project={{ slug: '[project-slug]', title: '[Project name]', category: 'AI & Automation', industry: '[Industry]', result: '[__%]', resultLabel: 'reporting time cut' }} />
            <ProjectCard labelShown project={{ slug: '[project-slug]', title: '[Project name]', category: 'Web & SaaS', industry: '[Industry]', result: '[__%]', resultLabel: '[result]' }} className="is-hover" />
            <ProjectCard project={{ slug: '[project-slug]', title: '[Project name]', descriptor: 'a [country] [industry] company', category: 'Enterprise', industry: '[Industry]', result: '[__%]', resultLabel: '[result]', confidential: true }} />
          </div>
          <h3 className="sg-h3">Info row (the one blurred card)</h3>
          <InfoCard rows={[
            { label: 'Client', value: '[Client name]' }, { label: 'Category', value: <Link href="/work/ai-automation" prefetch={false}>AI &amp; Automation</Link> },
            { label: 'Industry', value: <a href="/industries/healthcare">Healthcare</a> }, { label: 'Country', value: '[Country]' },
            { label: 'Timeline', value: '[__ weeks]' }, { label: 'Services', value: '[Services]' }, { label: 'Live link', value: <a href="[live-url]" rel="noopener">[live-url]</a> },
          ]} />
        </GlowStage>
      </section>

      <section id="stats" className="sg-section" aria-labelledby="h-stats">
        <h2 className="sg-h2" id="h-stats">Stats</h2>
        <p className="note">Final values are always in the HTML. Count-up is motion-on only. Reserved width prevents layout shift. Only PRD numbers are used here.</p>
        <StatsStrip stats={[
          { value: '25', final: 25, label: 'people' }, { value: '15', final: 15, label: 'years each' },
          { value: '375+', final: 375, suffix: '+', label: 'combined years' }, { value: '35+', final: 35, suffix: '+', label: 'skills' },
        ]} />
        <h3 className="sg-h3">Measured result (case study)</h3>
        <StatsStrip measured label="Results" stats={[{ value: '[__%]', label: '[Metric name]', measure: '[How it was measured]' }, { value: '[__ h]', label: '[Metric name]', measure: '[How it was measured]' }]} />
      </section>

      <section id="faq" className="sg-section" aria-labelledby="h-faq">
        <h2 className="sg-h2" id="h-faq">FAQ</h2>
        <FaqAccordion items={[
          { q: 'How much does AI automation cost?', open: true, a: <p>[Direct answer with a real range and what drives it. <a href="/sprint">Harness Sprint</a>]</p> },
          { q: 'How long does it take?', a: <p>[Direct answer with specific durations.]</p> },
          { q: 'Do we own the code, data and prompts?', a: <p><strong>Yes, 100%.</strong> [Supporting line.]</p> },
        ]} />
      </section>

      <section id="breadcrumb" className="sg-section" aria-labelledby="h-bc">
        <h2 className="sg-h2" id="h-bc">Breadcrumb</h2>
        <p className="note">Crumb links keep a 44px hit area on coarse pointers (N5). Under 768px the middle crumbs collapse into a native <code>&lt;details&gt;</code>.</p>
        <Breadcrumb label="Breadcrumb, case study" items={[{ label: 'Home', href: '/' }, { label: 'Work', href: '/work' }, { label: 'AI & Automation', href: '/work/ai-automation' }, { label: '[Project name, long titles truncate with an ellipsis]' }]} />
        <p className="note" style={{ marginBlockStart: 16 }}>Two-level:</p>
        <Breadcrumb label="Breadcrumb, work" mobile={false} items={[{ label: 'Home', href: '/' }, { label: 'Work' }]} />
      </section>

      <section id="forms" className="sg-section" aria-labelledby="h-forms">
        <h2 className="sg-h2" id="h-forms">Forms</h2>
        <p className="note">Contact form CO3 is exactly 5 fields: name, email, company, problem, budget (R-M10). Input fill rgba(10,10,10,.55), 16px, min-height 48 (R-m18).</p>
        <h3 className="sg-h3">Every state</h3>
        <div className="form-card">
          <TextField id="sg-default" label="Default" required placeholder="[Your name]" />
          <TextField id="sg-hover" label="Hover" className="is-hover" placeholder="[Hover]" />
          <TextField id="sg-focus" label="Focus" className="is-focus" placeholder="[Focus]" />
          <TextField id="sg-success" label="Success" required defaultValue="founder@[company].com" success="Looks good" type="email" />
          <TextAreaField id="sg-error" label="Error" required defaultValue="x" error="Tell us a bit more: at least 20 characters." />
          <TextField id="sg-disabled" label="Disabled" disabled placeholder="[Unavailable]" />
          <ChipGroup name="sg-budget" legend="Budget range" required defaultValue="range-2" hint="Selected chip carries neon (active filter surface)." options={[
            { value: 'range-1', label: '[Range 1]' }, { value: 'range-2', label: '[Range 2]' }, { value: 'range-3', label: '[Range 3]' }, { value: 'range-4', label: '[Range 4], disabled', disabled: true },
          ]} />
          <ChipGroup name="sg-budget-err" legend="Budget range, error" required error="Pick a budget range." options={[{ value: 'a', label: '[Range 1]' }, { value: 'b', label: '[Range 2]' }]} />
          <TurnstileSlot />
        </div>
        <h3 className="sg-h3">Submit button</h3>
        <div className="row">
          <S label="Default"><SubmitButton>Send</SubmitButton></S>
          <S label="Hover"><SubmitButton className="is-hover" tabIndex={-1}>Send</SubmitButton></S>
          <S label="Focus"><SubmitButton className="is-focus" tabIndex={-1}>Send</SubmitButton></S>
          <S label="Disabled"><SubmitButton disabled>Sending…</SubmitButton></S>
        </div>
        <h3 className="sg-h3">Live contact form (validation + stub submit)</h3>
        <ContactForm sourcePage="/styleguide" />
        <h3 className="sg-h3">Success</h3>
        <FormSuccess><strong>Message sent.</strong> [Response-time expectation.] We&apos;ll reply to <strong>founder@[company].com</strong>.</FormSuccess>
        <h3 className="sg-h3">Select (W2 industry filter only)</h3>
        <div style={{ maxInlineSize: 360 }}>
          <SelectField id="sg-industry" label="Industry" options={[{ value: '', label: 'All industries' }, ...industries.map((i) => ({ value: i.slug, label: i.name }))]} />
          <SelectField id="sg-industry-d" label="Disabled" disabled options={[{ value: '', label: '[Unavailable]' }]} />
        </div>
      </section>

      <section id="video-modal" className="sg-section" aria-labelledby="h-modal">
        <h2 className="sg-h2" id="h-modal">Video modal</h2>
        <p className="note">Never autoplays with sound. Opens on click or Enter. Focus is trapped, Esc closes, focus returns to the trigger. Transcript text lives inside the modal. Try it.</p>
        <ModalDemos />
      </section>

      <section id="header" className="sg-section" aria-labelledby="h-header">
        <h2 className="sg-h2" id="h-header">Header</h2>
        <p className="note">Specimens are static here. Hide/reveal, the compact switch and the live mobile menu are wired in Step 3. Nav is <code>--text</code> in every state (R-B1).</p>
        <div className="sg-stage"><div className="sg-stage__bg" aria-hidden="true" /><SiteHeader navLabel="Primary, expanded specimen" current="/work" /><div className="sg-stage__content">Expanded (80px) over the brightest-backdrop test bed.</div></div>
        <div className="sg-stage"><div className="sg-stage__bg" aria-hidden="true" /><SiteHeader navLabel="Primary, compact specimen" compact /><div className="sg-stage__content">Compact (56px), mark only.</div></div>
        <div className="sg-stage"><SiteHeader navLabel="Primary, opaque specimen" opaque /><div className="sg-stage__content">Weak-device opaque fallback: no blur, identical layout.</div></div>
        <div className="sg-stage" style={{ maxInlineSize: 440 }}><MobileMenu preview /></div>
      </section>

      <section id="footer" className="sg-section" aria-labelledby="h-footer">
        <h2 className="sg-h2" id="h-footer">Footer</h2>
        <p className="note">Badge slot is off at launch and the deck button is hidden until a deck exists.</p>
        <SiteFooter labelSuffix=" (specimen)" />
      </section>
    </main>
  );
}
