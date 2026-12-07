import Image from 'next/image';
import Link from 'next/link';
import { Fragment, type ReactNode } from 'react';
import { Breadcrumb, MemberCard, ProjectCard } from '@/components/ds';
import { cx } from '@/components/ds/cx';
import { nextProjects, type CaseStudy as CS, type SectionKey, type Treatment } from '@/content/case-studies';
import { team as homeTeam } from '@/content/home';
import { caseMedia, media, TEAM_PHOTOS, teamPhotos } from '@/content/media';
import { Film } from '@/components/lab/parts';
import { site } from '@/content/site';
import { categories, industries } from '@/content/taxonomy';
import type { MediaKey, Project } from '@/content/work';
import { MARK_BLACK_PATH, MARK_BOX, MARK_ORANGE_PATH } from '@/lib/brand/mark';
import { Gallery } from './Gallery';

/* ---------- media helpers ---------- */

function Loop({ k, className, priority }: { k: MediaKey; className?: string; priority?: boolean }) {
  const m = media[k];
  return (
    <video className={cx('cs-loop', className)} muted loop playsInline preload={priority ? 'metadata' : 'none'} poster={m.poster.src} data-video-slot tabIndex={-1} aria-hidden="true">
      {m.sources.map((s) => (
        <source key={s.src} src={s.src} type={s.type} />
      ))}
    </video>
  );
}

function StandIn({ label }: { label: string }) {
  return (
    <span className="cs-standin" role="img" aria-label={label}>
      <svg viewBox={`${MARK_BOX.x} ${MARK_BOX.y} ${MARK_BOX.w} ${MARK_BOX.h}`} aria-hidden="true" focusable="false">
        <path d={MARK_ORANGE_PATH} />
        <path d={MARK_BLACK_PATH} />
      </svg>
    </span>
  );
}

/** Media slot honouring the confidential treatment: show | blur (+ permission label) | replace (abstract stand-in) | hide. */
function Asset({ k, treatment = 'show', alt, loop = true }: { k: MediaKey; treatment?: Treatment; alt: string; loop?: boolean }) {
  if (treatment === 'hide') return null;
  if (treatment === 'replace') return <StandIn label="Abstract stand-in image (confidential project)" />;
  const m = media[k];
  if (treatment === 'blur')
    return (
      <span className="cs-blurred" role="img" aria-label="Confidential screen, blurred">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={m.poster.src} alt="" width={m.poster.width} height={m.poster.height} loading="lazy" decoding="async" />
        <span className="cs-conf-label">Confidential — shown with client permission</span>
      </span>
    );
  return loop ? (
    <span role="img" aria-label={alt} className="cs-asset">
      <Loop k={k} />
    </span>
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="cs-loop" src={m.poster.src} alt={alt} width={m.poster.width} height={m.poster.height} loading="lazy" decoding="async" />
  );
}

