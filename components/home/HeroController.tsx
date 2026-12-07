'use client';

import { useEffect, useRef } from 'react';
import type { VideoAsset } from '@/content/media';
import { probeTier } from '@/lib/gl/tier';

type HeroState = { tier: number; reason: string; renderer?: string; fps?: number; dpr?: number; particles?: number; downgraded?: boolean };
declare global {
  interface Window {
    __hlHero?: HeroState;
  }
}

/**
 * Renders nothing. After window load + idle it picks a tier. Tier 1 stops here (poster + CSS glow,
 * nothing downloaded). Tiers 2/3 attach the video, then lazy-load the WebGL chunk (outside the first-load budget).
 */
/** `sources` come from the server (Hero) so the media manifest never ships to the browser. */
export function HeroController({ sources: heroSources }: { sources: VideoAsset['sources'] }) {
  const sourcesRef = useRef(heroSources); // server prop, fixed for the page's life
  useEffect(() => {
    const section = document.querySelector<HTMLElement>('[data-hero]');
    const mediaEl = section?.querySelector<HTMLElement>('[data-hero-media]');
    const video = mediaEl?.querySelector<HTMLVideoElement>('video');
    const canvas = mediaEl?.querySelector<HTMLCanvasElement>('canvas');
    const poster = mediaEl?.querySelector<HTMLImageElement>('img');
    if (!section || !mediaEl || !video || !canvas || !poster) return;

    let cancelled = false;
    let stop: (() => void) | undefined;

    const tierOne = (reason: string) => {
      const prev = window.__hlHero;
      window.__hlHero = { ...prev, tier: 1, reason, downgraded: !!prev && prev.tier > 1 };
      mediaEl.dataset.tier = '1';
      section.dataset.tier = '1';
      section.removeAttribute('data-gl');
      mediaEl.classList.remove('is-gl');
      video.pause();
      video.removeAttribute('src');
      video.querySelectorAll('source').forEach((s) => s.remove());
      video.load();
    };

    const attachVideo = () => {
      const sources: VideoAsset['sources'] = sourcesRef.current;
      for (const s of sources) {
        if (s.media && !matchMedia(s.media).matches) continue;
        if (video.canPlayType(s.type) === '') continue;
        const el = document.createElement('source');
        el.src = s.src;
        el.type = s.type;
        video.appendChild(el);
        break;
      }
      video.load();
      void video.play().catch(() => undefined); // autoplay blocked: poster stays, never broken
    };

    const run = async () => {
      if (cancelled || document.documentElement.classList.contains('reduced-mode')) return;
      const info = probeTier();
      window.__hlHero = { tier: info.tier, reason: info.reason, renderer: info.renderer };
      section.dataset.tier = String(info.tier);
      mediaEl.dataset.tier = String(info.tier);
      if (info.tier === 1) return;
      attachVideo();
      try {
        const { startHeroScene } = await import('@/lib/gl/hero-scene');
        if (cancelled) return;
        stop = startHeroScene({ tier: info.tier as 2 | 3, section, mediaEl, video, canvas, poster, onDowngrade: () => tierOne('too-slow') });
      } catch {
        tierOne('gl-failed');
      }
    };

    const schedule = () => {
      const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
      if (idle) idle(() => void run(), { timeout: 2500 });
      else setTimeout(() => void run(), 600);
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
