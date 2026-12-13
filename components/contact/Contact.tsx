import { Breadcrumb, LogoMark } from '@/components/ds';
import { ContactForm } from '@/components/ds/ContactForm';
import { site } from '@/content/site';
import { MARK_BLACK_PATH, MARK_BOX, MARK_ORANGE_PATH } from '@/lib/brand/mark';
import { CopyEmail } from './CopyEmail';

/** What goes "in": each chip is pulled into the mark by lib/motion/contact.ts. Static and complete without motion. */
const COMPLEX = ['Spreadsheets', 'Approvals', 'Reports', 'Emails', 'Legacy tools'];

const STEPS = [
  { title: 'You tell us the problem', text: 'A few lines in the form, or a time in the calendar.' },
  { title: 'We reply within [__ h]', text: 'A person reads it and answers you.' },
  { title: 'We scope your Harness Sprint', text: 'A short call to agree what the sprint will take on.' },
];

/** /contact (PRD): booking calendar, 5-field form, WhatsApp, email, office address, founder. */
export function Contact() {
  const bookMail = `mailto:${site.email}?subject=${encodeURIComponent('Book a Harness Sprint')}`;
  const whatsapp = site.whatsapp.startsWith('http') ? site.whatsapp : null;

  return (
    <>
      <div className="container cs-crumbs">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />
      </div>

      <section className="ct-hero" aria-labelledby="ct-title">
        <div className="container ct-hero__grid">
          <div className="ct-hero__copy">
            <p className="eyebrow">Contact</p>
            <h1 id="ct-title" data-words>
              Big problem? Let’s make it <span className="kw">simple.</span>
            </h1>
            <p className="ct-hero__sub">Tell us the complex work. We’ll show you the simple, controlled version of it.</p>
            <div className="ct-hero__actions">
              <a className="btn btn--primary neon-hover" href="#book">
                {site.ctaLabel}
              </a>
              <a className="ct-link" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </div>
          </div>

          <div className="ct-lock tone-dark" aria-hidden="true">
            <span className="ct-lock__ring" />
            <span className="ct-lock__ring ct-lock__ring--2" />
            <div className="ct-lock__mark">
              <svg viewBox={`${MARK_BOX.x} ${MARK_BOX.y} ${MARK_BOX.w} ${MARK_BOX.h}`} focusable="false">
                <path className="ct-lock__orange" d={MARK_ORANGE_PATH} />
                <path className="ct-lock__arch" d={MARK_BLACK_PATH} />
              </svg>
            </div>
            {COMPLEX.map((t, i) => (
              <span key={t} className={`ct-bit ct-bit--${i + 1}`}>
                {t}
              </span>
            ))}
            <span className="ct-out">
              <i /> One simple system
            </span>
          </div>
        </div>
      </section>

      <section className="ct-book" id="book" aria-labelledby="ct-book-title">
        <div className="container">
          <p className="eyebrow">Book</p>
          <h2 id="ct-book-title">Pick a time, or write to us</h2>
          <div className="ct-book__grid">
            <div className="ct-panel ct-cal tone-dark">
              <h3>Book a call</h3>
              {site.calUrl ? (
                <iframe className="ct-cal__frame" src={site.calUrl} title="Booking calendar" loading="lazy" />
              ) : (
                <>
                  <div className="ct-cal__slot">
                    <div className="ct-cal__grid" aria-hidden="true">
                      {Array.from({ length: 35 }, (_, i) => (
                        <i key={i} />
                      ))}
                      <b className="ct-cal__pick" />
                    </div>
                    <p>[Cal.com booking calendar]</p>
                  </div>
                  <a className="btn btn--primary neon-hover" href={bookMail}>
                    Email us to pick a time
                  </a>
                </>
              )}
            </div>
            <div className="ct-panel ct-write">
              <h3>Send a message</h3>
              <ContactForm sourcePage="/contact" />
            </div>
          </div>
        </div>
      </section>

      <section className="ct-reach" aria-labelledby="ct-reach-title">
        <div className="container">
          <p className="eyebrow">Direct</p>
          <h2 id="ct-reach-title">Prefer to reach us directly?</h2>
          <ul className="ct-cards" role="list">
            <li className="ct-card">
              <h3>Email</h3>
              <p>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
              <CopyEmail email={site.email} />
            </li>
            <li className="ct-card">
              <h3>WhatsApp</h3>
              <p>{whatsapp ? <a href={whatsapp}>Chat with us</a> : '[WhatsApp number]'}</p>
            </li>
            <li className="ct-card">
              <h3>Office</h3>
              <address>
                {site.address.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </address>
            </li>
            <li className="ct-card ct-card--founder">
              <h3>Founder</h3>
              <span className="ct-face" aria-hidden="true">
                <LogoMark />
              </span>
              <p>
                <strong>{site.founder.name}</strong>
                <span>{site.founder.role}</span>
                <span>[Founder photo]</span>
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section className="ct-next" aria-labelledby="ct-next-title">
        <div className="container">
          <p className="eyebrow">Next</p>
          <h2 id="ct-next-title">What happens after you write</h2>
          <ol className="ct-steps">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <span className="ct-steps__n">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
            <span className="ct-steps__line" aria-hidden="true">
              <i />
            </span>
          </ol>
        </div>
      </section>
    </>
  );
}
