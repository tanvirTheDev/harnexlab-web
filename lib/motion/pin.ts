import { $, $$, type Ctx } from './util';
import { register } from './registry';

/** M4 + M6. Desktop-only: H7 pins and lights its steps in turn (scrubbed); H4 large cards ease from 1.1 → 1 on scroll. */
export function desktopScroll({ gsap, gate }: Ctx): void {
  if (!gate.pins) return;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px)', () => {
    const section = $('#h7-method');
    const steps = $$('#h7-method .step');
    const added: HTMLElement[] = [];
    if (section && steps.length) {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: section, start: 'top top', end: '+=150%', pin: true, pinSpacing: true, anticipatePin: 1, scrub: 0.6,
          onUpdate: (self) => steps.forEach((s, i) => s.classList.toggle('is-lit', self.progress >= i / steps.length + 0.05)) },
      });
      steps.forEach((s, i) => {
        const lit = document.createElement('span');
        lit.className = 'step-lit';
        lit.setAttribute('aria-hidden', 'true');
        s.appendChild(lit);
        added.push(lit);
        tl.to(lit, { opacity: 1, duration: 0.5 }, i);
      });
      tl.to({}, { duration: 0.5 }); // hold so the last step stays lit before un-pin
    }
    // M6: only the large H4 cards scrub. GSAP owns the inner <video>; hover scale stays CSS on the media wrapper.
    $$('#h4-bento .pcard--lg .card-loop').forEach((v) => {
      gsap.fromTo(v, { scale: 1.1 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '#h4-showcase', start: 'top bottom', end: 'top top', scrub: true, invalidateOnRefresh: true, onLeave: () => gsap.set(v, { clearProps: 'transform' }) } });
    });
    return () => {
      added.forEach((n) => n.remove());
      steps.forEach((s) => s.classList.remove('is-lit'));
    };
  });
  register(() => mm.revert());
}
