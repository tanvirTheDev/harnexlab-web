import Link from 'next/link';
import { Button, LogoMark } from '@/components/ds';
import { site } from '@/content/site';
import { notFoundLinks } from '@/content/trust';

/** 404: search the work, the main links and the booking button. No dead end. */
export function NotFound() {
  return (
    <section className="nf" aria-labelledby="nf-title">
      <div className="container">
        <div className="nf-art tone-dark" aria-hidden="true">
          {Array.from({ length: 14 }, (_, i) => (
            <i key={i} className="nf-bit" />
          ))}
          <b className="nf-d">4</b>
          <span className="nf-mark">
            <LogoMark />
          </span>
          <b className="nf-d">4</b>
        </div>

        <h1 id="nf-title">Page not found</h1>
        <p className="nf-sub">The page moved or never existed. Search our work, or pick a way back.</p>

        <form className="nf-search" action="/work" method="get" role="search">
          <label htmlFor="nf-q" className="sr-only">
            Search our work
          </label>
          <input id="nf-q" name="q" type="search" placeholder="Search our work" autoComplete="off" />
          <button type="submit" className="btn btn--primary">
            Search
          </button>
        </form>

        <ul className="nf-links" role="list">
          {notFoundLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} prefetch={false}>
                <strong>{l.label}</strong>
                <span>{l.text}</span>
                <b aria-hidden="true">↗</b>
              </Link>
            </li>
          ))}
        </ul>

        <p className="nf-book">
          <Button href={site.ctaHref} className="neon-hover">
            {site.ctaLabel}
          </Button>
          <Link className="btn btn--glass" href="/">
            Go to the homepage
          </Link>
        </p>
      </div>
    </section>
  );
}
