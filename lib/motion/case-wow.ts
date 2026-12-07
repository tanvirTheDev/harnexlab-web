import { $, $$, type Ctx } from './util';
import { register } from './registry';

/**
 * Wow 8 · case study C4 / C5 / C6 / C9 / C10 / C11 signatures. Transform/opacity only (R-M12), no blur (R-M14).
 * Reduced motion / no JS: this never loads and all three sections are static and complete.
 */
export function caseWow(ctx: Ctx): void {
  problem(ctx);
  challenges(ctx);
  approach(ctx);
  outcomes(ctx);
  stack(ctx);
  team(ctx);
}

const span = (cls: string) => {
  const s = document.createElement('span');
  s.className = cls;
  s.setAttribute('aria-hidden', 'true');
  return s;
};

/**
 * C9 · Instrument readout. Cards flip up from the floor in turn; the number pops in, a 24-step meter charges
 * left to right, then a light beam sweeps the card. Decorative tier: a warm spotlight follows the pointer and the
 * card leans toward it.
 */
function outcomes({ gsap, ScrollTrigger, gate }: Ctx): void {
  const box = $('#c9-results .cs-results');
  const cards = box ? $$('.metric', box) : [];
  if (!box || !cards.length) return;
  const made: HTMLElement[] = [];
  const parts = cards.map((c) => {
    const meter = span('m-meter');
    const ticks = Array.from({ length: 24 }, () => {
      const t = document.createElement('i');
      meter.append(t);
      return t;
    });
    const scan = span('m-scan');
    const spot = span('m-spot');
    c.append(meter, scan, spot);
    made.push(meter, scan, spot);
    return { c, num: $('.num', c), text: $$('.lbl, .how', c), ticks, scan, spot };
  });
  box.classList.add('is-wow');

  const tl = gsap.timeline({ paused: true, onComplete: () => box.classList.add('is-done') });
  parts.forEach((p, i) => {
    const at = i * 0.16;
    tl.fromTo(p.c, { transformPerspective: 1000, transformOrigin: '50% 100%', rotationX: -72, y: 60, opacity: 0 }, { rotationX: 0, y: 0, opacity: 1, duration: 1.1, ease: 'power3.out' }, at);
    if (p.num) tl.fromTo(p.num, { yPercent: 70, scale: 0.8, opacity: 0 }, { yPercent: 0, scale: 1, opacity: 1, duration: 0.85, ease: 'back.out(1.8)' }, at + 0.35);
    if (p.text.length) tl.fromTo(p.text, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power2.out' }, at + 0.5);
    tl.fromTo(p.ticks, { scaleY: 0.3, opacity: 0.1 }, { scaleY: 1, opacity: (k: number) => 0.3 + 0.7 * (k / 23), duration: 0.32, stagger: 0.026, ease: 'power2.out' }, at + 0.55);
    tl.fromTo(p.scan, { xPercent: -130, opacity: 1 }, { xPercent: 430, duration: 1.15, ease: 'power2.inOut' }, at + 0.75);
    tl.set(p.scan, { opacity: 0 });
  });
  const st = ScrollTrigger.create({ trigger: box, start: 'top 82%', once: true, onEnter: () => tl.play() });

  const off: (() => void)[] = [];
  if (gate.decorative) {
    parts.forEach(({ c, spot }) => {
      const sx = gsap.quickTo(spot, 'x', { duration: 0.35, ease: 'power3.out' });
      const sy = gsap.quickTo(spot, 'y', { duration: 0.35, ease: 'power3.out' });
      const enter = () => gsap.to(spot, { opacity: 1, duration: 0.3, overwrite: 'auto' });
      const move = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse' || !box.classList.contains('is-done')) return;
        const r = c.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        sx(e.clientX - r.left);
        sy(e.clientY - r.top);
        gsap.to(c, { rotationY: (px - 0.5) * 10, rotationX: (0.5 - py) * 8, y: -6, duration: 0.45, ease: 'power2.out', overwrite: 'auto' });
      };
      const leave = () => {
        gsap.to(spot, { opacity: 0, duration: 0.4, overwrite: 'auto' });
        gsap.to(c, { rotationY: 0, rotationX: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.6)', overwrite: 'auto' });
      };
      c.addEventListener('pointerenter', enter);
      c.addEventListener('pointermove', move);
      c.addEventListener('pointerleave', leave);
      off.push(() => {
        c.removeEventListener('pointerenter', enter);
        c.removeEventListener('pointermove', move);
        c.removeEventListener('pointerleave', leave);
      });
    });
  }

  register(() => {
    st.kill();
    tl.kill();
    off.forEach((f) => f());
    made.forEach((m) => m.remove());
    box.classList.remove('is-wow', 'is-done');
    gsap.set(parts.flatMap((p) => [p.c, ...(p.num ? [p.num] : []), ...p.text]), { clearProps: 'transform,opacity' });
  });
}

/**
 * C10 · Magnetic assembly. Chips start scattered and spinning in 3D and fly into place, scrubbed to the scroll.
 * Once assembled an orange pulse ripples out from the middle. Decorative tier: chips near the cursor are pulled
 * toward it (on an inner layer, so assembly and magnetism never fight over the same transform).
 */
function stack({ gsap, ScrollTrigger, gate }: Ctx): void {
  const list = $('#c10-stack .cs-stack');
  const chips = list ? $$('.stackchip', list) : [];
  if (!list || !chips.length) return;
  const ins = chips.flatMap((c) => {
    const i = $('.stackchip__in', c);
    return i ? [i] : [];
  });
  const glows = ins.map((i) => {
    const g = span('stackchip__glow');
    i.append(g);
    return g;
  });
  list.classList.add('is-wow');
  const rnd = gsap.utils.random;
  const W = () => list.offsetWidth;

  // Scatter sits below the heading (y -20..220), never over it.
  const tl = gsap.timeline({ scrollTrigger: { trigger: list, start: 'top 95%', end: 'top 52%', scrub: 1, invalidateOnRefresh: true } });
  chips.forEach((c, k) => {
    tl.fromTo(
      c,
      { transformPerspective: 800, x: () => rnd(-0.42, 0.42) * W(), y: () => rnd(-20, 220), rotation: () => rnd(-55, 55), rotationX: () => rnd(-70, 70), scale: () => rnd(0.45, 0.8), opacity: 0 },
      { x: 0, y: 0, rotation: 0, rotationX: 0, scale: 1, opacity: 1, duration: 1, ease: 'power3.out' },
      k * 0.07,
    );
  });

  // Ignite once the chips have landed: a pulse ripples out from the centre chip.
  const ripple = gsap.timeline({ paused: true });
  ripple.fromTo(glows, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'power2.out', yoyo: true, repeat: 1, stagger: { each: 0.08, from: 'center' } }, 0);
  ripple.fromTo(ins, { scale: 1 }, { scale: 1.08, duration: 0.25, ease: 'power2.out', yoyo: true, repeat: 1, stagger: { each: 0.08, from: 'center' } }, 0);
  const ign = ScrollTrigger.create({ trigger: list, start: 'top 50%', onEnter: () => ripple.restart() });

  const off: (() => void)[] = [];
  if (gate.decorative && ins.length) {
    const qs = ins.map((i) => ({ x: gsap.quickTo(i, 'x', { duration: 0.5, ease: 'power3.out' }), y: gsap.quickTo(i, 'y', { duration: 0.5, ease: 'power3.out' }) }));
    const R = 150;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      chips.forEach((c, k) => {
        const r = c.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const f = Math.max(0, 1 - Math.hypot(dx, dy) / R);
        const s = f * f * (3 - 2 * f);
        qs[k]?.x(dx * 0.26 * s);
        qs[k]?.y(dy * 0.26 * s);
      });
    };
    const leave = () => qs.forEach((q) => (q.x(0), q.y(0)));
    const zone = list.parentElement ?? list;
    zone.addEventListener('pointermove', move);
    zone.addEventListener('pointerleave', leave);
    off.push(() => {
      zone.removeEventListener('pointermove', move);
      zone.removeEventListener('pointerleave', leave);
    });
  }

  register(() => {
    tl.scrollTrigger?.kill();
    tl.kill();
    ign.kill();
    ripple.kill();
    off.forEach((f) => f());
    glows.forEach((g) => g.remove());
    list.classList.remove('is-wow');
    gsap.set([...chips, ...ins], { clearProps: 'transform,opacity' });
  });
}

