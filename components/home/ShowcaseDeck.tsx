'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { cx } from '@/components/ds/cx';

export type DeckProject = {
  slug: string;
  category: string;
  categoryName: string;
  title: string;
  result: string;
  poster: string;
  sources: { src: string; type: string }[];
};
export type DeckProps = { title: string; viewAll: { label: string; href: string }; projects: DeckProject[]; cats: { slug: string; label: string }[] };

/**
 * H4 "Work that speaks" as a stacking deck. Base (CSS only, every device, JS off): each project is a sticky panel,
 * so the next one scrolls up and lands on top of the previous. Motion layer (lib/motion/stack.ts, desktop, motion-on)
 * adds the depth: covered panels shrink, tilt back and dim, and their video pauses.
 * Chips: real links to /work/<category> (JS off); with JS they rebuild the deck in place (aria-live count).
 */
export function ShowcaseDeck({ title, viewAll, projects, cats }: DeckProps) {
  const [cat, setCat] = useState<string>('all');
  const deckRef = useRef<HTMLOListElement>(null);
  const first = useRef(true);
  const list = cat === 'all' ? projects : projects.filter((p) => p.category === cat);
  const total = list.length + 1; // + closing "all work" panel
  const pad = (n: number) => String(n).padStart(2, '0');

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    window.dispatchEvent(new CustomEvent('hl:stack-rebuilt', { detail: { container: deckRef.current } }));
  }, [cat]);

  const chip = (slug: string, label: string, href: string) => (
    <Link
      key={slug}
      href={href}
      prefetch={false}
      className={cx('chip', cat === slug && 'is-active neon-hover')}
      aria-current={cat === slug ? 'true' : undefined}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // new-tab clicks keep the real link
        e.preventDefault();
        setCat(slug);
      }}
    >
      {label}
    </Link>
  );

  return (
    <section id="h4-showcase" className="home-sec" aria-labelledby="h4-title">
      <div className="container">
        <div className="stk-head">
          <h2 id="h4-title" data-words>
            {title}
          </h2>
          <div className="chip-row" role="group" aria-label="Filter by category">
            {chip('all', 'All', '/work')}
            {cats.map((c) => chip(c.slug, c.label, `/work/${c.slug}`))}
          </div>
        </div>
        <p className="sr-only" aria-live="polite" role="status">
          Showing {list.length} {list.length === 1 ? 'project' : 'projects'}
        </p>
        <ol className="stk" id="h4-stack" ref={deckRef} key={cat} style={{ ['--n' as string]: total }}>
          {list.map((p, i) => {
            return (
              <li key={p.slug} className="stk-item" style={{ ['--i' as string]: i }}>
                <Link className="stk-card" href={`/work/${p.slug}`} prefetch={false}>
                  <span className="stk-progress" aria-hidden="true" style={{ ['--p' as string]: (i + 1) / total }} />
                  <span className="stk-media">
                    <video className="card-loop" muted loop playsInline preload="none" poster={p.poster} data-video-slot tabIndex={-1} aria-hidden="true">
                      {p.sources.map((s) => (
                        <source key={s.src} src={s.src} type={s.type} />
                      ))}
                    </video>
                  </span>
                  <span className="stk-info">
                    <span className="stk-count" aria-hidden="true">
                      <b>{pad(i + 1)}</b> / {pad(total)}
                    </span>
                    <span className="stk-cat">{p.categoryName}</span>
                    <span className="stk-title">{p.title}</span>
                    <span className="stk-result">{p.result}</span>
                    <span className="stk-cta">
                      View case study <span aria-hidden="true">↗</span>
                    </span>
                  </span>
                  <span className="stk-shade" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
          <li className="stk-item stk-item--end" style={{ ['--i' as string]: list.length }}>
            <Link className="stk-card stk-card--end" href={viewAll.href} prefetch={false}>
              <span className="stk-progress" aria-hidden="true" style={{ ['--p' as string]: 1 }} />
              <span className="stk-end__kicker">More where these came from</span>
              <span className="stk-end__title">
                {viewAll.label} <span aria-hidden="true">→</span>
              </span>
            </Link>
          </li>
        </ol>
      </div>
    </section>
  );
}
