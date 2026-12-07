import { $$, type Ctx } from './util';
import { register } from './registry';

/** M5. Count-up. The SSR string is always the final state; placeholders like "[__]" are skipped. */
export function countUps({ gsap, ScrollTrigger }: Ctx): void {
  $$('.num[data-final]').forEach((el) => {
    if (el.dataset.pfx) return; // claimed by the particle stats (wow 4) on the decorative tier
    const final = parseFloat(el.dataset.final ?? '');
    if (!Number.isFinite(final)) return;
    const original = el.textContent ?? '';
    const prefix = el.dataset.prefix ?? '';
    const suffix = el.dataset.suffix ?? '';
    const proxy = { val: 0 };
    const render = () => (el.textContent = prefix + Math.round(proxy.val).toLocaleString('en-US') + suffix);
    const section = el.closest('section') ?? el;
    const t = gsap.to(proxy, {
      val: final,
      duration: final >= 1000 ? 1.6 : 1.4,
      ease: 'power2.out',
      paused: true,
      onUpdate: render,
      onComplete: () => (el.textContent = original), // exact SSR string, even for odd formats
    });
    const st = ScrollTrigger.create({ trigger: section, start: 'top 85%', once: true, onEnter: () => { proxy.val = 0; render(); t.play(); } });
    register(() => {
      st.kill();
      t.kill();
      el.textContent = original;
    });
  });
}
