import { $, $$, type Ctx } from './util';
import { register } from './registry';

/**
 * Wow 1 · Team 3D wall (home H3). Desktop + motion-on only (gate.pins).
 * The two rows arrive as a wall leaning back in space (opposite yaw per row), stand upright while the section is
 * centred, then lean away as it leaves. Scrubbed, transform-only (R-M12); the marquee drift and card hover keep running inside.
 * Fallback (touch, <1024, reduced): flat rows, exactly as before.
 */
export function teamWall({ gsap, gate }: Ctx): void {
  const sec = $('#h3-team');
  if (!sec || !gate.pins) return;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px)', () => {
    const rows = $$('.marquee-row', sec);
    if (!rows.length) return;
    sec.classList.add('is-wall');
    gsap.set(rows, { transformPerspective: 1400, transformOrigin: '50% 100%' });
    const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
    rows.forEach((row, i) => {
      const side = i % 2 === 0 ? -1 : 1;
      tl.fromTo(row, { rotationX: 42, rotationY: 12 * side, z: -260, y: 60 + i * 30, opacity: 0.35 }, { rotationX: 0, rotationY: 0, z: 0, y: 0, opacity: 1, ease: 'power2.out', duration: 0.42 }, i * 0.04);
      tl.to(row, { rotationX: -16, rotationY: -6 * side, z: -120, opacity: 0.6, ease: 'power1.in', duration: 0.3 }, 0.7);
    });
    return () => {
      sec.classList.remove('is-wall');
      gsap.set(rows, { clearProps: 'transform,opacity' });
    };
  });
  register(() => mm.revert());
}
