import { $, $$, type Ctx } from './util';
import { register } from './registry';

/**
 * H4 stacking deck depth (desktop ≥1024, motion-on). The CSS sticky stack already lands each panel on the last;
 * this scrubs the covered panel back into the deck: scale down, tilt away, dim (shade opacity), and pauses its video.
 * The landing panel's text rises in. Transform/opacity only (R-M12). Rebuilds when the category chips swap the deck.
 */
export function stackDeck({ gsap, ScrollTrigger, gate }: Ctx): void {
  if (!gate.pins) return;
  let kill: (() => void) | null = null;

  const build = () => {
    kill?.();
    const deck = $('#h4-stack');
    if (!deck) return;
    const items = $$('.stk-item', deck);
    const tweens: (gsap.core.Tween | gsap.core.Timeline)[] = [];
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      items.forEach((item, i) => {
        const card = $('.stk-card', item);
        const next = items[i + 1];
        if (!card) return;
        // text of each project rises in as its panel slides up
        const info = $$('.stk-info > *, .stk-end__kicker, .stk-end__title', item);
        if (i > 0 && info.length) {
          tweens.push(gsap.from(info, { y: 36, opacity: 0, ease: 'power2.out', stagger: 0.06, scrollTrigger: { trigger: item, start: 'top 95%', end: 'top 45%', scrub: 0.5 } }));
        }
        if (!next) return;
        const shade = $('.stk-shade', card);
        const video = $<HTMLVideoElement>('.card-loop', card);
        const depth = items.length - 1 - i; // older panels sink further
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: next, start: 'top bottom', end: 'top top+=160', scrub: 0.6,
            onUpdate: (st) => {
              const covered = st.progress > 0.85;
              if (video && video.dataset.covered !== String(covered)) {
                video.dataset.covered = String(covered);
                window.dispatchEvent(new CustomEvent('hl:video-covered', { detail: { video, covered } }));
              }
            },
          },
        });
        tl.to(card, { scale: 1 - Math.min(0.12, 0.05 + depth * 0.012), rotationX: -6, transformPerspective: 1400, y: -10, ease: 'none' }, 0);
        if (shade) tl.to(shade, { opacity: 0.62, ease: 'none' }, 0);
        tweens.push(tl);
      });
      return () => {
        tweens.forEach((t) => t.scrollTrigger?.kill());
        tweens.forEach((t) => t.kill());
        gsap.set($$('.stk-card, .stk-shade, .stk-info > *, .stk-end__kicker, .stk-end__title', deck), { clearProps: 'all' });
      };
    });
    kill = () => mm.revert();
    ScrollTrigger.refresh();
  };

  build();
  const onRebuild = () => requestAnimationFrame(build);
  window.addEventListener('hl:stack-rebuilt', onRebuild);
  register(() => {
    window.removeEventListener('hl:stack-rebuilt', onRebuild);
    kill?.();
  });
}
