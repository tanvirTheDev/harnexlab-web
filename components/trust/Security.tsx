import { Breadcrumb, Button, LogoMark } from '@/components/ds';
import { CtaBand } from '@/components/lab/parts';
import { labCopy } from '@/content/lab';
import { site } from '@/content/site';
import { security as c } from '@/content/trust';
import { PrintButton } from './PrintButton';

/** /security (SE1–SE7): answer → where data lives → access → NDA → ownership → certifications → contact. */
export function Security() {
  const mail = `mailto:${site.email}?subject=${encodeURIComponent('Security question')}`;

  return (
    <div className="sec-page">
      <div className="container cs-crumbs">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Security' }]} />
      </div>

      <section className="sec-hero" aria-labelledby="sec-title">
        <div className="container sec-hero__grid">
          <div>
            <p className="eyebrow">Security</p>
            <h1 id="sec-title" data-words>
              {c.title}
            </h1>
            <p className="sec-answer">{c.answer}</p>
            <div className="sec-actions">
              <Button href={mail} className="neon-hover">
                Ask a security question
              </Button>
              <PrintButton />
            </div>
          </div>
          {/* Vault: three rings turn until their notches line up */}
          <div className="sec-vault tone-dark" aria-hidden="true">
            <span className="sec-vault__ring sec-vault__ring--1" />
            <span className="sec-vault__ring sec-vault__ring--2" />
            <span className="sec-vault__ring sec-vault__ring--3" />
            <span className="sec-vault__core">
              <LogoMark />
            </span>
            <span className="sec-vault__pin" />
          </div>
        </div>
      </section>

      <section className="sec-sec" aria-labelledby="sec-data-title">
        <div className="container">
          <p className="eyebrow">Storage</p>
          <h2 id="sec-data-title">Where does your data live?</h2>
          <div className="sec-table">
            <span className="sec-table__scan" aria-hidden="true" />
            <table>
              <thead>
                <tr>
                  <th scope="col">What</th>
                  <th scope="col">Where it is kept</th>
                  <th scope="col">Who provides it</th>
                </tr>
              </thead>
              <tbody>
                {c.data.map((r) => (
                  <tr key={r.what}>
                    <th scope="row">{r.what}</th>
                    <td data-label="Where">{r.where}</td>
                    <td data-label="Provider">{r.who}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="sec-sec sec-access tone-dark" aria-labelledby="sec-access-title">
        <div className="container">
          <p className="eyebrow">Access</p>
          <h2 id="sec-access-title">Who can reach it?</h2>
          <ul className="sec-doors" role="list">
            {c.access.map((a, i) => (
              <li key={a.title} className="sec-door">
                <span className="sec-door__n" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec-sec" aria-labelledby="sec-nda-title">
        <div className="container sec-nda">
          <div>
            <p className="eyebrow">NDA</p>
            <h2 id="sec-nda-title">Will you sign our NDA?</h2>
            <p className="sec-lead">Yes. We can sign one before you share anything sensitive.</p>
            <ol className="sec-steps" role="list">
              {c.nda.map((s, i) => (
                <li key={s.title}>
                  <span aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="sec-paper" aria-hidden="true">
            <p>Non-disclosure agreement</p>
            <i />
            <i />
            <i />
            <i />
            <span className="sec-paper__sign">
              <b />
              <em>Both sides sign</em>
            </span>
            <span className="sec-paper__stamp">NDA</span>
          </div>
        </div>
      </section>

      <section className="sec-sec sec-own" aria-labelledby="sec-own-title">
        <div className="container">
          <p className="eyebrow">Ownership</p>
          <h2 id="sec-own-title">Who owns what we build?</h2>
          <p className="sec-lead">You own 100%: code, data and prompts. No lock-in.</p>
          <ul className="sec-keys" role="list">
            {c.owned.map((o) => (
              <li key={o.title}>
                <div>
                  <h3>{o.title}</h3>
                  <p>{o.text}</p>
                </div>
                <div className="sec-track" aria-hidden="true">
                  <span>{site.name}</span>
                  <i className="sec-track__rail">
                    <b />
                  </i>
                  <span className="sec-track__you">You</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec-sec" aria-labelledby="sec-cert-title">
        <div className="container">
          <p className="eyebrow">Certifications</p>
          <h2 id="sec-cert-title">What are you certified for?</h2>
          <p className="sec-lead">We show a certificate only once we hold it. This is the actual status today.</p>
          <ul className="sec-certs" role="list">
            {c.certs.map((x) => (
              <li key={x.name}>
                <span className="sec-certs__ring" aria-hidden="true" />
                <h3>{x.name}</h3>
                <p>{x.status}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec-sec sec-contact" aria-labelledby="sec-contact-title">
        <div className="container">
          <p className="eyebrow">Contact</p>
          <h2 id="sec-contact-title">Found a problem or need a questionnaire filled in?</h2>
          <p className="sec-lead">
            Write to <a href={mail}>{site.email}</a> with “Security” in the subject. We answer within [__ h].
          </p>
        </div>
      </section>

      <div className="sec-noprint">
        <CtaBand id="sec-cta" title={labCopy.cta.before} keyword={labCopy.cta.keyword} />
      </div>
    </div>
  );
}