/**
 * C11 · Dealing the deck. The member cards drop into a stacked deck at the grid's centre, then are dealt to their
 * places one by one; photos settle from a zoom and names slide up. Decorative tier afterwards: 3D tilt toward the
 * cursor, a light that follows it across the photo, and the other cards dim.
 */
function team({ gsap, ScrollTrigger, gate }: Ctx): void {
  const grid = $('#c11-team .cs-team');
  const cards = grid ? $$('.card-member', grid) : [];
  if (!grid || cards.length < 2) return;
  const n = cards.length;
  const imgs = cards.flatMap((c) => {
    const i = $('.card-member__img', c);
    return i ? [i] : [];
  });
  const texts = cards.flatMap((c) => $$('.card-member__name, .card-member__role', c));
  const spots = cards.map((c) => {
    const s = span('ct-spot');
    ($('.card-member__photo', c) ?? c).append(s);
    return s;
  });
  grid.classList.add('is-wow');
  gsap.set(cards, { opacity: 0 });
  gsap.set(texts, { opacity: 0, y: 12 });

  let tl: gsap.core.Timeline | null = null;
  const deal = () => {
    const g = grid.getBoundingClientRect();
    const cx = g.left + g.width / 2;
    const cy = g.top + g.height / 2;
    const mid = (n - 1) / 2;
    tl = gsap.timeline({
      onComplete: () => {
        gsap.set(cards, { clearProps: 'transform,zIndex,opacity' }); // CSS owns opacity again (sibling dim)
        grid.classList.add('is-live');
      },
    });
    cards.forEach((c, i) => {
      const r = c.getBoundingClientRect();
      const dx = cx - (r.left + r.width / 2);
      const dy = cy - (r.top + r.height / 2);
      const tilt = (i - mid) * 3.5;
      gsap.set(c, { zIndex: n - i, transformPerspective: 1200 });
      // 1 · drop into the deck
      tl!.fromTo(c, { x: dx, y: dy + 80, rotation: tilt * 2, scale: 0.82, opacity: 0 }, { y: dy, rotation: tilt, scale: 0.88, opacity: 1, duration: 0.5, ease: 'power3.out' }, i * 0.06);
      // 2 · deal it out (top card first)
      tl!.to(c, { x: 0, y: 0, rotation: 0, scale: 1, duration: 1, ease: 'expo.out' }, 0.7 + i * 0.14);
      tl!.fromTo(c, { rotationY: 0 }, { rotationY: (dx > 0 ? -1 : 1) * 14, duration: 0.35, ease: 'power2.out', yoyo: true, repeat: 1 }, 0.7 + i * 0.14);
    });
    if (imgs.length) tl.fromTo(imgs, { scale: 1.25 }, { scale: 1, duration: 1.2, ease: 'power3.out', stagger: 0.14 }, 0.75);
    tl.to(texts, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', stagger: 0.05 }, 1.2);
  };
  const st = ScrollTrigger.create({ trigger: grid, start: 'top 78%', once: true, onEnter: deal });

  const off: (() => void)[] = [];
  if (gate.decorative) {
    cards.forEach((c, k) => {
      const spot = spots[k]!;
      const move = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse' || !grid.classList.contains('is-live')) return;
        const r = c.getBoundingClientRect();
        const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
        const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
        gsap.to(c, { transformPerspective: 900, rotationY: (px - 0.5) * 16, rotationX: (0.5 - py) * 12, y: -8, scale: 1.03, duration: 0.45, ease: 'power2.out', overwrite: 'auto' });
        gsap.to(spot, { x: e.clientX - r.left, y: e.clientY - r.top, opacity: 1, duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
      };
      const leave = () => {
        gsap.to(c, { rotationY: 0, rotationX: 0, y: 0, scale: 1, duration: 0.8, ease: 'elastic.out(1, 0.6)', overwrite: 'auto' });
        gsap.to(spot, { opacity: 0, duration: 0.4, overwrite: 'auto' });
      };
      c.addEventListener('pointermove', move);
      c.addEventListener('pointerleave', leave);
      off.push(() => {
        c.removeEventListener('pointermove', move);
        c.removeEventListener('pointerleave', leave);
      });
    });
  }

  register(() => {
    st.kill();
    tl?.kill();
    off.forEach((f) => f());
    spots.forEach((s) => s.remove());
    grid.classList.remove('is-wow', 'is-live');
    gsap.set([...cards, ...imgs, ...texts], { clearProps: 'transform,opacity,zIndex' });
  });
}

/**
 * C4 · Blinds open on the "before". The lead text rises line by line out of a mask; dark slats over the before-image
 * flip open top to bottom, the image settles from a zoom and then drifts with the scroll. In "What it cost" the
 * orange bar grows and each cost item lands in turn with an orange underline.
 */
function problem({ gsap, ScrollTrigger, SplitText }: Ctx): void {
  const sec = $('#c4-problem');
  if (!sec) return;
  const lead = $('.cs-lead', sec);
  const loss = $('.cs-loss', sec);
  const key = $('.cs-loss__k', sec);
  const segs = $$('.cs-loss__seg', sec);
  const seps = $$('.cs-loss__sep', sec);
  const fig = $('.cs-split__fig', sec);
  const media = fig ? $$(':scope > img, :scope > .cs-asset, :scope > .cs-standin, :scope > .cs-blurred', fig) : [];
  const made: HTMLElement[] = [];

  const blinds: HTMLElement[] = [];
  if (fig) {
    const wrap = span('cs-blinds');
    for (let k = 0; k < 8; k++) {
      const b = document.createElement('i');
      wrap.append(b);
      blinds.push(b);
    }
    fig.append(wrap);
    made.push(wrap);
  }
  let bar: HTMLElement | null = null;
  if (loss) {
    bar = span('cs-loss__bar');
    loss.prepend(bar);
    made.push(bar);
    loss.classList.add('is-wow');
  }
  const split = lead ? new SplitText(lead, { type: 'lines', mask: 'lines', linesClass: 'cs-line' }) : null;

  const tl = gsap.timeline({ paused: true });
  if (split) tl.from(split.lines, { yPercent: 105, duration: 0.9, ease: 'power4.out', stagger: 0.09 }, 0);
  if (blinds.length) tl.fromTo(blinds, { transformPerspective: 700, rotationX: 0 }, { rotationX: -92, duration: 0.75, ease: 'power3.inOut', stagger: 0.07 }, 0.15);
  if (media.length) tl.fromTo(media, { scale: 1.28 }, { scale: 1.1, duration: 1.8, ease: 'power3.out' }, 0.15);
  if (bar) tl.fromTo(bar, { scaleY: 0 }, { scaleY: 1, duration: 0.6, ease: 'power3.out' }, 0.5);
  if (key) tl.fromTo(key, { x: -14, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }, 0.65);
  segs.forEach((seg, k) => {
    const at = 0.85 + k * 0.32;
    tl.fromTo(seg, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'back.out(2)' }, at);
    tl.call(() => seg.classList.add('is-hit'), [], at + 0.2);
  });
  if (seps.length) tl.fromTo(seps, { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: 0.32 }, 0.95);
  const st = ScrollTrigger.create({ trigger: sec, start: 'top 72%', once: true, onEnter: () => tl.play() });

  // Gentle drift of the image inside its frame while the section scrolls by (yPercent; scale stays > 1 so no gaps).
  const drift = media.length ? gsap.fromTo(media, { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } }) : null;

  register(() => {
    st.kill();
    tl.kill();
    drift?.scrollTrigger?.kill();
    drift?.kill();
    split?.revert();
    made.forEach((m) => m.remove());
    loss?.classList.remove('is-wow');
    segs.forEach((s) => s.classList.remove('is-hit'));
    gsap.set([...media, ...segs, ...seps, ...(key ? [key] : [])], { clearProps: 'transform,opacity' });
  });
}

