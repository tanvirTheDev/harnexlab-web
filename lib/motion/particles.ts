import { $, $$, type Ctx } from './util';
import { register } from './registry';

type P = { sx: number; sy: number; tx: number; ty: number; delay: number; dur: number; swirl: number; size: number; px: number; py: number };

const MAX_PER_STAT = 520;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);

/** Sample the exact glyph shape of an element's text (its real font, size and position) into target points. */
function sample(el: HTMLElement, origin: DOMRect): { pts: { x: number; y: number }[]; rect: DOMRect } | null {
  const text = el.textContent ?? '';
  const node = el.firstChild;
  if (!text.trim() || !node) return null;
  const range = document.createRange();
  range.selectNodeContents(el);
  const rect = range.getBoundingClientRect();
  if (!rect.width) return null;
  const cs = getComputedStyle(el);
  const pad = 4;
  const c = document.createElement('canvas');
  c.width = Math.ceil(rect.width + pad * 2);
  c.height = Math.ceil(rect.height + pad * 2);
  const g = c.getContext('2d', { willReadFrequently: true });
  if (!g) return null;
  g.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  if ('letterSpacing' in g) (g as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing;
  g.textBaseline = 'alphabetic';
  g.fillStyle = '#fff';
  const m = g.measureText(text);
  g.fillText(text, pad, pad + m.fontBoundingBoxAscent);
  const { data } = g.getImageData(0, 0, c.width, c.height);
  let step = 2;
  let pts: { x: number; y: number }[] = [];
  do {
    pts = [];
    for (let y = 0; y < c.height; y += step)
      for (let x = 0; x < c.width; x += step) if (data[(y * c.width + x) * 4 + 3]! > 140) pts.push({ x: rect.left - origin.left - pad + x, y: rect.top - origin.top - pad + y });
    step++;
  } while (pts.length > MAX_PER_STAT && step < 9);
  return { pts, rect };
}

/**
 * Wow 4 · Particle stats (home H5). Decorative tier only (desktop + fine pointer, not reduced, not Save-Data).
 * On first view, sparks stream in and settle into the exact glyph shapes of 25 / 15 / 375+ / 35+, then hand over to
 * the real SSR text (opacity cross-fade) and the canvas is removed. One canvas, one rAF loop for ~2 s, then nothing.
 * Lower tiers keep the M5 count-up (countup.ts skips numbers claimed here via data-pfx).
 */
export function particleStats({ gsap, ScrollTrigger, gate }: Ctx): void {
  const sec = $('#h5-stats');
  if (!sec || !gate.decorative) return;
  const nums = $$('.stat__value[data-final]', sec);
  if (!nums.length) return;
  nums.forEach((n) => (n.dataset.pfx = '1'));
  gsap.set(nums, { opacity: 0 });

  let raf = 0;
  let canvas: HTMLCanvasElement | null = null;

  const run = () => {
    const origin = sec.getBoundingClientRect();
    const dpr = Math.min(2, devicePixelRatio || 1);
    canvas = document.createElement('canvas');
    canvas.className = 'pfx-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.width = Math.round(origin.width * dpr);
    canvas.height = Math.round(origin.height * dpr);
    sec.appendChild(canvas);
    const g = canvas.getContext('2d');
    if (!g) return;
    g.scale(dpr, dpr);

    const parts: P[] = [];
    const cx = origin.width / 2;
    const cy = origin.height / 2;
    nums.forEach((el, k) => {
      const s = sample(el, origin);
      if (!s) return;
      s.pts.forEach((t) => {
        const a = Math.random() * Math.PI * 2;
        const r = 120 + Math.random() * Math.max(origin.width, 600) * 0.55;
        parts.push({
          sx: cx + Math.cos(a) * r, sy: cy + Math.sin(a) * r * 0.5,
          tx: t.x, ty: t.y, delay: k * 0.12 + Math.random() * 0.45, dur: 0.9 + Math.random() * 0.6,
          swirl: (Math.random() - 0.5) * 160, size: 1.2 + Math.random() * 1.1, px: NaN, py: NaN,
        });
      });
    });

    const total = Math.max(...parts.map((p) => p.delay + p.dur)) + 0.25;
    const t0 = performance.now();
    let handed = false;
    const frame = (now: number) => {
      const el = (now - t0) / 1000;
      g.clearRect(0, 0, origin.width, origin.height);
      g.globalCompositeOperation = 'lighter';
      for (const p of parts) {
        const t = Math.min(1, Math.max(0, (el - p.delay) / p.dur));
        if (t <= 0) continue;
        const e = easeOut(t);
        const arc = Math.sin(t * Math.PI) * p.swirl;
        const x = p.sx + (p.tx - p.sx) * e + arc;
        const y = p.sy + (p.ty - p.sy) * e - arc * 0.35;
        // orange spark in flight → warm white when settled
        const settle = t > 0.92 ? (t - 0.92) / 0.08 : 0;
        g.strokeStyle = settle ? `rgba(255, ${Math.round(150 + 90 * settle)}, ${Math.round(80 + 150 * settle)}, 0.9)` : 'rgba(255, 110, 30, 0.85)';
        g.lineWidth = p.size;
        g.beginPath();
        let fx = Number.isNaN(p.px) ? x : p.px;
        let fy = Number.isNaN(p.py) ? y : p.py;
        const len = Math.hypot(x - fx, y - fy);
        if (len > 22) {
          fx = x + ((fx - x) / len) * 22;
          fy = y + ((fy - y) / len) * 22;
        }
        g.moveTo(fx, fy);
        g.lineTo(x + 0.01, y + 0.01);
        g.stroke();
        p.px = x;
        p.py = y;
      }
      if (!handed && el > total - 0.35) {
        handed = true;
        gsap.to(nums, { opacity: 1, duration: 0.5, ease: 'power2.out' });
        gsap.to(canvas, { opacity: 0, duration: 0.6, ease: 'power2.in', onComplete: stop });
      }
      if (el < total + 0.8) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
  };

  const stop = () => {
    cancelAnimationFrame(raf);
    canvas?.remove();
    canvas = null;
  };

  const st = ScrollTrigger.create({ trigger: sec, start: 'top 78%', once: true, onEnter: run });
  register(() => {
    st.kill();
    stop();
    nums.forEach((n) => delete n.dataset.pfx);
    gsap.set(nums, { clearProps: 'opacity' });
  });
}
