import Image from 'next/image';
import Link from 'next/link';
import { Breadcrumb, FaqAccordion } from '@/components/ds';
import { CtaBand } from '@/components/lab/parts';
import { labCopy } from '@/content/lab';
import { media } from '@/content/media';
import { offersFor, services, servicesCopy as c, type Faq } from '@/content/services';
import { projects } from '@/content/work';

/** The still that stands for a service: the poster of its first project. */
export function serviceStill(slug: string) {
  const p = projects.find((x) => x.category === slug) ?? projects[0]!;
  return media[p.media].poster;
}

export function FaqSection({ id, items, title = 'Questions, answered' }: { id: string; items: Faq[]; title?: string }) {
  const real = items.filter((f) => !f.a.startsWith('['));
  const ld = real.length > 0 && {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: real.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return (
    <section className="sv-sec sv-faq" id={id} aria-labelledby={`${id}-title`}>
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}
      <div className="container">
        <p className="eyebrow">FAQ</p>
        <h2 id={`${id}-title`}>{title}</h2>
        <FaqAccordion items={items} />
      </div>
    </section>
  );
}

/** /services: head → problem-led rows → method strip → FAQ → CTA. */
export function ServicesIndex() {
  return (
    <>
      <div className="container cs-crumbs">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Services' }]} />
      </div>

      <section className="sv-head" aria-labelledby="sv-title">
        <div className="container">
          <p className="eyebrow">{c.eyebrow}</p>
          <h1 id="sv-title" data-words>
            {c.title}
          </h1>
          <p className="sv-answer">{c.answer}</p>
        </div>
      </section>

      <section className="sv-list-sec" aria-label="Services by problem">
        <div className="container">
          <ul className="sv-rows" role="list">
            {services.map((s, i) => {
              const still = serviceStill(s.slug);
              return (
                <li key={s.slug} className="sv-row">
                  <span className="sv-row__line" aria-hidden="true" />
                  <span className="sv-row__n" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="sv-row__main">
                    <p className="sv-tag">{s.name}</p>
                    <h2>
                      <Link className="sv-row__link" href={`/services/${s.slug}`} prefetch={false}>
                        {s.problem}
                      </Link>
                    </h2>
                    <p>{s.solution}</p>
                    <ul className="sv-mini" aria-label={`${s.name} covers`}>
                      {offersFor(s).map((o) => (
                        <li key={o.slug}>{o.name}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="sv-row__thumb">
                    <Image src={still.src} alt="" width={still.width} height={still.height} sizes="(max-width: 767px) 100vw, 420px" />
                  </div>
                  <span className="sv-row__go" aria-hidden="true">
                    ↗
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="sv-sec sv-how tone-dark" aria-labelledby="sv-how-title">
        <div className="container">
          <p className="eyebrow">How we work</p>
          <h2 id="sv-how-title">Carry. Harness. Hand over.</h2>
          <MethodSteps />
        </div>
      </section>

      <FaqSection id="sv-faq" items={c.faq} />
      <CtaBand id="sv-cta" title={labCopy.cta.before} keyword={labCopy.cta.keyword} secondary={{ label: 'See the work', href: '/work' }} />
    </>
  );
}

export function MethodSteps() {
  return (
    <ol className="sv-steps">
      {c.method.map((m, i) => (
        <li key={m.title}>
          <span className="sv-steps__n" aria-hidden="true">
            {i + 1}
          </span>
          <h3>{m.title}</h3>
          <p>{m.text}</p>
        </li>
      ))}
      <span className="sv-steps__line" aria-hidden="true">
        <i />
        <b />
      </span>
    </ol>
  );
}
