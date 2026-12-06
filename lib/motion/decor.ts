import { $$, type Ctx } from './util';
import { register } from './registry';

/** M8 cursor light (hero + final CTA, fine pointer ≥1024) and M11 glow drift. Both transform-only; neither adds blur. */
export function decorative({ gsap, gate }: Ctx): void {
  if (!gate.decorative) return;
  $$('#h2-hero, #h14-cta').forEach((zone) => {
    const light = document.createElement('div');
    light.className = 'cursor-light';
    light.setAttribute('aria-hidden', 'true');
    zone.appendChild(light);
    const xTo = gsap.quickTo(light, 'x', { duration: 0.4, ease: 'power3' });
    const yTo = gsap.quickTo(light, 'y', { duration: 0.4, ease: 'power3' });
    let idle: ReturnType<typeof setTimeout> | undefined;
    let first = true;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = zone.getBoundingClientRect();
      if (first) {
        gsap.set(light, { x: e.clientX - r.left, y: e.clientY - r.top });
        first = false;
      }
      xTo(e.clientX - r.left);
      yTo(e.clientY - r.top);
      gsap.to(light, { opacity: 1, duration: 0.3, overwrite: 'auto' });
      clearTimeout(idle);
      idle = setTimeout(() => gsap.to(light, { opacity: 0, duration: 0.6 }), 4000);
    };
    const leave = () => {
      clearTimeout(idle);
      first = true;
      gsap.to(light, { opacity: 0, duration: 0.4 });
    };
    zone.addEventListener('pointermove', move, { passive: true });
    zone.addEventListener('pointerleave', leave);
    register(() => {
      clearTimeout(idle);
      zone.removeEventListener('pointermove', move);
      zone.removeEventListener('pointerleave', leave);
      light.remove();
    });
  });
  $$('.glow').forEach((g) => {
    const t = gsap.to(g, {
      keyframes: [
        { x: '2%', y: '-1.5%', scale: 1.03, duration: 12 },
        { x: '-2%', y: '1.5%', scale: 1.0, duration: 12 },
        { x: '1%', y: '1%', scale: 1.02, duration: 12 },
      ],
      repeat: -1,
      ease: 'sine.inOut',
    });
    t.progress(Math.random()); // out of sync: start mid-cycle
    register(() => {
      t.kill();
      gsap.set(g, { clearProps: 'transform' });
    });
  });
}
