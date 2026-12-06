import { MARK_BLACK_PATH, MARK_CENTER, MARK_ORANGE_PATH } from '@/lib/brand/mark';

/** Texture covers SPAN artwork units centred on the mark (mark is 1600 wide), so refraction/glow have room outside it. */
export const SDF_SPAN = 2600;

/** Felzenszwalb exact 1-D squared distance transform (in place over f, using scratch arrays). */
function edt1d(f: Float64Array, n: number, d: Float64Array, v: Int32Array, z: Float64Array) {
  let k = 0;
  v[0] = 0;
  z[0] = -Infinity;
  z[1] = Infinity;
  for (let q = 1; q < n; q++) {
    let s: number;
    for (;;) {
      const p = v[k]!;
      s = (f[q]! + q * q - (f[p]! + p * p)) / (2 * q - 2 * p);
      if (s <= z[k]!) k--;
      else break;
    }
    k++;
    v[k] = q;
    z[k] = s;
    z[k + 1] = Infinity;
  }
  k = 0;
  for (let q = 0; q < n; q++) {
    while (z[k + 1]! < q) k++;
    const p = v[k]!;
    d[q] = (q - p) * (q - p) + f[p]!;
  }
}

function edt2d(mask: Uint8Array, n: number, feature: 0 | 1): Float64Array {
  // squared distance (texels²) from every cell to the nearest cell whose mask === feature
  const INF = 1e12;
  const g = new Float64Array(n * n);
  for (let i = 0; i < n * n; i++) g[i] = mask[i] === feature ? 0 : INF;
  const f = new Float64Array(n), d = new Float64Array(n), v = new Int32Array(n), z = new Float64Array(n + 1);
  for (let x = 0; x < n; x++) {
    for (let y = 0; y < n; y++) f[y] = g[y * n + x]!;
    edt1d(f, n, d, v, z);
    for (let y = 0; y < n; y++) g[y * n + x] = d[y]!;
  }
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) f[x] = g[y * n + x]!;
    edt1d(f, n, d, v, z);
    for (let x = 0; x < n; x++) g[y * n + x] = d[x]!;
  }
  return g;
}

function toHalf(val: number): number {
  // float32 → float16 bits (round-to-nearest, no denormal care needed for our range)
  const f32 = new Float32Array(1), u32 = new Uint32Array(f32.buffer);
  f32[0] = val;
  const x = u32[0]!;
  const sign = (x >>> 16) & 0x8000;
  let exp = ((x >>> 23) & 0xff) - 127 + 15;
  let man = x & 0x7fffff;
  if (exp <= 0) return sign;
  if (exp >= 31) return sign | 0x7bff;
  man += 0x1000;
  if (man & 0x800000) { man = 0; exp++; }
  return sign | (exp << 10) | (man >> 13);
}

export type MarkSdf = {
  size: number;
  /** RGBA half-float: R = signed distance to the orange wedge, G = to the black triangle, in artwork units / 100. */
  data: Uint16Array;
  /** Sample points (artwork units relative to the mark centre) + shape id (0 orange, 1 black). */
  sample: (count: number, seed?: number) => { pts: Float32Array; shape: Float32Array; seeds: Float32Array };
};

export function buildMarkSdf(size: number): MarkSdf {
  const cv = document.createElement('canvas');
  cv.width = cv.height = size;
  const ctx = cv.getContext('2d', { willReadFrequently: true })!;
  const k = size / SDF_SPAN;
  const dists: Float32Array[] = [];
  const masks: Uint8Array[] = [];
  for (const path of [MARK_ORANGE_PATH, MARK_BLACK_PATH]) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, size, size);
    ctx.setTransform(k, 0, 0, k, size / 2 - MARK_CENTER.x * k, size / 2 - MARK_CENTER.y * k);
    ctx.fillStyle = '#fff';
    ctx.fill(new Path2D(path));
    const px = ctx.getImageData(0, 0, size, size).data;
    const mask = new Uint8Array(size * size);
    for (let i = 0; i < size * size; i++) mask[i] = px[i * 4 + 3]! > 127 ? 1 : 0;
    const dOut = edt2d(mask, size, 1); // distance to nearest inside cell, for outside cells
    const dIn = edt2d(mask, size, 0); // distance to nearest outside cell, for inside cells
    const sd = new Float32Array(size * size);
    for (let i = 0; i < size * size; i++) {
      // texel → artwork units; ±0.5 texel puts the zero crossing on the pixel edge
      sd[i] = (mask[i] ? -(Math.sqrt(dIn[i]!) - 0.5) : Math.sqrt(dOut[i]!) - 0.5) / k;
    }
    dists.push(sd);
    masks.push(mask);
  }
  const data = new Uint16Array(size * size * 4);
  const one = toHalf(1);
  for (let i = 0; i < size * size; i++) {
    data[i * 4] = toHalf(dists[0]![i]! / 100);
    data[i * 4 + 1] = toHalf(dists[1]![i]! / 100);
    data[i * 4 + 2] = 0;
    data[i * 4 + 3] = one;
  }
  const sample = (count: number, seed = 12345) => {
    let s = seed;
    const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
    const inside: number[][] = [[], []];
    const edge: number[][] = [[], []];
    for (let sh = 0; sh < 2; sh++) {
      const m = masks[sh]!;
      for (let y = 1; y < size - 1; y++) {
        for (let x = 1; x < size - 1; x++) {
          const i = y * size + x;
          if (!m[i]) continue;
          inside[sh]!.push(i);
          if (!m[i - 1] || !m[i + 1] || !m[i - size] || !m[i + size]) edge[sh]!.push(i);
        }
      }
    }
    const areas = [inside[0]!.length, inside[1]!.length];
    const pts = new Float32Array(count * 2), shape = new Float32Array(count), seeds = new Float32Array(count);
    for (let n = 0; n < count; n++) {
      const sh = rnd() * (areas[0]! + areas[1]!) < areas[0]! ? 0 : 1;
      const list = rnd() < 0.3 ? edge[sh]! : inside[sh]!;
      const i = list[Math.floor(rnd() * list.length)]!;
      const tx = (i % size) + rnd(), ty = Math.floor(i / size) + rnd();
      pts[n * 2] = (tx - size / 2) / k; // artwork units relative to the centre
      pts[n * 2 + 1] = (ty - size / 2) / k;
      shape[n] = sh;
      seeds[n] = rnd();
    }
    return { pts, shape, seeds };
  };
  return { size, data, sample };
}
