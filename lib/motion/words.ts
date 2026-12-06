import { $, $$, type Ctx } from './util';
import { register } from './registry';

/** M2. Words rise. Every split reverts on complete so the DOM ends as the original text node. */
export function wordsRise({ gsap, SplitText, ScrollTrigger }: Ctx): void {
  const splits: { revert: () => void }[] = [];
  const run = (el: HTMLElement, o: { y: number; duration: number; stagger: number; delay: number; trigger?: boolean }) => {
    const split = new SplitText(el, { type: 'words', wordsClass: 'w-rise' });
    splits.push(split);
    const tween = gsap.from(split.words, {
      y: o.y,
      opacity: 0,
      duration: o.duration,
      ease: 'power3.out',
      stagger: o.stagger,
      delay: o.delay,
      onComplete: () => split.revert(),
      scrollTrigger: o.trigger ? { trigger: el, start: 'top 85%', once: true } : undefined,
    });
    register(() => {
      tween.kill();
      split.revert();
    });
    void ScrollTrigger;
  };
  const hero = $('#h2-title');
  if (hero) run(hero, { y: 24, duration: 0.65, stagger: 0.1, delay: 0.15 });
  $$('[data-words]').forEach((h) => run(h, { y: 20, duration: 0.6, stagger: 0.09, delay: 0, trigger: true }));
}
