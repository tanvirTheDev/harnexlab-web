import { $, type Ctx } from './util';
import { register } from './registry';

/**
 * Team card hover (fine pointer + motion-on, same gate as the marquee).
 * Hovered card lifts and tilts in 3D toward the cursor; a warm light follows the cursor across the photo.
 * One delegated listener covers marquee clones too. Transform/opacity only (R-M12), no blur (R-M14).
 * Colour, ring, zoom, CTA pill and sibling dim are pure CSS (styles/home.css) so they also work on keyboard focus.
 */
/** Binds on the home H3 rows and the Lab L2 grid. */
export function teamHover({ gsap, gate }: Ctx): void {
  if (!gate.marquee) return;
  for (const sel of ['#h3-team', '#l2-members']) {
    const sec = $(sel);
    if (sec) bind(sec, gsap);
  }
}

function bind(sec: HTMLElement, gsap: Ctx['gsap']): void {
  let cur: HTMLElement | null = null;

  const enter = (c: HTMLElement) => {
    gsap.set(c, { transformPerspective: 800 });
    gsap.to(c, { y: -8, scale: 1.04, duration: 0.55, ease: 'power3.out', overwrite: 'auto' });
  };
  const leave = (c: HTMLElement) => {
    gsap.to(c, { y: 0, scale: 1, rotationX: 0, rotationY: 0, duration: 0.8, ease: 'elastic.out(1, 0.6)', overwrite: 'auto' });
  };
  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const c = (e.target as Element).closest<HTMLElement>('.card-member');
    if (c !== cur) {
      if (cur) leave(cur);
      cur = c;
      if (c) enter(c);
    }
    if (!c) return;
    const r = c.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    gsap.to(c, { rotationY: (px - 0.5) * 16, rotationX: (0.5 - py) * 12, duration: 0.45, ease: 'power2.out', overwrite: 'auto' });
    const photo = c.querySelector<HTMLElement>('.card-member__photo');
    const spot = c.querySelector<HTMLElement>('.cm-spot');
    if (photo && spot) {
      gsap.to(spot, { x: px * photo.offsetWidth, y: py * c.offsetHeight, duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
    }
  };
  const out = () => {
    if (cur) leave(cur);
    cur = null;
  };

  sec.classList.add('has-tilt');
  sec.addEventListener('pointermove', move, { passive: true });
  sec.addEventListener('pointerleave', out);
  register(() => {
    sec.removeEventListener('pointermove', move);
    sec.removeEventListener('pointerleave', out);
    sec.classList.remove('has-tilt');
    gsap.set(sec.querySelectorAll('.card-member, .cm-spot'), { clearProps: 'transform' });
  });
}
