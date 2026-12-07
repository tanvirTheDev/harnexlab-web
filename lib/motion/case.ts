import { $, $$, type Ctx } from './util';
import { register } from './registry';

/**
 * Case study motion (only runs when a case study is on the page).
 * M6: C1 hero media eases 1.1 → 1 with scroll (scrubbed), then hands transform back to CSS.
 * C7: desktop + motion-on → pinned split: feature text scrolls on the left, a sticky pane on the right cross-fades
 *     to the active feature's recording (opacity/transform only). Base stacked list stays for everyone else.
 * C1 video fades in over the poster once it is really playing (poster stays the LCP element).
 */
export function caseStudy({ gsap, ScrollTrigger, gate }: Ctx): void {
  const hero = $('#c1-hero');
  if (!hero) return;
  const undo: (() => void)[] = [];

  const vid = $<HTMLVideoElement>('.c1-video', hero);
  if (vid) {
    const on = () => vid.setAttribute('data-playing', '');
    vid.addEventListener('playing', on);
    undo.push(() => vid.removeEventListener('playing', on));
  }

  const mm = gsap.matchMedia();
  if (gate.pins) {
    mm.add('(min-width: 1024px)', () => {
      const media = $$('.c1-poster, .c1-video', hero); // inner layers scale; the rounded frame clips them
      const tw = media.length
        ? gsap.fromTo(media, { scale: 1.1 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } })
        : null;

      const wrap = $('#c7-features .c7-wrap');
      const feats = wrap ? $$('.c7-feature', wrap) : [];
      const panes = wrap ? $$('.c7-pane__item', wrap) : [];
      const sts: ScrollTrigger[] = [];
      if (wrap && feats.length > 1) {
        wrap.classList.add('is-pinned');
        const activate = (i: number) => {
          feats.forEach((f, k) => f.classList.toggle('is-on', k === i));
          panes.forEach((p, k) => p.classList.toggle('is-on', k === i));
        };
        activate(0);
        feats.forEach((f, i) =>
          sts.push(ScrollTrigger.create({ trigger: f, start: 'top 55%', end: 'bottom 55%', onEnter: () => activate(i), onEnterBack: () => activate(i) })),
        );
        ScrollTrigger.refresh();
      }
      return () => {
        tw?.scrollTrigger?.kill();
        tw?.kill();
        if (media.length) gsap.set(media, { clearProps: 'transform' });
        sts.forEach((s) => s.kill());
        wrap?.classList.remove('is-pinned');
        feats.forEach((f) => f.classList.remove('is-on'));
      };
    });
  }

  register(() => {
    mm.revert();
    undo.forEach((f) => f());
  });
}