function Sec({ id, title, eyebrow, children, className, glow }: { id: string; title: string; eyebrow: string; children: ReactNode; className?: string; glow?: boolean }) {
  return (
    <section id={id} className={cx('cs-sec', className)} aria-labelledby={`${id}-title`}>
      {glow && <div className="glow" aria-hidden="true" />}
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={`${id}-title`} data-words>
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

/* ---------- C3–C14 ---------- */

const sections: Record<SectionKey, (cs: CS) => ReactNode> = {
  about: (cs) => (
    <Sec id="c3-about" eyebrow="About" title="About the project">
      <p className="cs-lead">{cs.about}</p>
    </Sec>
  ),
  problem: (cs) => (
    <Sec id="c4-problem" eyebrow="Before" title="The problem">
      <div className="cs-split">
        <div className="cs-split__txt">
          <p className="cs-lead">{cs.problem.text}</p>
          <p className="cs-loss">
            <span className="cs-loss__k">What it cost</span>{' '}
            {cs.problem.loss.split(' · ').map((seg, i) => (
              <Fragment key={i}>
                {i > 0 && <span className="cs-loss__sep"> · </span>}
                <span className="cs-loss__seg">{seg}</span>
              </Fragment>
            ))}
          </p>
        </div>
        {cs.problem.treatment !== 'hide' && (
          <figure className="cs-split__fig">
            <Asset k={cs.problem.media} treatment={cs.problem.treatment} alt="[Before-state image]" loop={false} />
          </figure>
        )}
      </div>
    </Sec>
  ),
  challenges: (cs) => (
    <Sec id="c5-challenges" eyebrow="Constraints" title="What made it hard">
      <ol className="cs-challenges">
        {cs.challenges.map((c, i) => (
          <li key={i}>
            <span className="cs-challenges__n" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            {c}
          </li>
        ))}
      </ol>
    </Sec>
  ),
  approach: (cs) => (
    <Sec id="c6-approach" eyebrow="Method" title="Carry → Harness → Hand over, applied here" glow>
      <div className="cs-split cs-split--wide">
        <ol className="cs-steps">
          {(
            [
              ['Carry', cs.approach.carry],
              ['Harness', cs.approach.harness],
              ['Hand over', cs.approach.handover],
            ] as const
          ).map(([t, d], i) => (
            <li key={t}>
              <span className="cs-steps__n" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
        <figure className="cs-split__fig cs-diagram">
          <span className="cs-diagram__art" role="img" aria-label={cs.approach.diagramAlt}>
            <span className="cs-node" data-step="0">[Sources]</span>
            <span className="cs-edge" aria-hidden="true" />
            <span className="cs-node cs-node--core" data-step="1">Harness</span>
            <span className="cs-edge" aria-hidden="true" />
            <span className="cs-node" data-step="2">[Outputs]</span>
          </span>
          <figcaption>{cs.approach.diagramText}</figcaption>
        </figure>
      </div>
    </Sec>
  ),
  features: (cs) => (
    <section id="c7-features" className="cs-sec" aria-labelledby="c7-features-title" data-features={cs.features.length}>
      <div className="container">
        <p className="eyebrow">Solution</p>
        <h2 id="c7-features-title" data-words>
          What we built
        </h2>
        <div className="c7-wrap">
          <div className="c7-list">
            {cs.features.map((f, i) => (
              <article className="c7-feature" key={i} data-feature={i}>
                <div className="c7-feature__txt">
                  <span className="c7-feature__n" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
                <div className="c7-feature__media">
                  <Asset k={f.media} treatment={f.treatment} alt={`[Screen recording: ${f.title}]`} />
                </div>
              </article>
            ))}
          </div>
          {/* Pinned-mode pane (desktop + motion-on only): one recording per feature, cross-faded by lib/motion/case.ts. */}
          <div className="c7-pane" aria-hidden="true">
            <div className="c7-pane__frame">
              {cs.features.map((f, i) => (
                <div className={cx('c7-pane__item', i === 0 && 'is-on')} key={i} data-pane={i}>
                  <Asset k={f.media} treatment={f.treatment} alt="" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  ),
  gallery: (cs) => {
    const shots = cs.gallery.filter((s) => s.treatment !== 'hide');
    if (!shots.length) return null;
    return (
      <Gallery>
        {shots.map((s, i) => (
          <figure className="c8-shot" key={i}>
            <span className="c8-device">
              <span className="c8-device__bar" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <Asset k={s.media} treatment={s.treatment} alt={s.alt} loop={false} />
            </span>
          </figure>
        ))}
      </Gallery>
    );
  },
  results: (cs) =>
    cs.metrics.length ? (
      <Sec id="c9-results" eyebrow="Outcomes" title="Measured results" className="sec-band">
        <div className={cx('cs-results', `cs-results--${Math.min(cs.metrics.length, 4)}`)}>
          {cs.metrics.map((m, i) => (
            <div className="metric" key={i}>
              <span className="num" data-final={m.final ?? m.value} data-prefix={m.prefix} data-suffix={m.suffix}>
                {m.value}
              </span>
              <div className="lbl">{m.label}</div>
              <div className="how">{m.how}</div>
            </div>
          ))}
        </div>
      </Sec>
    ) : null,
  stack: (cs) => (
    <Sec id="c10-stack" eyebrow="Stack" title="Built with">
      <ul className="cs-stack">
        {cs.stack.map((t, i) => (
          <li className="stackchip" key={i}>
            <span className="stackchip__in">{t}</span>
          </li>
        ))}
      </ul>
    </Sec>
  ),
  team: (cs) => (
    <Sec id="c11-team" eyebrow="Team" title="Who did the work" glow>
      <div className="cs-team">
        {cs.team.map((t) => {
          const m = homeTeam.members.find((x) => x.slug === t.slug);
          const img = TEAM_PHOTOS === 'stock' ? teamPhotos[t.slug] : undefined;
          return (
            <MemberCard
              key={t.slug}
              member={{
                slug: t.slug,
                name: img && m ? m.name : '[Member name]',
                role: t.role,
                skills: [],
                photo: img ? <Image className="card-member__img" src={img.src} alt="" width={img.width} height={img.height} sizes="(max-width: 767px) 45vw, 240px" /> : '[Photo]',
              }}
            />
          );
        })}
      </div>
    </Sec>
  ),
  voice: (cs) => {
    const v = cs.voice;
    if (!v) return null; // C12 absent: the page composes without it
    const quote = (
      <figure className="cs-quote">
        <blockquote>{v.quote}</blockquote>
        <figcaption>
          <strong>{v.name}</strong> {v.role}
        </figcaption>
      </figure>
    );
    const film = v.film && !cs.project.confidential ? v.film : undefined;
    const clip = caseMedia.clientVoice;
    return (
      <Sec id="c12-voice" eyebrow="Client voice" title="What the client says">
        {film ? (
          <div className="cs-voice">
            <Film
              id="c12"
              playLabel="Play interview"
              poster={clip.poster.src}
              posterAlt={clip.poster.alt}
              src={clip.sources[0]?.src}
              label={`Client interview · ${clip.durationSec} s · no sound`}
              title={`${v.name} on working with Harnexlab`}
              transcript={film.transcript}
            />
            {quote}
          </div>
        ) : (
          quote
        )}
      </Sec>
    );
  },
  next: (cs) => {
    const list = nextProjects(cs.project);
    return (
      <Sec id="c13-next" eyebrow="Keep going" title="More like this">
        {list.length > 0 && <div className="cs-next">{list.map(nextCard)}</div>}
        <p className="cs-next__all">
          <Link className="btn btn--glass" href="/work" prefetch={false}>
            View all work
          </Link>
        </p>
      </Sec>
    );
  },
  cta: () => (
    <section className="cs-sec cta-band" id="c14-cta" aria-labelledby="c14-title">
      <div className="glow" aria-hidden="true" />
      <div className="container">
        <h2 id="c14-title" data-words>
          Need something like this?
        </h2>
        <p className="cs-cta__sub">You own 100% of code, data and prompts. No lock-in.</p>
        <div className="cs-cta__row">
          <Link className="btn btn--primary neon-hover" href="/contact#book" prefetch={false}>
            Book a Harness Sprint
          </Link>
          <a className="cs-cta__mail" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>
      </div>
    </section>
  ),
};

/** Project card used by C13 and the member profile P5 (confidential variant respected). */
export function nextCard(p: Project) {
  const m = media[p.media];
  const industry = industries.find((i) => i.slug === p.industry)?.name;
  return (
    <ProjectCard
      key={p.slug}
      className="wcard"
      project={{
        slug: p.slug,
        title: p.title,
        category: categories.find((c) => c.slug === p.category)?.name ?? '',
        industry: p.confidential ? `a ${p.country} ${industry?.toLowerCase()} company` : industry,
        result: p.result,
        confidential: p.confidential,
        label: p.confidential ? 'Confidential — shown with client permission' : undefined,
        media:
          p.video && !p.confidential ? (
            <Loop k={p.media} className="card-loop" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="card-loop" src={m.poster.src} alt="" width={m.poster.width} height={m.poster.height} loading="lazy" decoding="async" />
          ),
      }}
    />
  );
}

/* ---------- page ---------- */

export function CaseStudy({ cs }: { cs: CS }) {
  const p = cs.project;
  const conf = !!p.confidential;
  const hero = media[p.media];
  const info: [string, ReactNode][] = [
    ['Client', cs.client],
    ['Category', <Link key="c" href={`/work/${p.category}`} prefetch={false}>{cs.categoryName}</Link>],
    ['Sub-category', <Link key="s" href={`/work/${p.category}/${p.sub}`} prefetch={false}>{cs.subName}</Link>],
    ['Industry', <Link key="i" href={`/work?industry=${p.industry}`} prefetch={false}>{cs.industryName}</Link>],
    ['Country', cs.country],
    ['Timeline', cs.timeline],
    ['Services', cs.services],
  ];
  if (cs.liveUrl && !conf) info.push(['Live', <a key="l" href={cs.liveUrl} rel="noopener" target="_blank">Live view ↗</a>]);

  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        name: p.title,
        about: cs.categoryName,
        genre: cs.subName,
        ...(conf || cs.client.startsWith('[') ? {} : { sourceOrganization: { '@type': 'Organization', name: cs.client } }), // client never leaks when confidential
        creator: { '@type': 'Organization', name: site.name },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
          { '@type': 'ListItem', position: 2, name: 'Work', item: '/work' },
          { '@type': 'ListItem', position: 3, name: cs.categoryName, item: `/work/${p.category}` },
          { '@type': 'ListItem', position: 4, name: p.title },
        ],
      },
    ],
  };

  return (
    <>
      <div className="container cs-crumbs">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Work', href: '/work' },
            { label: cs.categoryName, href: `/work/${p.category}` },
            { label: p.title },
          ]}
        />
      </div>

      {/* C1 · hero (position-locked) */}
      <section className="c1" id="c1-hero" aria-labelledby="c1-title" data-slug={p.slug}>
        <div className="glow" aria-hidden="true" />
        <div className="container">
          {conf && <span className="conf-chip">◍ Confidential project</span>}
          <h1 id="c1-title">{p.title}</h1>
          <p className="result">
            {cs.result.before}{' '}
            <span className="num" data-final={cs.result.final ?? cs.result.num} data-suffix={cs.result.suffix}>
              {cs.result.num}
            </span>
            {cs.result.after && ` ${cs.result.after}`}
          </p>
          {conf && <p className="c1-descriptor">For {cs.client}.</p>}
          <div className="c1-media">
            {conf ? (
              <StandIn label="Abstract project visual (confidential project)" />
            ) : (
              <>
                <Image className="c1-poster" src={hero.poster.src} alt="" width={hero.poster.width} height={hero.poster.height} priority sizes="(max-width: 1280px) 100vw, 1216px" />
                <Loop k={p.media} className="c1-video" priority />
              </>
            )}
          </div>
        </div>
      </section>

      {/* C2 · info row (position-locked) */}
      <section id="c2-info" aria-label="Project facts">
        <div className="container">
          <div className={cx('c2-grid', conf && 'c2-grid--solo')}>
            <dl className="inforow">
              {info.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            {!conf && <div className="logo-slot">[Client logo]</div>}
          </div>
        </div>
      </section>

      {cs.order.filter((k) => !cs.hidden.includes(k)).map((k) => (
        <Fragment key={k}>{sections[k](cs)}</Fragment>
      ))}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
    </>
  );
}
