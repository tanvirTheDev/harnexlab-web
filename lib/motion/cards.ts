import { $, $$, type Ctx } from './util';
import { register } from './registry';

/** M3. Card stagger in (once). Grids already in the first viewport are left alone. */
export function cardStagger({ gsap, ScrollTrigger, gate }: Ctx): void {
  const arm = (trigger: Element, cards: Element[], each = 0.05, delay = 0) => {
    if (!cards.length || ScrollTrigger.isInViewport(trigger as HTMLElement, 0, true)) return;
    const t = gsap.from(cards, { y: 24, opacity: 0, duration: 0.7, ease: 'power2.out', delay, stagger: { each, from: 'start' }, scrollTrigger: { trigger, start: 'top 85%', once: true } });
    register(() => t.kill());
  };
  const problems = $('#h6-solve .problems');
  if (problems) arm(problems, $$('.glass-card', problems));
  // Case study C5 / C9 / C11 have their own entrances in case-wow.ts
  for (const [sel, item] of [['#l2-members .lab-grid', '.card-member'], ['#l5-values .values', '.value'], ['#p5-projects .p5-grid', '.card-project']] as const) {
    const box = $(sel);
    if (box) arm(box, $$(item, box));
  }
  const posts = $('#h12-insights .posts');
  if (posts) arm(posts, $$('.post', posts));
  // Static rows (coarse pointer): each row animates on its own, row 2 offset by 0.1s. Desktop marquee owns H3.
  if (!gate.marquee) $$('#h3-team .marquee-row').forEach((row, i) => arm(row, $$('.card-member', row), 0.05, i * 0.1));

  // M12: a chip swap re-runs the entrance once per swap (instant when reduced; this module never loads then).
  const onSwap = (e: Event) => {
    const c = (e as CustomEvent<{ container: HTMLElement | null }>).detail?.container;
    if (!c) return;
    gsap.from($$('.card-project', c), { y: 24, opacity: 0, duration: 0.7, ease: 'power2.out', stagger: { each: 0.05, from: 'start' }, clearProps: 'transform,opacity' });
    ScrollTrigger.refresh();
  };
  window.addEventListener('hl:cards-swapped', onSwap);
  register(() => window.removeEventListener('hl:cards-swapped', onSwap));
}
