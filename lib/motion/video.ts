import { $$ } from './util';
import { register } from './registry';

/**
 * M13. One page-wide controller for silent loop slots. ≤ 4 playing; pauses off-screen and in hidden tabs.
 * Sound videos never come through here. Reduced motion and Save-Data never start it (posters only).
 */
const MAX_PLAYING = 4;
export function videoOrchestrator(): void {
  const slots = $$<HTMLVideoElement>('[data-video-slot]');
  const playing = new Set<HTMLVideoElement>();
  const ratio = new Map<HTMLVideoElement, number>();
  const want = new Set<HTMLVideoElement>();
  const play = (v: HTMLVideoElement) => {
    if (playing.has(v) || playing.size >= MAX_PLAYING) return;
    playing.add(v);
    void v.play().catch(() => playing.delete(v));
  };
  const promote = () => {
    [...want].filter((v) => !playing.has(v)).sort((a, b) => (ratio.get(b) ?? 0) - (ratio.get(a) ?? 0)).forEach(play);
  };
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const v = e.target as HTMLVideoElement;
        ratio.set(v, e.intersectionRatio);
        if (e.isIntersecting && e.intersectionRatio >= 0.25) {
          want.add(v);
          play(v);
        } else {
          want.delete(v);
          if (playing.has(v)) {
            v.pause();
            playing.delete(v);
          }
        }
      }
      promote();
    },
    { rootMargin: '200px 0px', threshold: [0, 0.25, 0.75] },
  );
  slots.forEach((s) => io.observe(s));
  // Slots that arrive later (route change, filter swap, "Load more") join the same controller.
  const mo = new MutationObserver((muts) => {
    for (const m of muts)
      m.addedNodes.forEach((n) => {
        if (!(n instanceof HTMLElement)) return;
        (n.matches('[data-video-slot]') ? [n] : [...n.querySelectorAll<HTMLVideoElement>('[data-video-slot]')]).forEach((v) => io.observe(v));
      });
  });
  mo.observe(document.body, { childList: true, subtree: true });
  const onVis = () => {
    if (document.hidden) {
      playing.forEach((v) => v.pause());
      playing.clear();
    } else {
      want.forEach(play);
    }
  };
  document.addEventListener('visibilitychange', onVis);
  // Stacking deck (H4): a panel covered by the next one stops playing even though it is still "on screen".
  const onCover = (e: Event) => {
    const { video, covered } = (e as CustomEvent<{ video: HTMLVideoElement; covered: boolean }>).detail;
    if (covered) {
      want.delete(video);
      if (playing.has(video)) {
        video.pause();
        playing.delete(video);
      }
      promote();
    } else if ((ratio.get(video) ?? 0) >= 0.25) {
      want.add(video);
      play(video);
    }
  };
  window.addEventListener('hl:video-covered', onCover);
  register(() => {
    window.removeEventListener('hl:video-covered', onCover);
    io.disconnect();
    mo.disconnect();
    document.removeEventListener('visibilitychange', onVis);
    playing.forEach((v) => v.pause());
    playing.clear();
  });
}