/**
 * C5 · Split-flap and impact. Cards slam in from alternating sides and land with a jolt; an orange warning line
 * runs across each top edge; the 01/02/03 numbers spin like a departures board before settling.
 * Decorative tier: the hovered card lifts and shoulders its neighbours aside.
 */
function challenges({ gsap, ScrollTrigger, gate }: Ctx): void {
  const list = $('#c5-challenges .cs-challenges');
  const items = list ? $$('li', list) : [];
  if (!list || !items.length) return;
  const nums = items.map((li) => $('.cs-challenges__n', li));
  const lines = items.map((li) => {
    const l = span('cs-ch-line');
    li.append(l);
    return l;
  });
  list.classList.add('is-wow');

  const tl = gsap.timeline({ paused: true });
  items.forEach((li, i) => {
    const side = i % 2 === 0 ? -1 : 1;
    const at = i * 0.18;
    tl.fromTo(li, { x: side * 180, rotation: side * -5, opacity: 0 }, { x: 0, rotation: 0, opacity: 1, duration: 0.7, ease: 'power4.out' }, at);
    tl.to(li, { keyframes: { x: [side * -7, side * 4, side * -2, 0] }, duration: 0.32, ease: 'none' }, at + 0.55);
    tl.fromTo(lines[i]!, { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: 'power2.inOut' }, at + 0.5);
    const n = nums[i];
    if (n) {
      const final = n.textContent ?? '';
      tl.call(
        () => {
          gsap.fromTo(
            n,
            { transformPerspective: 300, rotationX: 90 },
            {
              rotationX: 0,
              duration: 0.08,
              ease: 'none',
              repeat: 6,
              onRepeat: () => (n.textContent = String(Math.floor(Math.random() * 90) + 10)),
              onComplete: () => {
                n.textContent = final;
                gsap.fromTo(n, { rotationX: 90 }, { rotationX: 0, duration: 0.35, ease: 'back.out(3)' });
              },
            },
          );
        },
        [],
        at + 0.35,
      );
    }
  });
  const st = ScrollTrigger.create({ trigger: list, start: 'top 80%', once: true, onEnter: () => tl.play() });

  const off: (() => void)[] = [];
  if (gate.decorative) {
    items.forEach((li, i) => {
      const enter = () => {
        if (tl.isActive()) return;
        items.forEach((o, k) => {
          if (k === i) gsap.to(o, { y: -8, scale: 1.03, duration: 0.4, ease: 'power3.out', overwrite: 'auto' });
          else gsap.to(o, { x: Math.sign(k - i) * 14, scale: 0.98, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
        });
      };
      const leave = () => gsap.to(items, { x: 0, y: 0, scale: 1, duration: 0.7, ease: 'elastic.out(1, 0.6)', overwrite: 'auto' });
      li.addEventListener('pointerenter', enter);
      li.addEventListener('pointerleave', leave);
      off.push(() => {
        li.removeEventListener('pointerenter', enter);
        li.removeEventListener('pointerleave', leave);
      });
    });
  }

  register(() => {
    st.kill();
    tl.kill();
    off.forEach((f) => f());
    lines.forEach((l) => l.remove());
    list.classList.remove('is-wow');
    gsap.set([...items, ...nums.flatMap((n) => (n ? [n] : []))], { clearProps: 'transform,opacity' });
  });
}

/**
 * C6 · Live pipeline. An orange rail fills down the step circles with the scroll and lights each step as it
 * arrives; the diagram node for that step lights with it. The diagram builds in, then data packets flow
 * Sources → Harness → Outputs while it is on screen, the receiving node pulsing on each arrival.
 * Hovering a step lights its node (fine pointer).
 */
function approach({ gsap, ScrollTrigger, gate }: Ctx): void {
  const sec = $('#c6-approach');
  const ol = sec ? $('.cs-steps', sec) : null;
  const steps = ol ? $$(':scope > li', ol) : [];
  if (!sec || !ol || steps.length < 2) return;
  const art = $('.cs-diagram__art', sec);
  const nodes = art ? $$('.cs-node', art) : [];
  const edges = art ? $$('.cs-edge', art) : [];
  const made: HTMLElement[] = [];

  const rail = span('cs-rail');
  const fill = document.createElement('i');
  rail.append(fill);
  ol.prepend(rail);
  made.push(rail);
  ol.classList.add('is-wow');
  art?.classList.add('is-wow');

  // Rail spans first circle centre → last circle centre.
  const place = () => {
    const first = $('.cs-steps__n', steps[0]!);
    const last = $('.cs-steps__n', steps[steps.length - 1]!);
    if (!first || !last) return;
    const o = ol.getBoundingClientRect().top;
    const mid = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      return r.top + r.height / 2 - o; // centre is unaffected by the circles' scale
    };
    const top = mid(first);
    rail.style.top = `${top}px`;
    rail.style.height = `${mid(last) - top}px`;
  };
  place();

  let lit = -1;
  const light = (k: number) => {
    if (k === lit) return;
    lit = k;
    steps.forEach((s, i) => s.classList.toggle('is-on', i <= k));
    nodes.forEach((n) => n.classList.toggle('is-lit', Number(n.dataset.step) === k));
  };
  light(0);
  const railTw = gsap.fromTo(
    fill,
    { scaleY: 0 },
    {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: ol,
        start: 'top 65%',
        end: 'bottom 55%',
        scrub: 0.6,
        onRefresh: place,
        onUpdate: (self) => light(Math.min(steps.length - 1, Math.floor(self.progress * (steps.length - 1) + 0.15))),
      },
    },
  );

  // Diagram build + packet flow
  const build = gsap.timeline({ paused: true });
  const packets: HTMLElement[] = [];
  const flows: gsap.core.Timeline[] = [];
  if (art && nodes.length) {
    nodes.forEach((n, i) => {
      build.fromTo(n, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.55, ease: 'back.out(2)' }, i * 0.32);
      const e = edges[i];
      if (e) {
        const axis = e.offsetHeight > e.offsetWidth ? 'scaleY' : 'scaleX'; // phones stack the diagram vertically
        build.fromTo(e, { [axis]: 0 }, { [axis]: 1, duration: 0.35, ease: 'power2.out' }, i * 0.32 + 0.3);
      }
    });
    edges.forEach((e, i) => {
      const p = span('cs-packet');
      e.append(p);
      packets.push(p);
      made.push(p);
      const target = nodes[i + 1];
      const loop = gsap.timeline({ repeat: -1, repeatDelay: 0.5, delay: i * 0.8, paused: true });
      const down = () => e.offsetHeight > e.offsetWidth;
      loop.fromTo(p, { x: 0, y: 0 }, { x: () => (down() ? 0 : e.offsetWidth), y: () => (down() ? e.offsetHeight : 0), duration: 1.1, ease: 'power1.inOut' }, 0);
      loop.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0);
      loop.to(p, { opacity: 0, duration: 0.2 }, 0.9);
      if (target) loop.call(() => void gsap.fromTo(target, { scale: 1.1 }, { scale: 1, duration: 0.5, ease: 'power2.out', overwrite: 'auto' }), [], 1.1); // receiving node pulses on arrival
      flows.push(loop);
    });
  }
  const stA = art
    ? ScrollTrigger.create({
        trigger: art,
        start: 'top 85%',
        end: 'bottom top',
        onEnter: () => {
          build.play();
          flows.forEach((f) => f.play());
        },
        onEnterBack: () => flows.forEach((f) => f.play()),
        onLeave: () => flows.forEach((f) => f.pause()),
        onLeaveBack: () => flows.forEach((f) => f.pause()),
      })
    : null;

  const off: (() => void)[] = [];
  if (gate.decorative) {
    steps.forEach((s, i) => {
      const n = nodes.find((x) => Number(x.dataset.step) === i);
      if (!n) return;
      const on = () => n.classList.add('is-hot');
      const no = () => n.classList.remove('is-hot');
      s.addEventListener('pointerenter', on);
      s.addEventListener('pointerleave', no);
      off.push(() => {
        s.removeEventListener('pointerenter', on);
        s.removeEventListener('pointerleave', no);
      });
    });
  }

  register(() => {
    railTw.scrollTrigger?.kill();
    railTw.kill();
    stA?.kill();
    build.kill();
    flows.forEach((f) => f.kill());
    off.forEach((f) => f());
    made.forEach((m) => m.remove());
    ol.classList.remove('is-wow');
    art?.classList.remove('is-wow');
    steps.forEach((s) => s.classList.remove('is-on'));
    nodes.forEach((n) => n.classList.remove('is-lit', 'is-hot'));
    gsap.set([...nodes, ...edges], { clearProps: 'transform,opacity' });
  });
}
