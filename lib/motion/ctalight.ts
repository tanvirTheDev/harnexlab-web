import { $, $$, type Ctx } from './util';
import { register } from './registry';

/**
 * Wow 5 · Final CTA light (home H14 + the Lab/profile closing bands). Every motion-on tier (it is cheap: 3 layers, transform/opacity).
 * 1. Light rise: a warm horizon line and a low dome of light lift into place as the band scrolls in (scrubbed).
 * 2. Sheen: a bright band sweeps across the orange keyword ("simple."), once on arrival and again whenever the
 *    pointer reaches the button. Done with two opposite translations (outer band + inner text copy), so only transforms move.
 * 3. Ignite: the primary button's existing neon layer flashes once as the sweep ends.
 * Section-tier alpha only (R-M4 ≤ .16); the M8 cursor light keeps working on top. Reduced motion: nothing loads (static band).
 */
export function ctaLight({ gsap, ScrollTrigger }: Ctx): void {
  $$('.final-cta').forEach((sec) => {
    const undo: (() => void)[] = [];

    // 1 · light rise
    const rise = document.createElement('div');
    rise.className = 'cta-rise';
    rise.setAttribute('aria-hidden', 'true');
    rise.innerHTML = '<span class="cta-rise__dome"></span><span class="cta-rise__line"></span>';
    sec.prepend(rise);
    const dome = rise.firstElementChild as HTMLElement;
    const line = rise.lastElementChild as HTMLElement;
    const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top bottom', end: 'center 55%', scrub: 0.6 } });
    tl.fromTo(dome, { yPercent: 40, scaleX: 0.55, opacity: 0 }, { yPercent: 0, scaleX: 1, opacity: 1, ease: 'power2.out' }, 0);
    tl.fromTo(line, { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, ease: 'power3.out' }, 0.15);
    undo.push(() => {
      tl.scrollTrigger?.kill();
      tl.kill();
      rise.remove();
    });

    // 2 · sheen over the keyword. Built at sweep time: the M2 words split reverts the heading's HTML when it finishes.
    const btn = $<HTMLElement>('.btn--primary', sec);
    let playing: gsap.core.Timeline | null = null;
    const layer = () => {
      const kw = $('.kw', sec);
      if (!kw) return null;
      let band = kw.querySelector<HTMLElement>(':scope > .kw-sheen');
      if (!band) {
        kw.classList.add('has-sheen');
        band = document.createElement('span');
        band.className = 'kw-sheen';
        band.setAttribute('aria-hidden', 'true');
        const copy = document.createElement('span');
        copy.className = 'kw-sheen__txt';
        copy.textContent = kw.textContent;
        band.appendChild(copy);
        kw.appendChild(band);
      }
      return { kw, band, copy: band.firstElementChild as HTMLElement };
    };
    const sweep = () => {
      if (playing?.isActive() || sec.querySelector('.w-rise')) return; // never during the words rise
      const l = layer();
      if (!l) return;
      const w = l.kw.offsetWidth;
      const bw = l.band.offsetWidth;
      playing = gsap.timeline();
      playing
        .fromTo(l.band, { x: -bw, opacity: 1 }, { x: w, duration: 1.05, ease: 'power2.inOut' }, 0)
        .fromTo(l.copy, { x: bw }, { x: -w, duration: 1.05, ease: 'power2.inOut' }, 0)
        .set(l.band, { opacity: 0 });
      if (btn)
        playing.add(() => {
          btn.classList.add('is-ignite');
          setTimeout(() => btn.classList.remove('is-ignite'), 900);
        }, 0.85);
    };
    let later: gsap.core.Tween | null = null;
    const st = ScrollTrigger.create({ trigger: sec, start: 'top 55%', once: true, onEnter: () => (later = gsap.delayedCall(1.4, sweep)) });
    const onBtn = () => sweep();
    btn?.addEventListener('pointerenter', onBtn);
    undo.push(() => {
      st.kill();
      later?.kill();
      playing?.kill();
      btn?.removeEventListener('pointerenter', onBtn);
      btn?.classList.remove('is-ignite');
      sec.querySelectorAll('.kw-sheen').forEach((n) => n.remove());
      sec.querySelectorAll('.kw.has-sheen').forEach((n) => n.classList.remove('has-sheen'));
    });
    register(() => undo.forEach((f) => f()));
  });
}
