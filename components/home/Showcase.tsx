'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ProjectCard } from '@/components/ds/GlassCard';
import { cx } from '@/components/ds/cx';
import { showcase } from '@/content/home';
import { media } from '@/content/media';
import { visibleCategories } from '@/content/taxonomy';

/**
 * H4. JS-off: chips are real links to /work/<category> and all six cards render.
 * JS-on: chips swap cards without a reload (aria-live count). The motion layer re-runs the card entrance on each swap.
 * Composition tiers follow the launch rules: 6 = 2 large + 4 · 5 = 1 large + 4 · 4 = 2×2 · 3 = row · 1–2 = centred row ≤ 560px.
 */
export function Showcase() {
  const [cat, setCat] = useState<string>('all');
  const gridRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const cats = useMemo(() => visibleCategories.filter((c) => showcase.projects.some((p) => p.category === c.slug)), []);
  const list = cat === 'all' ? showcase.projects : showcase.projects.filter((p) => p.category === cat);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    window.dispatchEvent(new CustomEvent('hl:cards-swapped', { detail: { container: gridRef.current } }));
  }, [cat]);

  const large = list.length === 6 ? 2 : list.length === 5 ? 1 : 0;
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
        <h2 id="h4-title" data-words>
          {showcase.title}
        </h2>
        <div className="chip-row" role="group" aria-label="Filter by category">
          {chip('all', 'All', '/work')}
          {cats.map((c) => chip(c.slug, c.shortName ?? c.name, `/work/${c.slug}`))}
        </div>
        <p className="sr-only" aria-live="polite" role="status">
          Showing {list.length} {list.length === 1 ? 'project' : 'projects'}
        </p>
        <div className="bento" id="h4-bento" data-count={list.length} ref={gridRef}>
          {list.map((p, i) => {
            const m = media[p.media];
            return (
              <ProjectCard
                key={p.slug}
                className={cx('pcard', i < large && 'pcard--lg')}
                project={{
                  slug: p.slug,
                  title: p.title,
                  category: p.categoryName,
                  result: p.result,
                  media: (
                    <video className="card-loop" muted loop playsInline preload="none" poster={m.poster.src} data-video-slot tabIndex={-1} aria-hidden="true">
                      {m.sources.map((s) => (
                        <source key={s.src} src={s.src} type={s.type} />
                      ))}
                    </video>
                  ),
                }}
              />
            );
          })}
        </div>
        <p>
          <Link className="btn btn--glass" href={showcase.viewAll.href} prefetch={false}>
            {showcase.viewAll.label}
          </Link>
        </p>
      </div>
    </section>
  );
}
