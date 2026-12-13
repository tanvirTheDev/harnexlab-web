import { register } from './registry';
import { $, $$, type Ctx } from './util';

/**
 * Wow 10 · Insights. Transform and opacity only; the pages are complete without it.
 * Index: covers open like blinds, the featured image drifts, cards are dealt in like pages (again after a topic
 * switch), desktop cards tilt under a spotlight.
 * Article: reading progress bar, a marker that follows the section you are in, and blocks that build as you reach them.
 */
export function insightsWow({ gsap, ScrollTrigger, gate }: Ctx): void {
  if (!$('.in-head, .in-article')) return;
  const undo: (() => void)[] = [];
  const ctx = gsap.context(() => {});
  undo.push(() => ctx.revert());

  const once = (trigger: Element, start = 'top 85%') => ({ trigger, start, once: true });

  // Blinds over a cover, then a slow drift while it scrolls.
  const openCover = (box: HTMLElement) => {
    if (box.querySelector('.in-slats')) return;
    const slats = document.createElement('span');
    slats.className = 'in-slats';
    slats.setAttribute('aria-hidden', 'true');
    slats.innerHTML = '<i></i>'.repeat(8);
    box.appendChild(slats);
    undo.push(() => slats.remove());
    const img = box.querySelector('img');
    ctx.add(() => {
      gsap.to(slats.children, { rotationX: -92, opacity: 0, duration: 0.7, stagger: 0.07, ease: 'power3.inOut', delay: 0.15, scrollTrigger: once(box) });
      if (img) {
        gsap.fromTo(img, { scale: 1.28 }, { scale: 1.12, duration: 1.4, ease: 'power3.out', scrollTrigger: once(box) });
        gsap.fromTo(img, { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: box, start: 'top bottom', end: 'bottom top', scrub: true } });
      }
    });
  };
  const feature = () => {
    $$('.in-feature').forEach((f) => {
      if (f.dataset.wow) return;
      f.dataset.wow = '1';
      openCover($('.in-feature__media', f)!);
      ctx.add(() => gsap.from($$('.in-feature__body > *', f), { x: 48, opacity: 0, duration: 0.7, stagger: 0.09, ease: 'power3.out', delay: 0.25, clearProps: 'transform,opacity', scrollTrigger: once(f) }));
    });
  };

  const deal = (cards: HTMLElement[]) => {
    if (!cards.length) return;
    ctx.add(() => {
      gsap.set(cards, { opacity: 0 });
      ScrollTrigger.batch(cards, {
        start: 'top 90%',
        once: true,
        onEnter: (els) =>
          gsap.fromTo(els, { opacity: 0, y: 70, rotationX: -32, scale: 0.92, transformOrigin: '50% 100%' }, { opacity: 1, y: 0, rotationX: 0, scale: 1, duration: 0.8, stagger: 0.11, ease: 'power3.out', clearProps: 'transform,opacity' }),
      });
    });
  };

  // Index
  const chips = $$('.in-chips .chip');
  if (chips.length) ctx.add(() => gsap.from(chips, { y: 16, scale: 0.8, opacity: 0, duration: 0.45, stagger: 0.06, ease: 'back.out(2)', clearProps: 'transform,opacity' }));
  feature();
  $$('.in-list').forEach((list) => deal($$('.in-card', list)));

  // Topic switches and "Load more" change the list without a page change: animate what React adds.
  const added = new MutationObserver((records) => {
    const cards = records.flatMap((r) => [...r.addedNodes]).filter((n): n is HTMLElement => n instanceof HTMLElement && n.classList.contains('in-card'));
    if (cards.length) deal(cards);
    feature();
    ScrollTrigger.refresh();
  });
  $$('.in-list, .in-featured-slot').forEach((el) => added.observe(el, { childList: true }));
  undo.push(() => added.disconnect());

  // Article
  const article = $('.in-article');
  if (article) {
    const cover = $('.in-cover', article);
    if (cover) openCover(cover);
    const body = $('.in-body', article)!;
    ctx.add(() => {
      gsap.to('.in-progress i', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: body, start: 'top 70%', end: 'bottom bottom', scrub: 0.3 } });
      gsap.from('.in-art-head .in-meta > *', { y: 20, opacity: 0, duration: 0.5, stagger: 0.1, delay: 0.3, clearProps: 'transform,opacity' });

      const summary = $('.in-summary', body)!;
      gsap.fromTo(summary, { '--bar': 0 }, { '--bar': 1, duration: 0.8, ease: 'power3.inOut', scrollTrigger: once(summary) });
      gsap.from(summary.children, { x: -24, opacity: 0, duration: 0.6, stagger: 0.12, delay: 0.2, clearProps: 'transform,opacity', scrollTrigger: once(summary) });

      $$('.in-sec', body).forEach((sec) => {
        const h = $('h2', sec)!;
        h.style.setProperty('--line', '0');
        ScrollTrigger.create({ ...once(h, 'top 80%'), onEnter: () => h.style.setProperty('--line', '1') });
        gsap.from([h, ...$$(':scope > p', sec)], { y: 36, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: once(sec) });
        const items = $$('li', sec);
        if (items.length) gsap.from(items, { x: -40, opacity: 0, duration: 0.55, stagger: 0.12, ease: 'back.out(1.6)', clearProps: 'transform,opacity', scrollTrigger: once(items[0]!) });
        const rows = $$('tbody tr', sec);
        if (rows.length) gsap.from(rows, { rotationX: -88, opacity: 0, transformOrigin: '50% 0%', duration: 0.6, stagger: 0.14, ease: 'back.out(1.4)', clearProps: 'transform,opacity', scrollTrigger: once(rows[0]!, 'top 88%') });
      });

      const bio = $('.in-bio', body);
      if (bio) gsap.from(bio, { rotationY: -28, x: -40, opacity: 0, transformPerspective: 900, duration: 0.9, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: once(bio) });
    });

    // Table of contents: the marker slides to the section being read.
    const mark = $('.in-toc__mark', article);
    const links = $$('.in-toc__list a', article);
    const select = (i: number) => {
      const a = links[i];
      if (!a || !mark) return;
      links.forEach((l, k) => l.classList.toggle('is-on', k === i));
      gsap.to(mark, { y: a.offsetTop, scaleY: a.offsetHeight / mark.offsetHeight, transformOrigin: '50% 0%', opacity: 1, duration: 0.35, ease: 'power3.out' });
    };
    $$('.in-sec', body).forEach((sec, i) =>
      ctx.add(() => ScrollTrigger.create({ trigger: sec, start: 'top 45%', end: 'bottom 45%', onToggle: (s) => s.isActive && select(i) })),
    );
    undo.push(() => links.forEach((l) => l.classList.remove('is-on')));
    undo.push(() => $$('.in-sec h2', article).forEach((h) => h.style.removeProperty('--line')));
  }

  // Desktop: tilt + spotlight, delegated so cards added later get it too.
  if (gate.decorative) {
    $$('.in-list').forEach((list) => {
      let current: HTMLElement | null = null;
      const rest = () => {
        if (!current) return;
        const card = current;
        current = null;
        gsap.to(card, { rotationX: 0, rotationY: 0, duration: 0.6, ease: 'power3.out' });
        const spot = card.querySelector('.in-spot');
        if (spot) gsap.to(spot, { opacity: 0, duration: 0.3 });
      };
      const move = (e: PointerEvent) => {
        const card = (e.target as HTMLElement).closest<HTMLElement>('.in-card');
        if (card !== current) rest();
        if (!card) return;
        current = card;
        let spot = card.querySelector<HTMLElement>('.in-spot');
        if (!spot) {
          spot = document.createElement('span');
          spot.className = 'in-spot';
          spot.setAttribute('aria-hidden', 'true');
          card.appendChild(spot);
          undo.push(() => spot!.remove());
        }
        const r = card.getBoundingClientRect();
        gsap.to(spot, { x: e.clientX - r.left, y: e.clientY - r.top, opacity: 1, duration: 0.25, overwrite: 'auto' });
        gsap.to(card, { rotationY: ((e.clientX - r.left) / r.width - 0.5) * 7, rotationX: (0.5 - (e.clientY - r.top) / r.height) * 7, transformPerspective: 900, duration: 0.4, ease: 'power2.out' });
      };
      list.addEventListener('pointermove', move);
      list.addEventListener('pointerleave', rest);
      undo.push(() => {
        list.removeEventListener('pointermove', move);
        list.removeEventListener('pointerleave', rest);
      });
    });
  }

  register(() => {
    $$('.in-feature[data-wow]').forEach((f) => delete f.dataset.wow);
    undo.forEach((f) => f());
  });
}
