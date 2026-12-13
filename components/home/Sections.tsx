import Image from 'next/image';
import Link from 'next/link';
import { FaqAccordion, GlassCard, StatsStrip } from '@/components/ds';
import { culture, faq, finalCta, insights, method, ownership, solve, stats } from '@/content/home';
import { authorOf, posts } from '@/content/insights';
import { labCopy } from '@/content/lab';
import { coverOf } from '@/components/insights/parts';
import { labMedia } from '@/content/media';
import { Film } from '@/components/lab/parts';
import { site } from '@/content/site';
import { Button } from '@/components/ds';

/** H5. Final values are in the HTML; the motion layer counts up from them (motion-on only). */
export function StatsBand() {
  return (
    <section className="home-sec sec-band" id="h5-stats" aria-label="Company statistics">
      <div className="container">
        <StatsStrip stats={stats} label="Harnexlab in numbers" />
      </div>
    </section>
  );
}

/** H6. Glass cards, no per-card blur (R-M14), one shared glow behind the section. */
export function Problems() {
  return (
    <section id="h6-solve" className="home-sec" aria-labelledby="h6-title">
      <div className="glow" aria-hidden="true" />
      <div className="container">
        <p className="eyebrow">{solve.eyebrow}</p>
        <h2 id="h6-title" data-words>
          {solve.title}
        </h2>
        <div className="problems">
          {solve.cards.map((c, i) => (
            <GlassCard key={i} href={c.href} title={c.title} cta="See how">
              {c.body}
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

/** H7. Base = stacked static list (JS-off, reduced motion, mobile). Desktop + motion-on pins and lights the steps in turn. */
export function Method() {
  return (
    <section id="h7-method" className="home-sec" aria-labelledby="h7-title">
      <div className="container">
        <p className="eyebrow">{method.eyebrow}</p>
        <h2 id="h7-title" data-words>
          {method.title}
        </h2>
        <ol className="steps">
          {method.steps.map((s) => (
            <li key={s.n} className={s.terminal ? 'step terminal' : 'step'} data-step={s.n}>
              <div className="n">Step {s.n}</div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** H8. Static black-and-orange banner, always on. No box-shadow glow. */
export function Ownership() {
  return (
    <section className="banner" id="h8-ownership" aria-label="Ownership promise">
      <div className="container">
        <h2>{ownership.title}</h2>
        <p>{ownership.body}</p>
      </div>
    </section>
  );
}

/** H9. Bracketed placeholders until real office photos and the day video exist. */
/** Which Lab culture photos the home masonry shows (first one is the tall 4:5 tile). */
const CULTURE_PICKS = [6, 1, 4, 2, 0] as const;

export function Culture() {
  return (
    <section id="h9-culture" className="home-sec" aria-labelledby="h9-title">
      <div className="container">
        <p className="eyebrow">{culture.eyebrow}</p>
        <h2 id="h9-title">{culture.title}</h2>
        <div className="culture">
          <div className="masonry" id="h9-masonry">
            {CULTURE_PICKS.map((n, i) => {
              const ph = labMedia.culture[n];
              if (!ph) return null;
              return (
                <figure key={ph.src} className={i === 0 ? 'culture-ph tall' : 'culture-ph'}>
                  <Image src={ph.src} alt={ph.alt} fill sizes="(max-width: 599px) 50vw, (max-width: 899px) 33vw, 260px" />
                  {/* Hover caption repeats the alt text, so screen readers skip it. */}
                  <figcaption aria-hidden="true">{ph.alt}</figcaption>
                </figure>
              );
            })}
          </div>
          <div className="culture-film">
            <Film id="h9" poster={labMedia.dayFilm.poster.src} src={labMedia.dayFilm.sources[0]?.src} posterAlt="" label={labCopy.day.label} title={labCopy.day.title} transcript={labCopy.day.transcript} />
            <p className="note">{culture.caption}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** H12. Latest posts; the section is simply absent when there are none. */
export function Insights() {
  const latest = posts.slice(0, 3);
  if (latest.length === 0) return null;
  return (
    <section id="h12-insights" className="home-sec" aria-labelledby="h12-title">
      <div className="container">
        <p className="eyebrow">{insights.eyebrow}</p>
        <h2 id="h12-title" data-words>
          {insights.title}
        </h2>
        <div className="posts">
          {latest.map((p) => {
            const c = coverOf(p);
            return (
              <Link key={p.slug} className="post" href={`/insights/${p.slug}`} prefetch={false}>
                <div className="post__media">
                  <Image src={c.src} alt="" width={c.width} height={c.height} sizes="(max-width: 767px) 100vw, (max-width: 1279px) 33vw, 400px" />
                </div>
                <div className="post__body">
                  <strong>{p.title}</strong>
                  <div className="post__meta">
                    {authorOf(p).name} · {p.date}
                    {p.type === 'article' && ` · ${p.minutes}`}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** H13. Native <details>. FAQPage JSON-LD is emitted only for answers that are real (never for [bracketed] ones). */
export function HomeFaq() {
  const real = faq.items.filter((i) => !i.q.includes('[') && !i.a.includes('['));
  const ld = real.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: real.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
      }
    : null;
  return (
    <section className="home-sec sec-band" id="h13-faq" aria-labelledby="h13-title">
      <div className="container">
        <p className="eyebrow">{faq.eyebrow}</p>
        <h2 id="h13-title">{faq.title}</h2>
        <div className="faq-wrap">
          <FaqAccordion items={faq.items.map((i) => ({ q: i.q, a: <p>{i.a}</p> }))} />
        </div>
      </div>
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />}
    </section>
  );
}

/** H14. One shared glow layer; neon on the button only. Copy is fixed. */
export function FinalCta() {
  return (
    <section className="home-sec final-cta" id="h14-cta" aria-labelledby="h14-title">
      <div className="glow glow--cta" aria-hidden="true" />
      <div className="container">
        <h2 id="h14-title" data-words>
          {finalCta.before}
          <span className="kw">{finalCta.keyword}</span>
        </h2>
        <div className="actions">
          <Button href={site.ctaHref} className="neon-hover">
            {site.ctaLabel}
          </Button>
          <a className="mail-link" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>
      </div>
    </section>
  );
}
