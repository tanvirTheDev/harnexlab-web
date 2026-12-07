import Image from 'next/image';
import { Breadcrumb, SkillTags } from '@/components/ds';
import { nextCard } from '@/components/case/CaseStudy';
import { isReal, projectsFor, type Member } from '@/content/lab';
import { labMedia, TEAM_PHOTOS, teamPhotos } from '@/content/media';
import { site } from '@/content/site';
import { CtaBand, Film, Flags } from './parts';

/** /lab/[member-slug] — P1–P8 (page-structures §4). */
export function Profile({ m }: { m: Member }) {
  const img = TEAM_PHOTOS === 'stock' ? teamPhotos[m.slug] : undefined;
  const work = projectsFor(m.slug);
  const linkedin = isReal(m.linkedin) ? m.linkedin : undefined;

  // P7 · Person + BreadcrumbList. sameAs only when a real profile URL exists.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        name: m.name,
        jobTitle: m.role,
        url: `/lab/${m.slug}`,
        worksFor: { '@type': 'Organization', name: site.name },
        knowsAbout: m.skills,
        ...(img ? { image: img.src } : {}),
        ...(linkedin ? { sameAs: [linkedin] } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
          { '@type': 'ListItem', position: 2, name: 'Lab', item: '/lab' },
          { '@type': 'ListItem', position: 3, name: m.name },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container cs-crumbs">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Lab', href: '/lab' }, { label: m.name }]} />
      </div>

      {/* P1 · identity head */}
      <section className="lab-sec p1" id="p1-head" aria-labelledby="p1-title">
        <div className="glow" aria-hidden="true" />
        <div className="container profile-head">
          <div className="profile-head__photo">
            {img ? <Image src={img.src} alt={`${m.name}, ${m.role}`} width={img.width} height={img.height} sizes="(max-width: 767px) 320px, 320px" priority /> : <span>[HD photo]</span>}
          </div>
          <div className="profile-head__text">
            <p className="eyebrow">Harnexlab · The Lab</p>
            <h1 id="p1-title">{m.name}</h1>
            <p className="role-line">
              <strong>{m.role}</strong> · {m.years} years of experience
            </p>
            <div className="p1-flags">
              <span className="p1-flags__label">Clients in</span>
              <Flags countries={m.countries} lead="Client countries worked with" />
              <span className="p1-flags__names">{m.countries.map((c) => c.name).join(' · ')}</span>
            </div>
            <div className="p1-actions">
              {linkedin ? (
                <a className="btn btn--glass btn--sm" href={linkedin} rel="noopener me" target="_blank">
                  LinkedIn ↗
                </a>
              ) : (
                <span className="btn btn--glass btn--sm is-pending" aria-disabled="true" title="Profile link added before launch">
                  LinkedIn [url]
                </span>
              )}
              <a className="btn btn--ghost btn--sm" href="#p6-cta">
                Work with {m.firstName}&rsquo;s team →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* P2 · intro video (sound → explicit play; transcript on page) */}
      <section className="lab-sec" id="p2-video" aria-labelledby="p2-title">
        <div className="container lab-narrow">
          <p className="eyebrow">Intro</p>
          <h2 id="p2-title">In their own words</h2>
          <Film
            id="p2"
            poster={labMedia.dayPoster.src}
            posterAlt=""
            label={`[${m.firstName}'s intro, 30–60 s · sound, subtitles on]`}
            title={`${m.name}: intro`}
            transcript={m.intro?.transcript ?? `[Full transcript of ${m.firstName}'s intro video.]`}
            src={m.intro?.src}
            captions={m.intro?.captions}
            portrait={img}
          />
        </div>
      </section>

      {/* P3 · bio + P4 · skills & certifications */}
      <section className="lab-sec" id="p3-bio" aria-labelledby="p3-title">
        <div className="container p3-grid">
          <div>
            <p className="eyebrow">Background</p>
            <h2 id="p3-title">Bio</h2>
            {m.bio.map((b, i) => (
              <p key={i} className="p3-text">
                {b}
              </p>
            ))}
          </div>
          <div id="p4-skills" aria-labelledby="p4-title" role="region">
            <p className="eyebrow">Expertise</p>
            <h2 id="p4-title">Skills &amp; certifications</h2>
            <div className="p4-tags">
              <SkillTags tags={m.skills} />
            </div>
            <ul className="certs" role="list">
              {m.certs.map((c, i) => (
                <li key={i} className="cert">
                  <span className="cert__name">{c.name}</span>
                  <span className="cert__meta">
                    {c.issuer} · {c.year}
                  </span>
                  {c.status === 'in-progress' && <span className="cert__badge">In progress</span>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* P5 · projects worked on (hidden when none; confidential variant kept by the shared card) */}
      {work.length > 0 && (
        <section className="lab-sec" id="p5-projects" aria-labelledby="p5-title">
          <div className="container">
            <p className="eyebrow">Work</p>
            <h2 id="p5-title">Projects {m.firstName} worked on</h2>
            <div className="p5-grid">{work.map((p) => nextCard(p))}</div>
          </div>
        </section>
      )}

      {/* P6 · CTA */}
      <CtaBand id="p6-cta" title={`Work with ${m.firstName}'s team`} secondary={{ label: 'Meet the rest of the Lab', href: '/lab' }} />
    </>
  );
}
