import { register } from './registry';
import { $, $$, type Ctx } from './util';

/**
 * Wow 14 · Security, Privacy, 404. Transform and opacity only; without it the pages are complete.
 * Security: vault rings turn until the notches line up; a scan reads the data table; access doors swing open;
 * the NDA gets signed; keys slide across to "You". Privacy: reading bar and a marker that follows the section.
 * 404: the broken pieces burst out of the middle and drift; the digits lean away from the pointer.
 */
export function trustWow({ gsap, ScrollTrigger, gate }: Ctx): void {
  if (!$('.sec-hero, .pv-head, .nf')) return;
  const undo: (() => void)[] = [];
  const ctx = gsap.context(() => {});
  const once = (trigger: Element, start = 'top 82%') => ({ trigger, start, once: true });
  const rise = { y: 28, opacity: 0, duration: 0.65, ease: 'power3.out', clearProps: 'transform,opacity' };

  ctx.add(() => {
    /* ---------- Security ---------- */
    const vault = $('.sec-vault');
    if (vault) {
      gsap.from('.sec-answer, .sec-actions', { ...rise, stagger: 0.12, delay: 0.35 });
      const rings = $$('.sec-vault__ring', vault);
      gsap.timeline({ delay: 0.2 })
        .from(rings, { rotation: (i) => [200, -290, 380][i]!, duration: 1.8, ease: 'power3.inOut' })
        .from(rings, { opacity: 0, scale: 0.7, duration: 0.5, stagger: 0.1 }, 0)
        .from('.sec-vault__pin', { y: -40, opacity: 0, duration: 0.35, ease: 'back.out(3)', clearProps: 'transform,opacity' })
        .from('.sec-vault__core', { scale: 0, rotation: -90, duration: 0.6, ease: 'back.out(2)', clearProps: 'transform' }, '-=0.3');
      // Scrolling away "unlocks" it again
      rings.forEach((r, i) => gsap.fromTo(r, { rotation: 0 }, { rotation: (i % 2 ? -1 : 1) * (90 + i * 40), ease: 'none', immediateRender: false, scrollTrigger: { trigger: '.sec-hero', start: 'top top', end: 'bottom top', scrub: 0.6 } }));

      // Scan line reads the table, rows arrive as it passes
      const table = $('.sec-table')!;
      gsap.timeline({ scrollTrigger: once(table, 'top 78%') })
        .fromTo('.sec-table__scan', { y: -56, opacity: 1 }, { y: () => table.offsetHeight, duration: 1.4, ease: 'none' }, 0)
        .set('.sec-table__scan', { opacity: 0 })
        .from($$('tbody tr > *', table), { x: -24, opacity: 0, duration: 0.4, stagger: 0.07, ease: 'power2.out', clearProps: 'transform,opacity' }, 0.15);

      gsap.from('.sec-door', { rotationY: -82, opacity: 0, duration: 0.9, stagger: 0.14, ease: 'back.out(1.2)', clearProps: 'transform,opacity', scrollTrigger: once($('.sec-doors')!) });

      gsap.from('.sec-steps li', { x: -50, opacity: 0, duration: 0.6, stagger: 0.15, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: once($('.sec-steps')!) });
      const paper = $('.sec-paper')!;
      gsap.timeline({ scrollTrigger: once(paper, 'top 75%') })
        .from(paper, { y: 90, rotation: -12, opacity: 0, duration: 0.7, ease: 'power3.out', clearProps: 'transform,opacity' })
        .from($$('.sec-paper > i', paper), { x: -20, opacity: 0, duration: 0.3, stagger: 0.08, clearProps: 'transform,opacity' }, 0.35)
        .from('.sec-paper__sign b', { scaleX: 0, duration: 0.8, ease: 'power2.inOut', clearProps: 'transform' })
        .from('.sec-paper__stamp', { scale: 2.6, opacity: 0, duration: 0.35, ease: 'power4.in', clearProps: 'transform,opacity' });

      $$('.sec-track__rail').forEach((rail) => {
        gsap.fromTo($('b', rail)!, { x: () => 22 - rail.offsetWidth }, { x: 0, ease: 'power1.inOut', scrollTrigger: { trigger: rail, start: 'top 92%', end: 'top 50%', scrub: 0.7, invalidateOnRefresh: true } });
      });
      gsap.from('.sec-keys li', { ...rise, y: 50, stagger: 0.12, scrollTrigger: once($('.sec-keys')!) });

      const certs = $('.sec-certs')!;
      gsap.from('.sec-certs li', { rotationX: -70, y: 40, opacity: 0, transformPerspective: 900, duration: 0.8, stagger: 0.14, ease: 'back.out(1.3)', clearProps: 'transform,opacity', scrollTrigger: once(certs) });
      gsap.from('.sec-certs__ring', { rotation: -270, scale: 0, duration: 1.1, stagger: 0.14, delay: 0.15, ease: 'power3.out', clearProps: 'transform', scrollTrigger: once(certs) });
      gsap.from('.sec-contact .container > *', { ...rise, stagger: 0.1, scrollTrigger: once($('.sec-contact')!, 'top 90%') });
    }

    /* ---------- Privacy ---------- */
    if ($('.pv-head')) {
      gsap.from('.pv-intro, .pv-meta', { ...rise, stagger: 0.12, delay: 0.3 });
      gsap.to('.pv-progress i', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.pv-body', start: 'top 60%', end: 'bottom bottom', scrub: 0.3 } });
      const links = $$('.pv-toc__list a');
      const mark = $('.pv-toc__mark')!;
      const show = (i: number) => {
        links.forEach((a, k) => a.classList.toggle('is-on', k === i));
        const a = links[i]!;
        gsap.to(mark, { y: a.offsetTop, scaleY: a.offsetHeight / 44, transformOrigin: '50% 0', opacity: 1, duration: 0.35, ease: 'power3.out', overwrite: true });
      };
      $$('.pv-sec').forEach((sec, i) => {
        gsap.timeline({ scrollTrigger: once(sec, 'top 88%') })
          .from($('.pv-sec__rule', sec), { scaleX: 0, duration: 0.8, ease: 'power3.inOut', clearProps: 'transform' })
          .from($('.pv-sec__n', sec), { x: -30, opacity: 0, duration: 0.4, ease: 'back.out(2)', clearProps: 'transform,opacity' }, 0.2)
          .from($$('h2, p', sec), { ...rise, y: 22, stagger: 0.07 }, 0.25);
        // Read line near the top: sections are short, so a mid-screen line would mark the one below.
        ScrollTrigger.create({ trigger: sec, start: 'top 25%', end: 'bottom 25%', onToggle: (s) => s.isActive && show(i) });
      });
      show(0);
      undo.push(() => links.forEach((a) => a.classList.remove('is-on')));
    }

    /* ---------- 404 ---------- */
    const art = $('.nf-art');
    if (art) {
      const bits = $$('.nf-bit', art);
      const box = art.getBoundingClientRect();
      gsap.timeline({ delay: 0.15 })
        .from('.nf-d', { y: -260, rotation: (i) => (i ? 40 : -40), opacity: 0, duration: 1, stagger: 0.14, ease: 'bounce.out' })
        .from('.nf-mark', { scale: 0, rotation: -360, duration: 1, ease: 'back.out(1.6)' }, 0.25)
        .from(bits, {
          x: (i) => box.width / 2 - bits[i]!.offsetLeft,
          y: (i) => box.height / 2 - bits[i]!.offsetTop,
          scale: 0,
          duration: 0.9,
          stagger: 0.025,
          ease: 'expo.out',
        }, 0.5);
      bits.forEach((b, i) => gsap.to(b, { yPercent: i % 2 ? 140 : -140, rotation: i % 2 ? 180 : -180, duration: 2.6 + (i % 4) * 0.5, repeat: -1, yoyo: true, ease: 'sine.inOut' }));
      gsap.from('.nf-sub, .nf-search', { ...rise, stagger: 0.12, delay: 0.6 });
      gsap.from('.nf-links li', { y: 70, rotation: (i) => (i - 1.5) * 5, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: once($('.nf-links')!, 'top 98%') });
    }
  });

  // Desktop: the 404 leans away from the pointer
  const art = $('.nf-art');
  if (art && gate.decorative) {
    const parts = $$('.nf-d, .nf-mark', art);
    const move = (e: PointerEvent) => {
      const r = art.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      parts.forEach((el, i) => gsap.to(el, { x: -x * (i === 1 ? 60 : 30), rotationY: x * 25, rotationX: -y * 20, duration: 0.5, overwrite: 'auto' }));
    };
    const leave = () => gsap.to(parts, { x: 0, rotationY: 0, rotationX: 0, duration: 0.7, ease: 'elastic.out(1, 0.5)', overwrite: 'auto' });
    art.addEventListener('pointermove', move);
    art.addEventListener('pointerleave', leave);
    undo.push(() => {
      art.removeEventListener('pointermove', move);
      art.removeEventListener('pointerleave', leave);
      gsap.killTweensOf(parts);
      gsap.set(parts, { clearProps: 'transform,opacity' });
    });
  }

  register(() => {
    ctx.revert();
    undo.forEach((f) => f());
  });
}
