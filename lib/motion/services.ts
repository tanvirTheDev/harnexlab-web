import { register } from './registry';
import { $, $$, type Ctx } from './util';

/**
 * Wow 11 · Services. Transform and opacity only; without it the pages are complete and tidy.
 * Index: rows draw in; on desktop a large preview follows the pointer across them.
 * Service page: sub-services orbit the mark in 3D; the problem notes start scattered and tidy themselves as you
 * scroll; solution cards unfold; the price ticket swings. Both: the method line fills with a travelling light.
 */
export function servicesWow({ gsap, ScrollTrigger, gate }: Ctx): void {
  if (!$('.sv-head, .sv-hero')) return;
  const undo: (() => void)[] = [];
  const ctx = gsap.context(() => {});
  const once = (trigger: Element, start = 'top 82%') => ({ trigger, start, once: true });

  ctx.add(() => {
    gsap.from('.sv-answer, .sv-hero__actions', { y: 28, opacity: 0, duration: 0.7, stagger: 0.12, delay: 0.35, ease: 'power3.out', clearProps: 'transform,opacity' });

    // Index rows
    $$('.sv-row').forEach((row) => {
      const tl = gsap.timeline({ scrollTrigger: once(row, 'top 88%') });
      tl.from($('.sv-row__line', row), { scaleX: 0, duration: 0.8, ease: 'power3.inOut' }, 0)
        .from([$('.sv-row__n', row), ...$$('.sv-row__main > *', row)], { y: 34, opacity: 0, duration: 0.6, stagger: 0.07, ease: 'power3.out', clearProps: 'transform,opacity' }, 0.15)
        .from($$('.sv-mini li', row), { scale: 0.5, opacity: 0, duration: 0.35, stagger: 0.04, ease: 'back.out(2)', clearProps: 'transform,opacity' }, 0.45)
        .from($('.sv-row__thumb img', row), { scale: 1.3, opacity: 0, duration: 0.9, ease: 'power3.out', clearProps: 'transform,opacity' }, 0.2);
    });

    // Pains: from a mess to a tidy row, tied to the scroll
    const notes = $$('.sv-notes li');
    if (notes.length) {
      const mess = [
        { x: -60, y: 90, rotation: -11 },
        { x: 30, y: -40, rotation: 8 },
        { x: 80, y: 60, rotation: -6 },
      ];
      gsap.fromTo(notes, { x: (i) => mess[i % 3]!.x, y: (i) => mess[i % 3]!.y, rotation: (i) => mess[i % 3]!.rotation, opacity: 0.35 },
        { x: 0, y: 0, rotation: 0, opacity: 1, ease: 'power2.out', scrollTrigger: { trigger: '.sv-notes', start: 'top 95%', end: 'top 50%', scrub: 0.7 } });
    }

    // Solution cards unfold
    const cards = $$('.sv-card');
    if (cards.length) {
      gsap.from(cards, { rotationX: -88, opacity: 0, transformOrigin: '50% 0%', duration: 0.85, stagger: 0.12, ease: 'back.out(1.3)', clearProps: 'transform,opacity', scrollTrigger: once($('.sv-cards')!) });
    }

    // Price ticket swings in and settles
    const ticket = $('.sv-ticket');
    if (ticket) {
      gsap.timeline({ scrollTrigger: once(ticket) })
        .from(ticket, { rotation: -24, y: -60, opacity: 0, duration: 0.45, ease: 'power2.out' })
        .to(ticket, { keyframes: { rotation: [0, 11, -7, 4, -2, 0] }, duration: 1.7, ease: 'sine.inOut' })
        .from($$('.sv-ticket > p, .sv-ticket .btn', ticket.parentElement!), { y: 16, opacity: 0, stagger: 0.08, duration: 0.4, clearProps: 'transform,opacity' }, 0.25);
      gsap.from('.sv-incl li', { x: -36, opacity: 0, duration: 0.55, stagger: 0.12, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: once($('.sv-incl')!) });
    }

    const faq = $$('.sv-faq .faq > details');
    if (faq.length) gsap.from(faq, { x: 60, opacity: 0, duration: 0.55, stagger: 0.09, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: once($('.sv-faq .faq')!) });
    const work = $$('.sv-work .card-project');
    if (work.length) gsap.from(work, { y: 70, rotationY: -18, opacity: 0, transformPerspective: 900, duration: 0.8, stagger: 0.13, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: once($('.sv-work .workgrid')!) });

    // Method line: fill + travelling light, steps switch on as it passes
    $$('.sv-steps').forEach((ol) => {
      const fill = $('.sv-steps__line i', ol)!;
      const dot = $('.sv-steps__line b', ol)!;
      const line = $('.sv-steps__line', ol)!;
      const steps = $$('li', ol);
      const across = () => line.offsetWidth > line.offsetHeight;
      const paint = (p: number) => {
        const h = across();
        gsap.set(fill, { scaleX: h ? p : 1, scaleY: h ? 1 : p });
        gsap.set(dot, { x: h ? p * line.offsetWidth - 5 : 0, y: h ? 0 : p * line.offsetHeight - 5, opacity: p > 0.01 && p < 0.99 ? 1 : 0 });
        steps.forEach((li, i) => li.classList.toggle('is-on', p >= i / (steps.length - 1) - 0.02 && p > 0));
      };
      paint(0);
      const state = { p: 0 };
      gsap.to(state, { p: 1, ease: 'none', onUpdate: () => paint(state.p), scrollTrigger: { trigger: ol, start: 'top 80%', end: 'bottom 55%', scrub: 0.6, onRefresh: () => paint(state.p) } });
      undo.push(() => {
        steps.forEach((li) => li.classList.remove('is-on'));
        gsap.set([fill, dot], { clearProps: 'transform,opacity' });
      });
    });
  });

  // Orbit (service hero): positions come from one angle; the list stays a normal list for assistive tech.
  const stage = $('.sv-orbit');
  if (stage) {
    stage.classList.add('is-orbit');
    const items = $$('.sv-orbit__list li', stage);
    const state = { a: 0, spread: 0 };
    const place = () => {
      const rx = stage.offsetWidth * 0.3;
      const ry = stage.offsetHeight * 0.34;
      items.forEach((li, i) => {
        const t = state.a + (i / items.length) * Math.PI * 2;
        const depth = (Math.sin(t) + 1) / 2; // 0 back · 1 front
        gsap.set(li, {
          xPercent: -50,
          yPercent: -50,
          x: Math.cos(t) * rx * state.spread,
          y: Math.sin(t) * ry * state.spread,
          scale: 0.78 + depth * 0.28,
          opacity: (0.45 + depth * 0.55) * state.spread,
          zIndex: Math.sin(t) > 0 ? 60 : 10, // in front of / behind the mark
        });
      });
    };
    place();
    const tick = () => {
      state.a += gsap.ticker.deltaRatio() * 0.0045;
      place();
    };
    let ticking = false;
    const run = (on: boolean) => {
      if (on === ticking) return;
      ticking = on;
      if (on) gsap.ticker.add(tick);
      else gsap.ticker.remove(tick);
    };
    ctx.add(() => {
      gsap.to(state, { spread: 1, duration: 1.3, delay: 0.25, ease: 'back.out(1.4)' });
      gsap.from('.sv-orbit__core', { scale: 0, rotation: -120, duration: 0.9, ease: 'back.out(1.8)' });
      ScrollTrigger.create({ trigger: stage, start: 'top bottom', end: 'bottom top', onToggle: (s) => run(s.isActive), onRefresh: (s) => run(s.isActive) });
    });
    undo.push(() => {
      run(false);
      stage.classList.remove('is-orbit');
      gsap.set(items, { clearProps: 'transform,opacity,zIndex' });
    });
  }

  // Desktop: preview that follows the pointer over the rows
  const rows = $$('.sv-row');
  if (gate.decorative && rows.length) {
    const sec = $('.sv-list-sec')!;
    const peek = document.createElement('div');
    peek.className = 'sv-peek';
    peek.setAttribute('aria-hidden', 'true');
    const shots = rows.map((row) => {
      const img = document.createElement('img');
      img.alt = '';
      img.src = $<HTMLImageElement>('.sv-row__thumb img', row)!.getAttribute('src')!;
      img.srcset = $<HTMLImageElement>('.sv-row__thumb img', row)!.srcset;
      img.sizes = '340px';
      peek.appendChild(img);
      return img;
    });
    sec.appendChild(peek);
    sec.classList.add('has-peek');
    const xTo = gsap.quickTo(peek, 'x', { duration: 0.45, ease: 'power3' });
    const yTo = gsap.quickTo(peek, 'y', { duration: 0.45, ease: 'power3' });
    const rTo = gsap.quickTo(peek, 'rotation', { duration: 0.5, ease: 'power3' });
    let lastX = 0;
    let shown = -1;
    const move = (e: PointerEvent) => {
      const i = rows.indexOf((e.target as HTMLElement).closest<HTMLElement>('.sv-row')!);
      if (i < 0) return leave();
      const r = sec.getBoundingClientRect();
      // Keep the preview to the right of the text the visitor is reading.
      const x = Math.min(r.width - 190, Math.max(r.width * 0.55, e.clientX - r.left + 220));
      const y = e.clientY - r.top;
      if (shown < 0) gsap.set(peek, { x, y });
      xTo(x);
      yTo(y);
      rTo(gsap.utils.clamp(-10, 10, (e.clientX - lastX) * 0.5));
      lastX = e.clientX;
      if (i !== shown) {
        shots.forEach((s, k) => gsap.to(s, { opacity: k === i ? 1 : 0, scale: k === i ? 1 : 1.2, duration: 0.35, overwrite: true }));
        if (shown < 0) gsap.fromTo(peek, { scale: 0.6 }, { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(1.6)' });
        else gsap.to(peek, { opacity: 1, scale: 1, duration: 0.2 });
        shown = i;
      }
    };
    const leave = () => {
      if (shown < 0) return;
      shown = -1;
      gsap.to(peek, { opacity: 0, scale: 0.6, duration: 0.25 });
    };
    sec.addEventListener('pointermove', move);
    sec.addEventListener('pointerleave', leave);
    undo.push(() => {
      sec.removeEventListener('pointermove', move);
      sec.removeEventListener('pointerleave', leave);
      sec.classList.remove('has-peek');
      gsap.killTweensOf([peek, ...shots]);
      peek.remove();
    });
  }

  register(() => {
    ctx.revert();
    undo.forEach((f) => f());
  });
}
