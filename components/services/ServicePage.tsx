import Link from 'next/link';
import { Breadcrumb, Button, LogoMark } from '@/components/ds';
import { CtaBand } from '@/components/lab/parts';
import { cardFor } from '@/components/work/WorkListing';
import { labCopy } from '@/content/lab';
import { offersFor, services, type Service } from '@/content/services';
import { site } from '@/content/site';
import { projects } from '@/content/work';
import { FaqSection, MethodSteps } from './ServicesIndex';

/** /services/[service]: direct answer → problem → solution → how → related projects → price → FAQ → CTA. */
export function ServicePage({ s }: { s: Service }) {
  const offers = offersFor(s);
  const related = projects.filter((p) => p.category === s.slug).slice(0, 3);
  const others = services.filter((o) => o.slug !== s.slug);
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    description: s.answer,
    provider: { '@type': 'Organization', name: site.name },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="container cs-crumbs">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: s.name }]} />
      </div>

      <section className="sv-hero" aria-labelledby="sv-title">
        <div className="container sv-hero__grid">
          <div>
            <p className="eyebrow">Service</p>
            <h1 id="sv-title" data-words>
              {s.name}
            </h1>
            <p className="sv-answer">{s.answer}</p>
            <div className="sv-hero__actions">
              <Button href={site.ctaHref} className="neon-hover">
                {site.ctaLabel}
              </Button>
              {related.length > 0 && (
                <a className="btn btn--glass" href="#sv-work">
                  See related work
                </a>
              )}
            </div>
          </div>
          <div className="sv-orbit tone-dark">
            <span className="sv-orbit__ring" aria-hidden="true" />
            <span className="sv-orbit__core" aria-hidden="true">
              <LogoMark />
            </span>
            <ul className="sv-orbit__list" aria-label={`${s.name} covers`}>
              {offers.map((o) => (
                <li key={o.slug}>{o.name}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sv-sec sv-pain" aria-labelledby="sv-pain-title">
        <div className="container">
          <p className="eyebrow">The problem</p>
          <h2 id="sv-pain-title">{s.problem}</h2>
          <ul className="sv-notes" role="list">
            {s.pains.map((p) => (
              <li key={p}>
                <span aria-hidden="true">✕</span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sv-sec sv-sol" aria-labelledby="sv-sol-title">
        <div className="container">
          <p className="eyebrow">The solution</p>
          <h2 id="sv-sol-title">{s.solution}</h2>
          <ul className="sv-cards" role="list">
            {offers.map((o, i) => (
              <li key={o.slug} className="sv-card">
                <span className="sv-card__n" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3>
                  <Link href={`/work/${s.slug}/${o.slug}`} prefetch={false}>
                    {o.name}
                  </Link>
                </h3>
                <p>{o.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sv-sec sv-how tone-dark" aria-labelledby="sv-how-title">
        <div className="container">
          <p className="eyebrow">How we work</p>
          <h2 id="sv-how-title">How do we build it?</h2>
          <MethodSteps />
        </div>
      </section>

      {related.length > 0 && (
        <section className="sv-sec sv-work" id="sv-work" aria-labelledby="sv-work-title">
          <div className="container">
            <p className="eyebrow">Related work</p>
            <h2 id="sv-work-title">Projects in {s.name}</h2>
            <div className="workgrid">{related.map(cardFor)}</div>
            <p className="sv-work__all">
              <Link className="btn btn--glass" href={`/work/${s.slug}`} prefetch={false}>
                All {s.name} work →
              </Link>
            </p>
          </div>
        </section>
      )}

      <section className="sv-sec sv-price" aria-labelledby="sv-price-title">
        <div className="container sv-price__grid">
          <div>
            <p className="eyebrow">Price</p>
            <h2 id="sv-price-title">What does it cost to start?</h2>
            <ul className="sv-incl" role="list">
              <li>
                A short <Link href="/sprint">Harness Sprint</Link> to scope the problem
              </li>
              <li>A written plan you keep, whether or not we build it</li>
              <li>Code, data and prompts owned by you</li>
            </ul>
          </div>
          <div className="sv-tag-wrap">
            <div className="sv-ticket">
              <span className="sv-ticket__hole" aria-hidden="true" />
              <p className="sv-ticket__k">Starting from</p>
              <p className="sv-ticket__v">[Price]</p>
              <p className="sv-ticket__note">[What this price covers]</p>
              <Button href={site.ctaHref} className="neon-hover">
                {site.ctaLabel}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <FaqSection id="sv-faq" items={s.faq} />

      <nav className="sv-other" aria-label="Other services">
        <div className="container">
          <p className="eyebrow">Other services</p>
          <ul role="list">
            {others.map((o) => (
              <li key={o.slug}>
                <Link className="chip" href={`/services/${o.slug}`} prefetch={false}>
                  {o.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <CtaBand id="sv-cta" title={labCopy.cta.before} keyword={labCopy.cta.keyword} />
    </>
  );
}
