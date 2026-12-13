import { Breadcrumb } from '@/components/ds';
import { privacy as c } from '@/content/trust';

/** /privacy-policy: plain legal text with a contents list, last-updated date and a data contact. */
export function Privacy() {
  const toc = (
    <ol>
      {c.sections.map((s) => (
        <li key={s.id}>
          <a href={`#${s.id}`}>{s.title}</a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <div className="pv-progress" aria-hidden="true">
        <i />
      </div>
      <div className="container cs-crumbs">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]} />
      </div>

      <header className="pv-head">
        <div className="container">
          <p className="eyebrow">Legal</p>
          <h1 data-words>{c.title}</h1>
          <p className="pv-intro">{c.intro}</p>
          <p className="pv-meta">
            <span>Last updated: {c.updated}</span>
            <span>{c.draft}</span>
          </p>
        </div>
      </header>

      <div className="container pv-grid">
        <aside className="pv-toc">
          <nav aria-label="Contents">
            <p>Contents</p>
            <div className="pv-toc__list">
              <span className="pv-toc__mark" aria-hidden="true" />
              {toc}
            </div>
          </nav>
        </aside>
        <div className="pv-body">
          <details className="pv-toc-m">
            <summary>Contents</summary>
            {toc}
          </details>
          {c.sections.map((s, i) => (
            <section key={s.id} id={s.id} className="pv-sec" aria-labelledby={`${s.id}-t`}>
              <span className="pv-sec__n" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="pv-sec__rule" aria-hidden="true" />
              <h2 id={`${s.id}-t`}>{s.title}</h2>
              {s.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
