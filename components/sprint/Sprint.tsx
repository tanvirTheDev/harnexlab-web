import { Breadcrumb, LogoMark } from '@/components/ds';
import { ContactForm } from '@/components/ds/ContactForm';
import { FaqSection } from '@/components/services/ServicesIndex';
import { site } from '@/content/site';
import { sprint as c } from '@/content/sprint';
import { FitCheck } from './FitCheck';

const RING = 'HARNESS SPRINT · OUR PROMISE · HARNESS SPRINT · OUR PROMISE ·';

/** /sprint, PRD order: who it is for → 5-day plan → what you get → price → guarantee → booking (+ FAQ). */
export function Sprint() {
  const bookMail = `mailto:${site.email}?subject=${encodeURIComponent('Book a Harness Sprint')}`;
  const whatsapp = site.whatsapp.startsWith('http') ? site.whatsapp : null;
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Harness Sprint',
    description: c.answer,
    provider: { '@type': 'Organization', name: site.name },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="container cs-crumbs">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Harness Sprint' }]} />
      </div>

      <section className="sp-hero" aria-labelledby="sp-title">
        <div className="container sp-hero__grid">
          <div>
            <p className="eyebrow">Harness Sprint</p>
            <h1 id="sp-title" data-words>
              {c.title}
            </h1>
            <p className="sp-answer">{c.answer}</p>
            <div className="sp-hero__actions">
              <a className="btn btn--primary neon-hover" href="#book">
                {site.ctaLabel}
              </a>
              <a className="btn btn--glass" href="#sp-plan">
                See the five days
              </a>
            </div>
          </div>

          {/* Five day tiles; motion stands them up and sends the mark hopping across */}
          <div className="sp-board tone-dark">
            <span className="sp-board__hop" aria-hidden="true">
              <LogoMark />
            </span>
            <ol className="sp-board__days" role="list">
              {c.days.map((d, i) => (
                <li key={d.name}>
                  <a href={`#day-${i + 1}`}>
                    <span>Day</span>
                    <b>{i + 1}</b>
                    <em>{d.name}</em>
                  </a>
                </li>
              ))}
            </ol>
            <p className="sp-board__out">
              <span aria-hidden="true">↳</span> A plan you keep
            </p>
          </div>
        </div>
      </section>

      <section className="sp-sec sp-who" aria-labelledby="sp-who-title">
        <div className="container">
          <p className="eyebrow">Who it is for</p>
          <h2 id="sp-who-title">Does this sound like you?</h2>
          <FitCheck items={c.fit} />
        </div>
      </section>

      <section className="sp-sec sp-plan tone-dark" id="sp-plan" aria-labelledby="sp-plan-title">
        <div className="container">
          <p className="eyebrow">The plan</p>
          <h2 id="sp-plan-title">What happens each day?</h2>
          <div className="sp-plan__grid">
            {/* Big day counter: only shown when motion can drive it */}
            <div className="sp-reel" aria-hidden="true">
              <div className="sp-reel__stick">
                <span className="sp-reel__k">Day</span>
                <span className="sp-reel__win">
                  <span className="sp-reel__strip">
                    {c.days.map((d, i) => (
                      <b key={d.name}>{i + 1}</b>
                    ))}
                  </span>
                </span>
                <span className="sp-reel__bars">
                  {c.days.map((d) => (
                    <i key={d.name} />
                  ))}
                </span>
              </div>
            </div>
            <ol className="sp-days" role="list">
              {c.days.map((d, i) => (
                <li key={d.name} id={`day-${i + 1}`} className="sp-day">
                  <span className="sp-day__dot" aria-hidden="true" />
                  <div className="sp-day__card">
                    <p className="sp-day__k">Day {i + 1}</p>
                    <h3>{d.name}</h3>
                    <p>{d.text}</p>
                    <p className="sp-day__out">
                      <span>You get</span> {d.out}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="sp-sec sp-get" aria-labelledby="sp-get-title">
        <div className="container">
          <p className="eyebrow">What you get</p>
          <h2 id="sp-get-title">Five things on your desk at the end</h2>
          <ul className="sp-sheets" role="list">
            {c.gets.map((g, i) => (
              <li key={g.title} className="sp-sheet">
                <span className="sp-sheet__n" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="sp-sheet__lines" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <h3>{g.title}</h3>
                <p>{g.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sp-sec sp-price" aria-labelledby="sp-price-title">
        <div className="container sp-price__grid">
          <div>
            <p className="eyebrow">Price</p>
            <h2 id="sp-price-title">What does the Sprint cost?</h2>
            <p className="sp-price__lead">One price for the whole Sprint, agreed before we start.</p>
          </div>
          <div className="sp-printer">
            <span className="sp-printer__slot" aria-hidden="true" />
            <div className="sp-printer__window">
              <div className="sp-receipt">
                <p className="sp-receipt__k">Harness Sprint</p>
                <ul role="list">
                  {c.price.lines.map((l) => (
                    <li key={l}>
                      <span aria-hidden="true">✓</span>
                      {l}
                    </li>
                  ))}
                </ul>
                <p className="sp-receipt__total">
                  <span>Total</span>
                  <b>{c.price.value}</b>
                </p>
                <p className="sp-receipt__terms">{c.price.terms}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sp-sec sp-guar tone-dark" aria-labelledby="sp-guar-title">
        <div className="container sp-guar__grid">
          <div className="sp-seal" aria-hidden="true">
            <span className="sp-seal__wave" />
            <span className="sp-seal__wave" />
            <div className="sp-seal__disc">
              <svg className="sp-seal__ring" viewBox="0 0 200 200" focusable="false">
                <defs>
                  <path id="sp-ring" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
                </defs>
                <text>
                  <textPath href="#sp-ring" textLength="500">
                    {RING}
                  </textPath>
                </text>
              </svg>
              <span className="sp-seal__mark">
                <LogoMark />
              </span>
            </div>
          </div>
          <div>
            <p className="eyebrow">Guarantee</p>
            <h2 id="sp-guar-title">Our promise to you</h2>
            <p className="sp-guar__promise">{c.guarantee.promise}</p>
            <ul className="sp-guar__points" role="list">
              {c.guarantee.points.map((p) => (
                <li key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sp-sec sp-book" id="book" aria-labelledby="sp-book-title">
        <div className="container sp-book__grid">
          <div className="sp-book__copy">
            <p className="eyebrow">Book</p>
            <h2 id="sp-book-title">
              Bring us the problem. We’ll start with <span className="kw">day one.</span>
            </h2>
            <p>Tell us what hurts. We reply within [__ h] and agree what the Sprint will take on.</p>
            <ul className="sp-reach" role="list">
              {site.calUrl && (
                <li>
                  <a href={site.calUrl}>Pick a time in the calendar</a>
                </li>
              )}
              <li>
                <a href={bookMail}>{site.email}</a>
              </li>
              <li>{whatsapp ? <a href={whatsapp}>Chat on WhatsApp</a> : 'WhatsApp: [WhatsApp number]'}</li>
            </ul>
          </div>
          <div className="ct-panel ct-write sp-book__form">
            <h3>Request a Sprint</h3>
            <ContactForm sourcePage="/sprint" />
          </div>
        </div>
      </section>

      <FaqSection id="sp-faq" items={c.faq} />
    </>
  );
}
