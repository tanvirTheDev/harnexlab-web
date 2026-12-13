import Link from 'next/link';
import { Breadcrumb, Button, LogoMark } from '@/components/ds';
import { CtaBand } from '@/components/lab/parts';
import { FaqSection } from '@/components/services/ServicesIndex';
import { cardFor } from '@/components/work/WorkListing';
import { industriesCopy as c, industryList, type Industry } from '@/content/industries';
import { labCopy } from '@/content/lab';
import { getService } from '@/content/services';
import { site } from '@/content/site';
import { projects } from '@/content/work';

const count = (slug: string) => projects.filter((p) => p.industry === slug).length;
const nth = (i: number) => String(i + 1).padStart(2, '0');

/** /industries: head → nine problem-led cards → FAQ → CTA. */
export function IndustriesIndex() {
  return (
    <>
      <div className="container cs-crumbs">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Industries' }]} />
      </div>

      <section className="ind-head" aria-labelledby="ind-title">
        <div className="container">
          <p className="eyebrow">{c.eyebrow}</p>
          <h1 id="ind-title" data-words>
            {c.title}
          </h1>
          <p className="ind-answer">{c.answer}</p>
        </div>
      </section>

      <section className="ind-deck-sec" aria-label="All industries">
        <div className="container">
          <ul className="ind-deck" role="list">
            {industryList.map((ind, i) => (
              <li key={ind.slug}>
                <div className="ind-card">
                  <span className="ind-card__glow" aria-hidden="true" />
                  <p className="ind-card__k">
                    <span aria-hidden="true">{nth(i)}</span> {ind.name}
                  </p>
                  <h2>
                    <Link href={`/industries/${ind.slug}`} prefetch={false}>
                      {ind.headline}
                    </Link>
                  </h2>
                  <p className="ind-card__meta">
                    {count(ind.slug)} related {count(ind.slug) === 1 ? 'project' : 'projects'}
                    <span aria-hidden="true">↗</span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection id="ind-faq" items={c.faq} />
      <CtaBand id="ind-cta" title={labCopy.cta.before} keyword={labCopy.cta.keyword} secondary={{ label: 'See the work', href: '/work' }} />
    </>
  );
}

/** /industries/[industry]: direct answer + dial → problems and fixes → related projects → FAQ → CTA. */
export function IndustryPage({ ind }: { ind: Industry }) {
  const related = projects.filter((p) => p.industry === ind.slug).slice(0, 4);
  const at = industryList.findIndex((i) => i.slug === ind.slug);
  const step = 360 / industryList.length;

  return (
    <>
      <div className="container cs-crumbs">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Industries', href: '/industries' }, { label: ind.name }]} />
      </div>

      <section className="ind-hero" aria-labelledby="ind-title">
        <div className="container ind-hero__grid">
          <div>
            <p className="eyebrow">Industry</p>
            <h1 id="ind-title" data-words>
              {ind.name}
            </h1>
            <p className="ind-answer">{ind.answer}</p>
            <div className="ind-hero__actions">
              <Button href={site.ctaHref} className="neon-hover">
                {site.ctaLabel}
              </Button>
              <a className="btn btn--glass" href="#ind-problems">
                See the problems
              </a>
            </div>
          </div>

          {/* A dial that is also the switcher between industries */}
          <nav className="ind-dial tone-dark" aria-label="Choose an industry">
            <span className="ind-dial__needle" aria-hidden="true" style={{ rotate: `${at * step}deg` }}>
              <i />
            </span>
            <span className="ind-dial__core" aria-hidden="true">
              <LogoMark />
              <b>{ind.name}</b>
            </span>
            <ol role="list">
              {industryList.map((o, i) => (
                <li key={o.slug} style={{ '--a': `${i * step}deg` } as React.CSSProperties}>
                  <Link href={`/industries/${o.slug}`} prefetch={false} aria-current={i === at ? 'page' : undefined} aria-label={o.name} title={o.name}>
                    <span aria-hidden="true">{nth(i)}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      <section className="ind-sec ind-fixes" id="ind-problems" aria-labelledby="ind-fix-title">
        <div className="container">
          <p className="eyebrow">Problems and fixes</p>
          <h2 id="ind-fix-title">{ind.headline}</h2>
          <ol className="ind-pairs" role="list">
            {ind.problems.map((p) => {
              const s = getService(p.service)!;
              return (
                <li key={p.title} className="ind-pair">
                  <div className="ind-pain">
                    <p className="ind-k">The problem</p>
                    <h3>
                      <span className="ind-strike">{p.title}</span>
                    </h3>
                    <p>{p.pain}</p>
                  </div>
                  <span className="ind-link" aria-hidden="true">
                    <i />
                    <b>→</b>
                  </span>
                  <div className="ind-fix tone-dark">
                    <p className="ind-k">What we build</p>
                    <p className="ind-fix__t">{p.fix}</p>
                    <Link href={`/services/${s.slug}`} prefetch={false}>
                      {s.name} →
                    </Link>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {related.length > 0 && (
        <section className="ind-sec ind-work" aria-labelledby="ind-work-title">
          <div className="container">
            <p className="eyebrow">Related work</p>
            <h2 id="ind-work-title">Projects in {ind.name}</h2>
            <div className="workgrid">{related.map(cardFor)}</div>
            <p className="ind-work__all">
              <Link className="btn btn--glass" href={`/work?industry=${ind.slug}`} prefetch={false}>
                All {ind.name} work →
              </Link>
            </p>
          </div>
        </section>
      )}

      <FaqSection id="ind-faq" items={ind.faq} />
      <CtaBand id="ind-cta" title={labCopy.cta.before} keyword={labCopy.cta.keyword} />
    </>
  );
}
