import { register } from './registry';
import { $, $$, type Ctx } from './util';

/**
 * Wow 12 · Industries. Transform and opacity only; without it the pages are complete.
 * Hub: the nine cards are dealt out of one stack; on desktop they tilt and a glow follows the pointer.
 * Industry page: the dial's needle sweeps to the industry; each problem gets struck through as its fix swings open.
 */
export function industriesWow({ gsap, gate }: Ctx): void {
  if (!$('.ind-head, .ind-hero')) return;
  const undo: (() => void)[] = [];
  const ctx = gsap.context(() => {});
  const once = (trigger: Element, start = 'top 82%') => ({ trigger, start, once: true });

  ctx.add(() => {
    gsap.from('.ind-answer, .ind-hero__actions', { y: 28, opacity: 0, duration: 0.7, stagger: 0.12, delay: 0.35, ease: 'power3.out', clearProps: 'transform,opacity' });

    // Deal the deck: every card starts stacked at the middle of the grid
    const deck = $('.ind-deck');
    if (deck) {
      const cards = $$('.ind-card', deck);
      const box = deck.getBoundingClientRect();
      const mid = { x: box.left + box.width / 2, y: box.top + Math.min(box.height, window.innerHeight * 0.7) / 2 };
      const from = cards.map((card) => {
        const r = card.getBoundingClientRect();
        return { x: mid.x - (r.left + r.width / 2), y: mid.y - (r.top + r.height / 2) };
      });
      // One column (phones): a stack would fly across the screen, so the cards slide in from alternate sides.
      const wide = window.innerWidth >= 640;
      cards.forEach((card, i) => {
        gsap.from(card, {
          x: wide ? from[i]!.x : i % 2 ? 90 : -90,
          y: wide ? from[i]!.y : 30,
          rotation: wide ? (i - 4) * 3.5 : i % 2 ? 5 : -5,
          scale: wide ? 0.85 : 0.96,
          opacity: 0,
          duration: 0.9,
          delay: wide ? i * 0.07 : 0,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: once(wide ? deck : card, 'top 92%'),
        });
      });
    }

    // Dial: needle sweeps round, stops pop, name rises
    const dial = $('.ind-dial');
    if (dial) {
      gsap.timeline({ delay: 0.2 })
        .from($$('.ind-dial li a', dial), { scale: 0, opacity: 0, duration: 0.4, stagger: 0.06, ease: 'back.out(2)', clearProps: 'transform,opacity' }, 0)
        .from('.ind-dial__needle', { rotation: -360, duration: 1.6, ease: 'back.out(1.1)' }, 0.1)
        .from('.ind-dial__core > *', { y: 22, opacity: 0, duration: 0.55, stagger: 0.12, ease: 'power3.out', clearProps: 'transform,opacity' }, 0.6);
    }

    // Problem → fix
    const side = window.innerWidth >= 900;
    $$('.ind-pair').forEach((pair) => {
      const strike = $('.ind-strike', pair)!;
      gsap.timeline({ scrollTrigger: once(pair, 'top 80%') })
        .from($('.ind-pain', pair), { x: -70, opacity: 0, duration: 0.6, ease: 'power3.out', clearProps: 'transform,opacity' })
        .from($('.ind-link i', pair), side ? { scaleX: 0, duration: 0.45, ease: 'power2.inOut' } : { scaleY: 0, duration: 0.3 }, 0.45)
        .from($('.ind-link b', pair), { scale: 0, duration: 0.35, ease: 'back.out(3)', clearProps: 'transform' }, 0.75)
        .fromTo(strike, { '--cut': 0 }, { '--cut': 1, duration: 0.45, ease: 'power2.inOut' }, 0.8)
        .from($('.ind-fix', pair), { ...(side ? { rotationY: -88 } : { rotationX: -80 }), opacity: 0, duration: 0.8, ease: 'back.out(1.2)', clearProps: 'transform,opacity' }, 0.85);
    });

    const work = $$('.ind-work .card-project');
    if (work.length) gsap.from(work, { y: 70, rotationY: -18, opacity: 0, transformPerspective: 900, duration: 0.8, stagger: 0.13, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: once($('.ind-work .workgrid')!) });
    const faq = $$('#ind-faq .faq > details');
    if (faq.length) gsap.from(faq, { x: 60, opacity: 0, duration: 0.55, stagger: 0.09, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: once($('#ind-faq .faq')!) });
  });

  // Desktop: tilt + glow that follows the pointer
  if (gate.decorative) {
    $$('.ind-card').forEach((card) => {
      const glow = $('.ind-card__glow', card)!;
      const move = (e: PointerEvent) => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        gsap.to(glow, { x, y, opacity: 1, duration: 0.25, overwrite: true });
        gsap.to(card, { rotationY: (x / r.width - 0.5) * 9, rotationX: (0.5 - y / r.height) * 9, transformPerspective: 900, duration: 0.3, overwrite: 'auto' });
      };
      const leave = () => {
        gsap.to(glow, { opacity: 0, duration: 0.35, overwrite: true });
        gsap.to(card, { rotationX: 0, rotationY: 0, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
      };
      card.addEventListener('pointermove', move);
      card.addEventListener('pointerleave', leave);
      undo.push(() => {
        card.removeEventListener('pointermove', move);
        card.removeEventListener('pointerleave', leave);
        gsap.killTweensOf([card, glow]);
        gsap.set([card, glow], { clearProps: 'transform,opacity' });
      });
    });
  }

  register(() => {
    ctx.revert();
    undo.forEach((f) => f());
  });
}
