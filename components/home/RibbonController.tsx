'use client';

import { useEffect } from 'react';
import { probeTier } from '@/lib/gl/tier';

/** Renders nothing. After load + idle: tier 1 keeps the CSS fallback; tiers 2/3 lazy-load the ribbon shader. */
export function RibbonController() {
  useEffect(() => {
    const section = document.querySelector<HTMLElement>('[data-hero2]');
    const mediaEl = section?.querySelector<HTMLElement>('[data-hero2-media]');
    const canvas = mediaEl?.querySelector<HTMLCanvasElement>('canvas');
    if (!section || !mediaEl || !canvas) return;
    let cancelled = false;
    let stop: (() => void) | undefined;
    const tierOne = () => {
      section.removeAttribute('data-gl');
      mediaEl.classList.remove('is-gl');
    };
    const run = async () => {
      if (cancelled || document.documentElement.classList.contains('reduced-mode')) return;
      const info = probeTier();
      window.__hlHero = { tier: info.tier, reason: info.reason, renderer: info.renderer };
      if (info.tier === 1) return;
      try {
        const { startRibbonScene } = await import('@/lib/gl/ribbon-scene');
        if (cancelled) return;
        stop = startRibbonScene({ tier: info.tier as 2 | 3, section, mediaEl, canvas, onDowngrade: tierOne });
      } catch {
        tierOne();
      }
    };
    const schedule = () => {
      const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
      if (idle) idle(() => void run(), { timeout: 2000 });
      else setTimeout(() => void run(), 500);
    };
    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener('load', schedule);
      stop?.();
    };
  }, []);
  return null;
}
