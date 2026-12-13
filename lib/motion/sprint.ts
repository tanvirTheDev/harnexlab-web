import { register } from './registry';
import { $, $$, type Ctx } from './util';

/**
 * Wow 13 · Harness Sprint. Transform and opacity only; without it the page is complete.
 * Hero: day tiles stand up and the mark hops from day to day. Plan: a giant day counter rolls as you scroll.
 * Deliverables fan out from one pile, the price prints like a receipt, and the guarantee seal stamps down.
 */
export function sprintWow({ gsap, ScrollTrigger }: Ctx): void {
  if (!$('.sp-hero')) return;
  const undo: (() => void)[] = [];
  const ctx = gsap.context(() => {});
  const once = (trigger: Element, start = 'top 82%') => ({ trigger, start, once: true });

  ctx.add(() => {
    gsap.from('.sp-answer, .sp-hero__actions', { y: 28, opacity: 0, duration: 0.7, stagger: 0.12, delay: 0.35, ease: 'power3.out', clearProps: 'transform,opacity' });

    // Fit check cards
    const fits = $$('.sp-fit__list li');
    gsap.from(fits, { x: (i) => (i % 2 ? 80 : -80), opacity: 0, duration: 0.6, stagger: 0.09, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: once($('.sp-fit__list')!) });
    gsap.from('.sp-fit__box', { scale: 0, rotation: -90, duration: 0.45, stagger: 0.09, delay: 0.3, ease: 'back.out(2.5)', clearProps: 'transform', scrollTrigger: once($('.sp-fit__list')!) });

    // Day cards
    $$('.sp-day').forEach((day) => {
      gsap.from($('.sp-day__card', day), { x: 90, rotationY: -14, opacity: 0, transformPerspective: 900, duration: 0.75, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: once(day, 'top 85%') });
    });

    // Sheets: one pile, then dealt into place as you scroll
    const sheets = $$('.sp-sheet');
    const list = $('.sp-sheets');
    if (list) {
      const wide = window.innerWidth >= 1100;
      const box = list.getBoundingClientRect();
      const offset = sheets.map((s) => box.left + box.width / 2 - (s.getBoundingClientRect().left + s.offsetWidth / 2));
      if (wide) {
        gsap.fromTo(sheets, { x: (i) => offset[i]!, y: (i) => i * -7, rotation: (i) => (i - 2) * 6 },
          { x: 0, y: 0, rotation: 0, ease: 'power2.out', scrollTrigger: { trigger: list, start: 'top 85%', end: 'top 35%', scrub: 0.6 } });
      } else {
        sheets.forEach((s, i) => gsap.from(s, { y: 60, rotation: i % 2 ? 6 : -6, opacity: 0, duration: 0.6, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: once(s, 'top 90%') }));
      }
      gsap.from('.sp-sheet__lines i', { scaleX: 0, duration: 0.5, stagger: 0.04, ease: 'power2.inOut', clearProps: 'transform', scrollTrigger: once(list, 'top 55%') });
    }

    // Receipt prints in jerks, the way printers do
    const receipt = $('.sp-receipt');
    if (receipt) {
      gsap.timeline({ scrollTrigger: once($('.sp-printer')!, 'top 75%') })
        .from(receipt, { yPercent: -100, duration: 1.8, ease: 'steps(16)', clearProps: 'transform' })
        .from($$('.sp-receipt li > span'), { scale: 0, duration: 0.35, stagger: 0.12, ease: 'back.out(3)', clearProps: 'transform' }, '-=0.2')
        .from('.sp-receipt__total b', { scale: 1.8, opacity: 0, duration: 0.45, ease: 'back.out(2)', clearProps: 'transform,opacity' });
    }

    // Seal stamps, the band jolts, ripples go out, ring keeps turning
    const seal = $('.sp-seal');
    if (seal) {
      gsap.timeline({ scrollTrigger: once(seal, 'top 75%') })
        .from('.sp-seal__disc', { scale: 2.6, rotation: -40, opacity: 0, duration: 0.45, ease: 'power4.in', clearProps: 'transform,opacity' })
        .to('.sp-guar__grid', { keyframes: { y: [0, 9, -5, 2, 0] }, duration: 0.4, clearProps: 'transform' })
        .fromTo('.sp-seal__wave', { scale: 1, opacity: 0.8 }, { scale: 1.6, opacity: 0, duration: 1, stagger: 0.18, ease: 'power2.out' }, '<')
        .from('.sp-guar__promise, .sp-guar__points li', { y: 30, opacity: 0, duration: 0.55, stagger: 0.1, ease: 'power3.out', clearProps: 'transform,opacity' }, '<0.1');
      const spin = gsap.to('.sp-seal__ring', { rotation: 360, transformOrigin: '50% 50%', duration: 24, ease: 'none', repeat: -1, paused: true });
      ScrollTrigger.create({ trigger: seal, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? spin.play() : spin.pause()) });
    }

    gsap.from('.sp-reach li', { x: -40, opacity: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: once($('.sp-reach')!, 'top 90%') });
    gsap.from('.sp-book__form', { y: 70, opacity: 0, duration: 0.7, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: once($('.sp-book__form')!, 'top 85%') });
    const faq = $$('#sp-faq .faq > details');
    if (faq.length) gsap.from(faq, { x: 60, opacity: 0, duration: 0.55, stagger: 0.09, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: once($('#sp-faq .faq')!) });
  });

  // Hero board: tiles stand up, then the mark hops day to day while the board is on screen
  const board = $('.sp-board');
  if (board) {
    const tiles = $$('.sp-board__days li', board);
    const hop = $('.sp-board__hop', board)!;
    const loop = gsap.timeline({ repeat: -1, paused: true });
    const light = (n: number) => tiles.forEach((t, i) => t.classList.toggle('is-on', i <= n));
    const at = (i: number) => {
      const t = tiles[i]!;
      return t.offsetLeft + t.parentElement!.offsetLeft + t.offsetWidth / 2 - hop.offsetWidth / 2;
    };
    ctx.add(() => {
      gsap.from(tiles, { rotationX: -95, opacity: 0, transformOrigin: '50% 100%', duration: 0.8, stagger: 0.12, delay: 0.2, ease: 'back.out(1.5)', clearProps: 'transform,opacity' });
      loop.set(hop, { x: () => at(0), y: 0, opacity: 1 }).call(light, [0]);
      for (let i = 1; i < tiles.length; i++) {
        loop.to(hop, { x: () => at(i), duration: 0.5, ease: 'power1.inOut' }, '+=0.55')
          .to(hop, { keyframes: { y: [0, -30, 0] }, duration: 0.5, ease: 'none' }, '<')
          .call(light, [i]);
      }
      loop.to(hop, { opacity: 0, duration: 0.3 }, '+=1.4');
      ScrollTrigger.create({ trigger: board, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? loop.play() : loop.pause()), onRefresh: (s) => (s.isActive ? loop.play() : loop.pause()) });
    });
    undo.push(() => tiles.forEach((t) => t.classList.remove('is-on')));
  }

  // Day counter and progress
  const plan = $('.sp-plan');
  if (plan) {
    plan.classList.add('has-reel');
    const days = $$('.sp-day', plan);
    const strip = $('.sp-reel__strip', plan)!;
    const bars = $$('.sp-reel__bars i', plan);
    const show = (n: number) => {
      gsap.to(strip, { yPercent: -n * (100 / days.length), duration: 0.6, ease: 'power3.inOut', overwrite: true });
      bars.forEach((b, i) => b.classList.toggle('is-on', i <= n));
    };
    ctx.add(() => {
      show(0);
      days.forEach((day, i) => {
        ScrollTrigger.create({
          trigger: day,
          start: 'top 55%',
          onEnter: () => {
            day.classList.add('is-on');
            show(i);
          },
          onLeaveBack: () => {
            day.classList.remove('is-on');
            show(Math.max(0, i - 1));
          },
        });
      });
    });
    undo.push(() => {
      plan.classList.remove('has-reel');
      days.forEach((d) => d.classList.remove('is-on'));
      bars.forEach((b) => b.classList.remove('is-on'));
      gsap.killTweensOf(strip);
      gsap.set(strip, { clearProps: 'transform' });
    });
  }

  register(() => {
    ctx.revert();
    undo.forEach((f) => f());
  });
}
