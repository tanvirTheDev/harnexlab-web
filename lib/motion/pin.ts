import { $, $$, type Ctx } from './util';
import { register } from './registry';

/**
 * M4 + Wow 3 · Method fly-through (H7). Desktop + motion-on only.
 * The section pins; the three steps sit at increasing depth inside a tunnel of faint orange frames and the scroll
 * flies the camera through them. The step at the front lights (same .step-lit overlay as before); "Hand over" ends lit.
 * Transform/opacity only (R-M12), no blur (R-M14). Fallback (touch, <1024, reduced, JS off): the static 3-card list.
 */
export function desktopScroll({ gsap, gate }: Ctx): void {
  if (!gate.pins) return;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px)', () => {
    const section = $('#h7-method');
    const list = $('#h7-method .steps');
    const steps = $$('#h7-method .step');
    if (!section || !list || steps.length < 2) return;
    const D = 1100; // depth between steps (px)
    const RINGS = 9;
    const RING_GAP = 520;
    const last = steps.length - 1;

    section.classList.add('is-fly');
    const lits = steps.map((s) => {
      const lit = document.createElement('span');
      lit.className = 'step-lit';
      lit.setAttribute('aria-hidden', 'true');
      s.appendChild(lit);
      return lit;
    });
    const tunnel = document.createElement('div');
    tunnel.className = 'fly-tunnel';
    tunnel.setAttribute('aria-hidden', 'true');
    const rings = Array.from({ length: RINGS }, () => {
      const r = document.createElement('span');
      r.className = 'fly-ring';
      tunnel.appendChild(r);
      return r;
    });
    list.before(tunnel);
    const place = () => {
      tunnel.style.top = `${list.offsetTop}px`;
      tunnel.style.height = `${list.offsetHeight}px`;
    };
    place();

    const ox = steps.map((_, i) => (i === last ? 0 : i % 2 === 0 ? -0.2 : 0.2));
    const render = (p: number) => {
      const w = list.offsetWidth;
      steps.forEach((s, i) => {
        const d = p - i; // < 0: still ahead in the tunnel; > 0: flown past
        const near = Math.min(1, Math.abs(d));
        const opacity = d > 0 ? (d < 0.3 ? 1 : Math.max(0, 1 - (d - 0.3) * 3.2)) : Math.max(0.06, 1 + d * 0.78); // solid until it is clearly flying past
        gsap.set(s, { x: ox[i]! * w * near, y: d < 0 ? -near * 40 : 0, z: d * D, rotationY: ox[i]! * -30 * near, opacity, zIndex: Math.round(5000 + d * 100), pointerEvents: Math.abs(d) < 0.5 ? 'auto' : 'none' });
        const on = Math.abs(d) < 0.45 || (i === last && d > -0.45);
        s.classList.toggle('is-lit', on);
        gsap.set(lits[i]!, { opacity: on ? 1 : 0 });
      });
      rings.forEach((r, k) => {
        const span = RINGS * RING_GAP;
        const z = ((((p * D + k * RING_GAP) % span) + span) % span) - span + 600;
        const o = z > -160 ? Math.max(0, 1 - (z + 160) / 240) : Math.min(1, (z + span - 600) / 900);
        gsap.set(r, { z, opacity: o * 0.9 });
      });
    };
    render(0);

    const cam = { p: 0 };
    const tl = gsap.timeline({
      scrollTrigger: { trigger: section, start: 'top top', end: '+=260%', pin: true, pinSpacing: true, anticipatePin: 1, scrub: 0.7, onRefresh: place },
    });
    tl.to(cam, { p: last, duration: 0.86, ease: 'none', onUpdate: () => render(cam.p) });
    tl.to({}, { duration: 0.14 }); // hold: "Hand over" stays lit before un-pin

    return () => {
      section.classList.remove('is-fly');
      tunnel.remove();
      lits.forEach((n) => n.remove());
      steps.forEach((s) => s.classList.remove('is-lit'));
      gsap.set(steps, { clearProps: 'transform,opacity,pointerEvents,zIndex' });
    };
  });
  register(() => mm.revert());
}
