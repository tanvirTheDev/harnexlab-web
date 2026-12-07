import { register } from './registry';

const CARD = 'a.stk-card, a.card-project';
const CARD_MEDIA = '.stk-media, .card-project__media';
const NAME = 'case-hero';
const TIMEOUT = 2500;

/**
 * Resolves when the destination case study's hero (matching slug) is in the DOM, or after the timeout.
 * Polls with setTimeout: rAF callbacks do not run while a view transition holds rendering.
 */
function heroFor(slug: string): Promise<HTMLElement | null> {
  return new Promise((resolve) => {
    const t0 = performance.now();
    const look = () => {
      const hero = document.querySelector<HTMLElement>(`#c1-hero[data-slug="${CSS.escape(slug)}"] .c1-media`);
      if (hero) return resolve(hero);
      if (performance.now() - t0 > TIMEOUT) return resolve(null);
      setTimeout(look, 16);
    };
    look();
  });
}

/**
 * Wow 2 · Project card → case study morph (M9 shared element). Lives in the lazy motion chunk (zero first-load cost);
 * MotionBoot hands it the Next.js router's push.
 * Clicking a project card (home deck, /work grid, "Keep going") runs a same-document View Transition: the card's media
 * grows into the case study's C1 hero while the rest of the page cross-fades. Snapshots animate transform/opacity only.
 * Fallback: no View Transitions, reduced motion (motion never boots), modified clicks → the normal <Link> navigation.
 */
export function cardMorph(navigate: ((href: string) => void) | undefined): void {
  if (!navigate || typeof document.startViewTransition !== 'function') return;

  const onClick = (e: MouseEvent) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const a = (e.target as Element | null)?.closest<HTMLAnchorElement>(CARD);
    if (!a || (a.target && a.target !== '_self')) return;
    const url = new URL(a.href, location.href);
    const m = url.origin === location.origin ? /^\/work\/([^/]+)$/.exec(url.pathname) : null;
    const media = a.querySelector<HTMLElement>(CARD_MEDIA);
    if (!m || !media || url.pathname === location.pathname) return;

    // Take over from <Link> (stopPropagation keeps React from seeing the click at all).
    e.preventDefault();
    e.stopPropagation();
    const slug = m[1]!;
    const root = document.documentElement;
    media.style.viewTransitionName = NAME;
    root.classList.add('vt-morph');
    let dest: HTMLElement | null = null;
    const vt = document.startViewTransition(async () => {
      media.style.viewTransitionName = '';
      navigate(url.pathname + url.search + url.hash);
      dest = await heroFor(slug);
      if (dest) dest.style.viewTransitionName = NAME;
      const lenis = (window as unknown as { __hlLenis?: { scrollTo: (y: number, o: object) => void } }).__hlLenis;
      if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
    });
    vt.finished.finally(() => {
      if (dest) dest.style.viewTransitionName = '';
      root.classList.remove('vt-morph');
    });
  };

  window.addEventListener('click', onClick, true);
  register(() => window.removeEventListener('click', onClick, true));
}
