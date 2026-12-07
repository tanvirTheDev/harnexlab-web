'use client';

import { useRef, type ReactNode } from 'react';

/**
 * C8 screen gallery. Base: native horizontal scroll with scroll-snap (swipe, trackpad, arrow keys on the focused track).
 * JS: visible prev/next buttons scroll one screen. Never auto-advances (reduced motion safe by design).
 */
export function Gallery({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const shot = el.querySelector<HTMLElement>('.c8-shot');
    const step = shot ? shot.offsetWidth + 20 : el.clientWidth * 0.8;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * step, behavior: reduce ? 'auto' : 'smooth' });
  };
  return (
    <section id="c8-gallery" className="cs-sec" aria-labelledby="c8-gallery-title">
      <div className="container">
        <div className="c8-head">
          <div>
            <p className="eyebrow">Gallery</p>
            <h2 id="c8-gallery-title" data-words>
              Screens
            </h2>
          </div>
          <div className="c8-nav">
            <button className="btn btn--glass btn--sm" type="button" aria-label="Previous screens" aria-controls="c8-track" onClick={() => go(-1)}>
              ←
            </button>
            <button className="btn btn--glass btn--sm" type="button" aria-label="Next screens" aria-controls="c8-track" onClick={() => go(1)}>
              →
            </button>
          </div>
        </div>
      </div>
      <div className="c8-track" id="c8-track" ref={track} tabIndex={0} role="group" aria-label="Screenshot gallery. Use arrow keys to scroll.">
        {children}
      </div>
    </section>
  );
}
