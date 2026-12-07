import Link from 'next/link';
import { Breadcrumb } from '@/components/ds';
import { filterMembers, labCopy, members, skillGroups } from '@/content/lab';
import { labMedia } from '@/content/media';
import { CareersForm } from './CareersForm';
import { CultureGallery } from './CultureGallery';
import { CtaBand, Film, LabMemberCard } from './parts';

/** /lab — L1–L7 (page-structures §4). The skill filter is URL state (?skill=ai): server-filtered, so it works with JS off. */
export function Lab({ skill }: { skill?: string }) {
  const { active, list } = filterMembers(skill);
  const count = (s: string) => members.filter((m) => m.groups.includes(s as never)).length;
  const c = labCopy;

  return (
    <>
      <div className="container cs-crumbs">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Lab' }]} />
      </div>

      {/* L1 · team hero. Photo = LCP (priority); 21:9 desktop, 16:9 phones. */}
      <section className="l1" id="l1-hero" aria-labelledby="l1-title">
        <div className="glow" aria-hidden="true" />
        <div className="container">
          <p className="eyebrow">{c.hero.eyebrow}</p>
          <h1 id="l1-title" className="l1__title">
            {c.hero.title}
          </h1>
          <p className="l1__sub">{c.hero.sub}</p>
          <picture className="l1__media">
            <source media="(max-width: 767px)" srcSet={labMedia.heroMobile.src} type="image/avif" />
            <img src={labMedia.hero.src} alt={labMedia.hero.alt} width={labMedia.hero.width} height={labMedia.hero.height} fetchPriority="high" decoding="async" />
          </picture>
        </div>
      </section>

      {/* L2 · member grid + skill filter */}
      <section className="lab-sec" id="l2-members" aria-labelledby="l2-title">
        <div className="container">
          <div className="l2-head">
            <div>
              <p className="eyebrow">{c.members.eyebrow}</p>
              <h2 id="l2-title">{c.members.title}</h2>
            </div>
            <p className="l2-count" aria-live="polite">
              <strong>{list.length}</strong> of {members.length} people
            </p>
          </div>
          <div className="chip-row l2-chips" role="group" aria-label="Filter by skill">
            <Link className="chip" href="/lab#l2-members" scroll={false} prefetch={false} aria-current={!active ? 'true' : undefined}>
              All <span className="chip__count">{members.length}</span>
            </Link>
            {skillGroups.map((g) => (
              <Link key={g.slug} className="chip" href={`/lab?skill=${g.slug}#l2-members`} scroll={false} prefetch={false} aria-current={active === g.slug ? 'true' : undefined}>
                {g.name} <span className="chip__count">{count(g.slug)}</span>
              </Link>
            ))}
          </div>
          <ul className="lab-grid" role="list">
            {list.map((m, i) => (
              <li key={m.slug}>
                <LabMemberCard m={m} priority={i < 4 && !active} />
              </li>
            ))}
            {!active && (
              <li className="join-tile-wrap">
                <a className="glass-card join-tile" href="#l6-careers">
                  <span className="join-tile__n" aria-hidden="true">
                    26
                  </span>
                  <span className="join-tile__text">
                    <strong>Could you be number 26?</strong>
                    <span>Senior and curious? We&rsquo;re always glad to meet people who like hard problems.</span>
                    <span className="join-tile__cta">
                      Work with us <span aria-hidden="true">↓</span>
                    </span>
                  </span>
                </a>
              </li>
            )}
          </ul>
        </div>
      </section>

      {/* L3 · culture gallery → lightbox */}
      <section className="lab-sec" id="l3-culture" aria-labelledby="l3-title">
        <div className="glow" aria-hidden="true" />
        <div className="container">
          <p className="eyebrow">{c.culture.eyebrow}</p>
          <h2 id="l3-title">{c.culture.title}</h2>
          <CultureGallery photos={labMedia.culture} />
        </div>
      </section>

      {/* L4 · "A day at Harnexlab" (sound → explicit play only) */}
      <section className="lab-sec" id="l4-day-video" aria-labelledby="l4-title">
        <div className="container lab-narrow">
          <p className="eyebrow">{c.day.eyebrow}</p>
          <h2 id="l4-title">{c.day.title}</h2>
          <Film id="l4" poster={labMedia.dayFilm.poster.src} src={labMedia.dayFilm.sources[0]?.src} posterAlt="" label={c.day.label} title={c.day.title} transcript={c.day.transcript} />
        </div>
      </section>

      {/* L5 · values */}
      <section className="lab-sec" id="l5-values" aria-labelledby="l5-title">
        <div className="container">
          <p className="eyebrow">{c.values.eyebrow}</p>
          <h2 id="l5-title">{c.values.title}</h2>
          <ol className="values" role="list">
            {c.values.items.map((v, i) => (
              <li key={i} className="glass-card value">
                <span className="value__n" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* L6 · careers */}
      <section className="lab-sec" id="l6-careers" aria-labelledby="l6-title">
        <div className="container l6-wrap">
          <div>
            <p className="eyebrow">{c.careers.eyebrow}</p>
            <h2 id="l6-title">{c.careers.title}</h2>
            <p className="l6-sub">{c.careers.sub}</p>
          </div>
          <CareersForm success={c.careers.success} />
        </div>
      </section>

      {/* L7 · terminal CTA */}
      <CtaBand id="l7-cta" title={c.cta.before} keyword={c.cta.keyword} secondary={c.cta.sprint} />
    </>
  );
}
