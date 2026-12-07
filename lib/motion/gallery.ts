import { $, $$, type Ctx } from './util';
import { register } from './registry';

/**
 * Wow 7 · C8 screen reel (case studies). Transform/opacity only (R-M12); never blurs (R-M14).
 * Desktop + pins: the gallery pins and vertical scroll drives the track sideways along a curved 3D arc. The centred
 *   screen faces the viewer; neighbours swing away, recede and dim; the image inside each frame drifts (parallax).
 *   Screens still to come sit under a dark "lid" with their number; an orange beam wipes it off as they reach centre.
 *   A counter + progress line track the reel; ← / → glide one screen. Decorative tier: the centred screen tilts
 *   toward the pointer with a soft glare.
 * Below 1024px: native swipe stays (scroll-snap centred) and the same arc/depth/dim follows the native scroll.
 * Reduced motion / no JS: never loads; the plain snap-scroll gallery is complete.
 */
export function galleryReel({ gsap, ScrollTrigger, gate, lenis }: Ctx): void {
  const sec = $('#c8-gallery');
  const track = sec ? $('.c8-track', sec) : null;
  const shots = track ? $$('.c8-shot', track) : [];
  if (!sec || !track || shots.length < 2) return;
  const n = shots.length;
  const pad = (k: number) => String(k).padStart(2, '0');

  const items = shots.flatMap((shot, i) => {
    const device = $('.c8-device', shot);
    if (!device) return [];
    const img = $('.c8-device > img, .c8-device .cs-blurred > img', shot);
    const lid = document.createElement('span');
    lid.className = 'c8-lid';
    lid.setAttribute('aria-hidden', 'true');
    lid.dataset.n = pad(i + 1);
    const glare = document.createElement('span');
    glare.className = 'c8-glare';
    glare.setAttribute('aria-hidden', 'true');
    device.append(lid, glare);
    return [{ shot, device, img, lid, glare }];
  });
  if (items.length < 2) return;

  // HUD: 01 / 04 + progress line (decorative; the nav buttons carry the accessible names)
  const hud = document.createElement('div');
  hud.className = 'c8-hud';
  hud.setAttribute('aria-hidden', 'true');
  const count = document.createElement('b');
  count.textContent = '01';
  const total = document.createElement('span');
  total.textContent = ` / ${pad(n)}`;
  const bar = document.createElement('span');
  bar.className = 'c8-bar';
  const fill = document.createElement('i');
  bar.append(fill);
  const nums = document.createElement('span');
  nums.className = 'c8-count';
  nums.append(count, total);
  hud.append(nums, bar);
  $('.c8-nav', sec)?.before(hud);

  let centers: number[] = [];
  let step = 1;
  let vw = 1;
  const measure = () => {
    vw = document.documentElement.clientWidth;
    centers = items.map((it) => it.shot.offsetLeft + it.shot.offsetWidth / 2);
    step = (centers[1] ?? 0) - (centers[0] ?? 0) || 1;
  };

  const tilt = { x: 0, y: 0, h: 0 };
  let ptr = { x: 0.5, y: 0.5 };
  let active = -1;
  const clamp = gsap.utils.clamp;
  const render = (x: number, lids: boolean, progress: number) => {
    let best = Infinity;
    let now = 0;
    items.forEach((it, i) => {
      const d = ((centers[i] ?? 0) + x - vw / 2) / step; // 0 = centred, ±1 = one screen away
      const a = Math.abs(d);
      if (a < best) {
        best = a;
        now = i;
      }
      const c = clamp(-1.4, 1.4, d);
      const near = a < 0.6 ? 1 - a / 0.6 : 0;
      gsap.set(it.device, {
        transformPerspective: 1400,
        rotationY: -c * 22 + tilt.y * near,
        rotationX: tilt.x * near,
        z: -Math.min(a, 1.4) * 150,
        opacity: 1 - Math.min(a, 1.4) * 0.14, // light dim only: a strong fade turns the dark lids grey on the light page
      });
      if (it.img) gsap.set(it.img, { xPercent: -c * 5, scale: 1.14 });
      if (lids) {
        const cover = clamp(0, 1, (d - 0.4) / 0.75);
        gsap.set(it.lid, { xPercent: -100 * (1 - cover), opacity: cover > 0 ? 1 : 0 }); // fully open: hide, so its beam never rims the screen
      }
      gsap.set(it.glare, { opacity: tilt.h * near * 0.9, xPercent: (ptr.x - 0.5) * 60, yPercent: (ptr.y - 0.5) * 60 });
    });
    gsap.set(fill, { scaleX: clamp(0, 1, progress) });
    if (now !== active) {
      active = now;
      count.textContent = pad(now + 1);
      items.forEach((it, i) => it.shot.classList.toggle('is-active', i === now));
    }
  };

  /**
   * Mouse control shared by both layouts: press-and-drag moves the screens (a quick flick goes one further),
   * clicking a side screen brings it to centre. Touch keeps native swipe. Decorative tier adds an orange cursor
   * bubble ("Drag" / "View"). Returns its undo.
   */
  const mouse = (h: {
    canStart: () => boolean;
    start: () => void;
    drag: (dx: number) => void;
    release: (flick: -1 | 0 | 1) => void;
    pick: (i: number) => void;
  }) => {
    sec.classList.add('can-drag');
    let d: { id: number; x0: number; moved: boolean; lastX: number; lastT: number; v: number } | null = null;
    let suppress = false;
    let downIdx = -1; // pointer capture retargets the click to the track, so remember what was pressed
    const bub = document.createElement('div');
    bub.className = 'c8-cursor';
    bub.setAttribute('aria-hidden', 'true');
    const label = document.createElement('span');
    label.textContent = 'Drag';
    bub.append(label);
    const fancy = gate.decorative;
    if (fancy) {
      document.body.append(bub);
      sec.classList.add('has-cursor');
      gsap.set(bub, { scale: 0.3, opacity: 0 });
    }
    const bx = gsap.quickTo(bub, 'x', { duration: 0.35, ease: 'power3.out' });
    const by = gsap.quickTo(bub, 'y', { duration: 0.35, ease: 'power3.out' });
    const indexOf = (t: EventTarget | null) => {
      const shot = t instanceof Element ? t.closest('.c8-shot') : null;
      return shot ? items.findIndex((it) => it.shot === shot) : -1;
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0 || !h.canStart()) return;
      e.preventDefault(); // no text selection / native image drag
      downIdx = indexOf(e.target);
      d = { id: e.pointerId, x0: e.clientX, moved: false, lastX: e.clientX, lastT: performance.now(), v: 0 };
      track.setPointerCapture(e.pointerId);
      h.start();
      if (fancy) gsap.to(bub, { scale: 0.82, duration: 0.25, ease: 'power2.out' });
    };
    const onMove = (e: PointerEvent) => {
      if (fancy && e.pointerType === 'mouse') {
        bx(e.clientX);
        by(e.clientY);
        if (!d) {
          const i = indexOf(e.target);
          label.textContent = i >= 0 && i !== active ? 'View' : 'Drag';
        }
      }
      if (!d || e.pointerId !== d.id) return;
      const dx = e.clientX - d.x0;
      if (!d.moved && Math.abs(dx) > 6) {
        d.moved = true;
        sec.classList.add('is-dragging');
        label.textContent = '← →';
      }
      if (!d.moved) return;
      const now = performance.now();
      d.v = (e.clientX - d.lastX) / Math.max(1, now - d.lastT);
      d.lastX = e.clientX;
      d.lastT = now;
      h.drag(dx);
    };
    const onUp = (e: PointerEvent) => {
      if (!d || e.pointerId !== d.id) return;
      const was = d;
      d = null;
      sec.classList.remove('is-dragging');
      if (fancy) gsap.to(bub, { scale: 1, duration: 0.3, ease: 'back.out(2)' });
      label.textContent = 'Drag';
      if (!was.moved) return;
      suppress = true; // the click that follows a drag must not "pick" a screen
      setTimeout(() => (suppress = false), 0);
      h.release(Math.abs(was.v) > 0.45 ? (was.v < 0 ? 1 : -1) : 0); // drag left = next
    };
    const onClick = (e: MouseEvent) => {
      if (suppress) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      const t = indexOf(e.target);
      const i = t >= 0 ? t : downIdx;
      downIdx = -1;
      if (i >= 0 && i !== active) h.pick(i);
    };
    const onEnter = (e: PointerEvent) => {
      if (!fancy || e.pointerType !== 'mouse') return;
      gsap.set(bub, { x: e.clientX, y: e.clientY });
      gsap.to(bub, { scale: 1, opacity: 1, duration: 0.3, ease: 'power3.out' });
    };
    const onExit = () => {
      if (fancy) gsap.to(bub, { scale: 0.3, opacity: 0, duration: 0.25, ease: 'power2.in' });
    };
    track.addEventListener('pointerdown', onDown);
    track.addEventListener('pointermove', onMove);
    track.addEventListener('pointerup', onUp);
    track.addEventListener('pointercancel', onUp);
    track.addEventListener('click', onClick, true);
    track.addEventListener('pointerenter', onEnter);
    track.addEventListener('pointerleave', onExit);
    return () => {
      track.removeEventListener('pointerdown', onDown);
      track.removeEventListener('pointermove', onMove);
      track.removeEventListener('pointerup', onUp);
      track.removeEventListener('pointercancel', onUp);
      track.removeEventListener('click', onClick, true);
      track.removeEventListener('pointerenter', onEnter);
      track.removeEventListener('pointerleave', onExit);
      bub.remove();
      sec.classList.remove('can-drag', 'has-cursor', 'is-dragging');
    };
  };

  const mm = gsap.matchMedia();

  // ---- Desktop: pinned reel ----
  mm.add('(min-width: 1024px)', () => {
    if (!gate.pins) return;
    sec.classList.add('is-reel');
    measure();
    const xs = () => vw / 2 - (centers[0] ?? 0);
    const xe = () => vw / 2 - (centers[n - 1] ?? 0);
    const tw = gsap.fromTo(
      track,
      { x: () => xs() },
      {
        x: () => xe(),
        ease: 'none',
        scrollTrigger: { trigger: sec, start: 'center center', end: () => `+=${Math.round((xs() - xe()) * 1.15)}`, pin: true, scrub: 0.8, anticipatePin: 1, invalidateOnRefresh: true, onRefreshInit: measure },
      },
    );
    const st = tw.scrollTrigger!;
    const tick = () => {
      const x = gsap.getProperty(track, 'x') as number;
      render(x, true, (x - xs()) / (xe() - xs() || 1));
    };
    tick();
    const live = ScrollTrigger.create({
      trigger: sec.parentElement ?? sec, // the pin spacer, so the ticker runs for the whole pinned stretch
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => (self.isActive ? gsap.ticker.add(tick) : gsap.ticker.remove(tick)),
    });

    // ← / → glide one screen (capture on the buttons so React's scrollBy handler stays for the non-reel layout)
    const navs = $$<HTMLButtonElement>('.c8-nav button', sec);
    const yOf = (i: number) => st.start + (st.end - st.start) * (clamp(0, n - 1, i) / (n - 1));
    const glide = (y: number, duration = 1.1) => (lenis ? lenis.scrollTo(y, { duration }) : window.scrollTo({ top: y, behavior: 'smooth' }));
    const onNav = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
      const dir = e.currentTarget === navs[0] ? -1 : 1;
      glide(yOf(active + dir));
    };
    navs.forEach((b) => b.addEventListener('click', onNav));

    // Mouse drag scrubs the pinned stretch: 1 px of drag = 1 px of track travel (the scrub smoothing adds inertia).
    const now = () => (lenis ? lenis.targetScroll : window.scrollY);
    let y0 = 0;
    const undoMouse = mouse({
      canStart: () => now() >= st.start - 4 && now() <= st.end + 4, // only while the reel is on stage
      start: () => {
        y0 = now();
      },
      drag: (dx) => {
        const y = clamp(st.start, st.end, y0 - dx * ((st.end - st.start) / (xs() - xe() || 1)));
        if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
        else window.scrollTo(0, y);
      },
      release: (flick) => {
        const raw = ((now() - st.start) / (st.end - st.start || 1)) * (n - 1);
        glide(yOf(flick > 0 ? Math.ceil(raw) : flick < 0 ? Math.floor(raw) : Math.round(raw)), 0.8);
      },
      pick: (i) => glide(yOf(i), 0.9),
    });

    // Decorative tier: the centred screen leans toward the pointer and catches a glare.
    const qx = gsap.quickTo(tilt, 'x', { duration: 0.6, ease: 'power3.out' });
    const qy = gsap.quickTo(tilt, 'y', { duration: 0.6, ease: 'power3.out' });
    const qh = gsap.quickTo(tilt, 'h', { duration: 0.4, ease: 'power2.out' });
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const dev = items[active]?.device;
      if (!dev) return;
      const r = dev.getBoundingClientRect();
      const px = clamp(0, 1, (e.clientX - r.left) / r.width);
      const py = clamp(0, 1, (e.clientY - r.top) / r.height);
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      ptr = { x: px, y: py };
      qy(inside ? (px - 0.5) * 10 : 0);
      qx(inside ? -(py - 0.5) * 8 : 0);
      qh(inside ? 1 : 0);
    };
    const onLeave = () => {
      qx(0);
      qy(0);
      qh(0);
    };
    if (gate.decorative) {
      sec.addEventListener('pointermove', onMove);
      sec.addEventListener('pointerleave', onLeave);
    }

    return () => {
      gsap.ticker.remove(tick);
      live.kill();
      tw.scrollTrigger?.kill();
      tw.kill();
      navs.forEach((b) => b.removeEventListener('click', onNav));
      undoMouse();
      sec.removeEventListener('pointermove', onMove);
      sec.removeEventListener('pointerleave', onLeave);
      sec.classList.remove('is-reel');
      gsap.set(track, { clearProps: 'transform' });
      reset();
    };
  });

  // ---- Below desktop: native swipe + arc ----
  mm.add('(max-width: 1023px)', () => {
    sec.classList.add('is-flow');
    measure();
    let raf = 0;
    const draw = () => {
      raf = 0;
      const max = track.scrollWidth - track.clientWidth || 1;
      render(-track.scrollLeft, false, track.scrollLeft / max);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const onResize = () => {
      measure();
      onScroll();
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    draw();

    // Mouse drag on the native track (touch keeps its own swipe): snap is paused while dragging, then we glide to a screen.
    const leftOf = (i: number) => (centers[clamp(0, n - 1, i)] ?? 0) - vw / 2;
    const goTo = (i: number) => {
      track.style.scrollSnapType = '';
      track.scrollTo({ left: leftOf(i), behavior: 'smooth' });
    };
    let left0 = 0;
    const undoMouse = mouse({
      canStart: () => true,
      start: () => {
        left0 = track.scrollLeft;
      },
      drag: (dx) => {
        track.style.scrollSnapType = 'none';
        track.scrollLeft = left0 - dx;
      },
      release: (flick) => {
        const raw = (track.scrollLeft + vw / 2 - (centers[0] ?? 0)) / step;
        goTo(flick > 0 ? Math.ceil(raw) : flick < 0 ? Math.floor(raw) : Math.round(raw));
      },
      pick: goTo,
    });
    return () => {
      undoMouse();
      track.style.scrollSnapType = '';
      cancelAnimationFrame(raf);
      track.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      sec.classList.remove('is-flow');
      reset();
    };
  });

  function reset() {
    active = -1;
    count.textContent = '01';
    items.forEach((it) => it.shot.classList.remove('is-active'));
    gsap.set([...items.map((it) => it.device), ...items.flatMap((it) => (it.img ? [it.img] : [])), ...items.map((it) => it.lid), ...items.map((it) => it.glare), fill], { clearProps: 'transform,opacity' });
  }

  register(() => {
    mm.revert();
    hud.remove();
    items.forEach((it) => {
      it.lid.remove();
      it.glare.remove();
    });
  });
}
