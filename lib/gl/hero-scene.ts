import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  DataTexture,
  HalfFloatType,
  LinearFilter,
  RGBAFormat,
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  Points,
  Scene,
  ShaderMaterial,
  Texture,
  Vector2,
  Vector3,
  VideoTexture,
  WebGLRenderer,
} from 'three';
import { MARK_HEIGHT } from '@/lib/brand/mark';
import { buildMarkSdf, SDF_SPAN } from '@/lib/gl/mark-sdf';
import { register } from '@/lib/motion/registry';

/**
 * Home hero WebGL scene (lazy chunk). One fullscreen pass + one Points pass:
 *   1. the hero video (or poster until it plays) is drawn cover-fit;
 *   2. the Harnexlab mark (orange wedge + black triangle, exact brand shapes via an SDF texture) is liquid glass that refracts that video (SDF, analytic);
 *   3. particles converge into the mark, then thin out to ambient sparkle;
 *   4. desktop: a small glass lens follows the cursor.
 * Everything is HTML-first: if anything here fails the poster/video + CSS overlay remain.
 */

export type HeroSceneOpts = {
  tier: 2 | 3;
  section: HTMLElement;
  mediaEl: HTMLElement;
  video: HTMLVideoElement;
  canvas: HTMLCanvasElement;
  poster: HTMLImageElement;
  onDowngrade: () => void;
};

const MARK_H = MARK_HEIGHT; // artwork units, y 83…1515

const VERT = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uTexSize;
uniform vec2 uRes;      // css px
uniform float uTime;
uniform float uGlass;   // 0..1 glass fills in
uniform vec3 uMark;     // cx, cy, S (css px, y down)
uniform vec3 uMouse;    // x, y (css px, y down), strength 0..1
uniform float uFull;    // 1 = tier 3 (chroma, frost, wobble, lens)

uniform sampler2D uSdf;  // RG half-float: R = orange wedge, G = black triangle (artwork units / 100, negative inside)
uniform vec2 uOffA;      // css px float/parallax offsets, independent per shape
uniform vec2 uOffB;
const float SPAN = ${SDF_SPAN.toFixed(1)};
float sdTex(vec2 p, vec2 off, float ch){
  float sc = uMark.z / ${MARK_H.toFixed(1)};
  vec2 uv = (p - uMark.xy - off) / sc / SPAN + .5;
  vec2 ex = max(abs(uv - .5) - .5, 0.);
  vec2 t = texture2D(uSdf, clamp(uv, 0., 1.)).rg * 100.;
  return ((ch < .5 ? t.x : t.y) + length(ex) * SPAN) * sc;
}
float dA(vec2 p){ return sdTex(p, uOffA, 0.); }
float dB(vec2 p){ return sdTex(p, uOffB, 1.); }
float markSdf(vec2 p){ return min(dA(p), dB(p)); }

vec2 coverUv(vec2 uv){
  float ra = uRes.x / uRes.y, rv = uTexSize.x / uTexSize.y;
  vec2 s = ra > rv ? vec2(1., rv/ra) : vec2(ra/rv, 1.);
  return (uv - .5) * s + .5;
}
vec3 vid(vec2 pPx){ // pPx in css px, y down
  vec2 uv = vec2(pPx.x / uRes.x, 1. - pPx.y / uRes.y);
  vec3 c = texture2D(uTex, coverUv(clamp(uv, 0., 1.))).rgb;
  // calm backdrop where the mark sits: busy detail recedes so the logo reads first
  vec2 r = (pPx - uMark.xy) / uMark.z;
  float calm = 1. - .5 * (1. - smoothstep(.35, 1.25, length(r * vec2(.9, 1.15))));
  return c * calm;
}

void main(){
  vec2 p = vec2(vUv.x * uRes.x, (1. - vUv.y) * uRes.y);
  float S = uMark.z;

  // --- cursor lens (tier 3, fine pointer) ---
  vec2 ps = p;
  float lens = 0.;
  if (uFull > .5 && uMouse.z > .001) {
    float R = 96.;
    vec2 dm = p - uMouse.xy;
    float len = length(dm);
    lens = (1. - smoothstep(R - 2., R + 1., len)) * uMouse.z;
    float bulge = pow(1. - clamp(len / R, 0., 1.), 1.6);
    ps = uMouse.xy + dm * (1. - 0.30 * bulge * uMouse.z);
  }

  vec3 base = vid(ps);

  // --- liquid-glass mark ---
  float dAv = dA(p), dBv = dB(p);
  float isB = step(dBv, dAv);
  float d = min(dAv, dBv);
  if (uFull > .5) d += sin(p.y * .021 + uTime * 1.3) * cos(p.x * .017 - uTime * 1.1) * S * .006;
  float reveal = (1. - uGlass) * S * .30;
  float inside = 1. - smoothstep(-1.5, 1.5, d + reveal);

  // outward normal from the SDF itself (central differences, y down): smooth, no 2×2 derivative blocks
  vec2 g = normalize(vec2(markSdf(p + vec2(1., 0.)) - markSdf(p - vec2(1., 0.)), markSdf(p + vec2(0., 1.)) - markSdf(p - vec2(0., 1.))) + 1e-5);
  float t = clamp(-d / (S * .20), 0., 1.);            // 0 at rim → 1 deep inside
  float rimK0 = pow(1. - t, 2.2);
  vec2 off = g * rimK0 * S * .22;                         // css px, y down
  vec2 pc = uMark.xy + (ps - uMark.xy) * .90;           // slight magnification
  vec3 col = base;
  if (inside > .001) {
    vec2 q0 = pc + off;
    if (uFull > .5) {
      col.r = vid(q0 + off * .00).r;
      col.g = vid(q0 + off * .07).g;
      col.b = vid(q0 + off * .14).b;
    } else {
      col = vid(q0);
    }
    // frosted glass: wide 8-tap blur so the glass reads smooth, not like a window onto busy footage
    float fr = S * .02;
    vec3 frost = (vid(q0 + vec2(fr, 0.)) + vid(q0 - vec2(fr, 0.)) + vid(q0 + vec2(0., fr)) + vid(q0 - vec2(0., fr))
               + vid(q0 + vec2(fr, fr) * .7) + vid(q0 - vec2(fr, fr) * .7) + vid(q0 + vec2(fr, -fr) * .7) + vid(q0 - vec2(fr, -fr) * .7)) * .125;
    col = mix(col, frost, uFull > .5 ? .72 : .6);
  }
  vec3 orange = vec3(.984, .365, .02);
  // orange wedge: warm glass, still refracting the video; black triangle: smoked glass with a bright edge
  vec3 colA = col * vec3(.95, .50, .30) * .85 + orange * (.30 + .22 * t) + vec3(.03, .01, 0.);
  vec3 colB = col * .30 + vec3(.012, .011, .010);
  col = mix(colA, colB, isB);
  float rimK = rimK0;
  col += rimK * mix(mix(vec3(.95), orange, .45), vec3(1., .93, .86), isB) * mix(.60, .85, isB);
  float sweep = smoothstep(.0, .5, 1. - abs(fract((p.x + p.y * .6) / (S * 1.6) - uTime * .07) - .5) * 2.);
  col += sweep * pow(1. - t, 1.5) * mix(.14, .08, isB);
  float spec = pow(max(dot(g, normalize(vec2(-.55, -.85))), 0.), 5.) * pow(1. - t, 1.2);
  col += spec * .5;
  vec3 outc = mix(base, col, inside * step(.001, uGlass));

  // two-tier glow (R-M4): soft accent glow hugging the mark, never under text because the mark sits clear of it
  float glow = exp(-max(d, 0.) / (S * .07)) * (1. - inside) * uGlass;
  outc += mix(orange, vec3(1., .72, .50), isB * .8) * glow * mix(.34, .18, isB);

  // cursor lens rim
  if (uFull > .5 && lens > 0.) {
    float len2 = length(p - uMouse.xy);
    float ring = smoothstep(90., 96., len2) * (1. - smoothstep(96., 99., len2));
    outc += ring * lens * .35 + lens * .02;
  }
  gl_FragColor = vec4(outc, 1.);
}
`;

const P_VERT = /* glsl */ `
attribute vec2 aTarget;
attribute float aSeed;
attribute float aShape;
varying float vShape;
uniform vec2 uRes;
uniform vec3 uMark;
uniform float uProg;
uniform float uTime;
uniform float uDpr;
uniform float uSize;
varying float vMix;
varying float vA;
void main(){
  float t = clamp((uProg - aSeed * .42) / .58, 0., 1.);
  float e = 1. - pow(1. - t, 3.);
  float ang = aSeed * 43.9823;
  float rad = (.30 + fract(aSeed * 91.7) * .95) * max(uRes.x, uRes.y) * .55;
  vec2 start = uMark.xy + vec2(cos(ang), sin(ang)) * rad;
  start += vec2(sin(uTime * .4 + aSeed * 40.), cos(uTime * .35 + aSeed * 33.)) * 28.;
  vec2 pos = mix(start, aTarget, e);
  // swirl while travelling
  float sw = (1. - e) * 2.2 * (aSeed - .5);
  vec2 rel = pos - uMark.xy;
  float cs = cos(sw), sn = sin(sw);
  pos = uMark.xy + vec2(rel.x * cs - rel.y * sn, rel.x * sn + rel.y * cs);
  pos += vec2(sin(uTime * 1.7 + aSeed * 90.), cos(uTime * 1.3 + aSeed * 70.)) * (.6 + 1.6 * e) ;
  gl_Position = vec4(pos.x / uRes.x * 2. - 1., 1. - pos.y / uRes.y * 2., 0., 1.);
  gl_PointSize = uSize * uDpr * (.6 + fract(aSeed * 17.3));
  vMix = e;
  vShape = aShape;
  float fadeIn = smoothstep(0., .12, uProg + aSeed * .05);
  float keep = mix(1., .22, smoothstep(.78, 1., uProg));
  vA = fadeIn * keep * (.55 + .45 * fract(aSeed * 7.9));
}
`;
const P_FRAG = /* glsl */ `
precision mediump float;
varying float vMix;
varying float vA;
varying float vShape;
void main(){
  vec2 c = gl_PointCoord - .5;
  float r = length(c);
  if (r > .5) discard;
  float soft = 1. - smoothstep(.15, .5, r);
  vec3 col = mix(mix(vec3(.984, .365, .02), vec3(1., .86, .72), vMix * .8), mix(vec3(.80, .74, .70), vec3(1., .94, .88), vMix), vShape);
  gl_FragColor = vec4(col, soft * vA);
}
`;

function layoutMark(w: number, h: number): Vector3 {
  if (w >= 1024) {
    const S = Math.min(h * 0.7, w * 0.36);
    return new Vector3(w * 0.74, h * 0.52, S);
  }
  if (w >= 768) {
    const S = Math.min(h * 0.5, w * 0.36);
    return new Vector3(w * 0.76, h * 0.5, S);
  }
  return new Vector3(w * 0.5, h - 150, Math.min(210, w * 0.55)); // reserved slot under the trust chips
}

export function startHeroScene(o: HeroSceneOpts): () => void {
  const { tier, section, mediaEl, video, canvas, poster } = o;
  const full = tier === 3;
  const fine = matchMedia('(pointer: fine)').matches && matchMedia('(hover: hover)').matches;

  // Belt and braces: the canvas must never be able to size its own section (runaway ResizeObserver loop if CSS is missing).
  canvas.style.cssText += ';position:absolute;inset:0;width:100%;height:100%';
  const renderer = new WebGLRenderer({ canvas, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  const maxDpr = full ? 1.5 : 1.25;
  const minDpr = 0.6;
  let dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
  renderer.setPixelRatio(dpr);

  const scene = new Scene();
  const cam = new OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const posterTex = new Texture(poster);
  posterTex.needsUpdate = true;
  const videoTex = new VideoTexture(video);
  const res = new Vector2(1, 1);
  const mark = new Vector3();
  const mouse = new Vector3(0, 0, 0);
  const offA = new Vector2();
  const offB = new Vector2();
  const par = new Vector2();
  const sdf = buildMarkSdf(full ? 640 : 448);
  const sdfTex = new DataTexture(sdf.data, sdf.size, sdf.size, RGBAFormat, HalfFloatType);
  sdfTex.minFilter = sdfTex.magFilter = LinearFilter;
  sdfTex.generateMipmaps = false;
  sdfTex.needsUpdate = true;

  const qu = {
    uTex: { value: posterTex as Texture },
    uTexSize: { value: new Vector2(poster.naturalWidth || 1920, poster.naturalHeight || 1080) },
    uRes: { value: res },
    uTime: { value: 0 },
    uGlass: { value: 0 },
    uMark: { value: mark },
    uMouse: { value: mouse },
    uFull: { value: full ? 1 : 0 },
    uSdf: { value: sdfTex },
    uOffA: { value: offA },
    uOffB: { value: offB },
  };
  const quad = new ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, depthTest: false, depthWrite: false, uniforms: qu });
  const quadMesh = new Mesh(new PlaneGeometry(2, 2), quad);
  quadMesh.frustumCulled = false;
  scene.add(quadMesh);

  const count = full ? 9000 : 3200;
  const { pts, shape, seeds } = sdf.sample(count);
  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(new Float32Array(count * 3), 3));
  const targets = new Float32Array(count * 2);
  geo.setAttribute('aTarget', new BufferAttribute(targets, 2));
  geo.setAttribute('aSeed', new BufferAttribute(seeds, 1));
  geo.setAttribute('aShape', new BufferAttribute(shape, 1));
  const pu = {
    uRes: { value: res },
    uMark: { value: mark },
    uProg: { value: 0 },
    uTime: { value: 0 },
    uDpr: { value: dpr },
    uSize: { value: full ? 2.6 : 3.2 },
  };
  const pm = new ShaderMaterial({
    vertexShader: P_VERT,
    fragmentShader: P_FRAG,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: pu,
  });
  const points = new Points(geo, pm);
  points.frustumCulled = false;
  scene.add(points);

  const resize = () => {
    const w = Math.max(1, section.clientWidth);
    const h = Math.max(1, section.clientHeight);
    res.set(w, h);
    renderer.setSize(w, h, false);
    mark.copy(layoutMark(w, h));
    const sc = mark.z / MARK_H;
    for (let i = 0; i < count; i++) {
      targets[i * 2] = mark.x + pts[i * 2]! * sc;
      targets[i * 2 + 1] = mark.y + pts[i * 2 + 1]! * sc;
    }
    (geo.getAttribute('aTarget') as BufferAttribute).needsUpdate = true;
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(section);

  // cursor lens
  let mTarget = 0;
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const r = section.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
    mTarget = 1;
  };
  const onLeave = () => (mTarget = 0);
  if (full && fine) {
    section.addEventListener('pointermove', onMove, { passive: true });
    section.addEventListener('pointerleave', onLeave);
  }

  // loop control
  let raf = 0;
  let running = false;
  let visible = true;
  let t0 = 0;
  let started = false;
  let last = 0;
  let accMs = 0;
  let frames = 0;
  let slowWindows = 0;
  let dead = false;
  const introMs = full ? 3000 : 2400;
  const state = () => (window.__hlHero = { ...(window.__hlHero ?? { tier, reason: '' }), tier });

  const frame = (now: number) => {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    const dt = now - last;
    last = now;
    if (dt < 250) {
      accMs += dt;
      frames++;
      if (frames === 45) {
        const avg = accMs / frames;
        const s = state();
        s.fps = Math.round(1000 / avg);
        s.dpr = +dpr.toFixed(2);
        s.particles = count;
        if (avg > 24 && dpr > minDpr) {
          dpr = Math.max(minDpr, dpr * 0.82); // adaptive resolution
          renderer.setPixelRatio(dpr);
          renderer.setSize(res.x, res.y, false);
          pu.uDpr.value = dpr;
          slowWindows = 0;
        } else if (avg > 38 && dpr <= minDpr + 0.01) {
          if (++slowWindows >= 3) {
            o.onDowngrade(); // can't hold it even at minimum resolution → Tier 1
            return;
          }
        } else slowWindows = 0;
        accMs = 0;
        frames = 0;
      }
    }
    if (!started) {
      started = true;
      t0 = now;
      mediaEl.classList.add('is-gl');
      section.dataset.gl = 'on';
    }
    const time = (now - t0) / 1000;
    const prog = Math.min(1, (now - t0) / introMs);
    pu.uTime.value = time;
    pu.uProg.value = prog;
    qu.uTime.value = time;
    qu.uGlass.value = Math.max(0, Math.min(1, (prog - 0.55) / 0.45));
    mouse.z += (mTarget - mouse.z) * 0.12;
    // the two shapes slide together while the glass fills, then float independently and lean with the cursor
    const x = Math.max(0, Math.min(1, (prog - 0.45) / 0.55));
    const e = 1 - Math.pow(1 - x, 3);
    const S = mark.z;
    const tx = mTarget && res.x ? (mouse.x / res.x - 0.5) * 2 : 0;
    const ty = mTarget && res.y ? (mouse.y / res.y - 0.5) * 2 : 0;
    par.x += (tx - par.x) * 0.05;
    par.y += (ty - par.y) * 0.05;
    offA.set(-(1 - e) * S * 0.6 + Math.sin(time * 0.7) * S * 0.010 - par.x * S * 0.03, (1 - e) * S * 0.35 + Math.cos(time * 0.6) * S * 0.012 - par.y * S * 0.02);
    offB.set((1 - e) * S * 0.5 + Math.cos(time * 0.55) * S * 0.010 + par.x * S * 0.045, -(1 - e) * S * 0.55 + Math.sin(time * 0.8) * S * 0.012 + par.y * S * 0.03);
    if (video.readyState >= 2 && video.videoWidth) {
      if (qu.uTex.value !== videoTex) {
        qu.uTex.value = videoTex;
        qu.uTexSize.value.set(video.videoWidth, video.videoHeight);
      }
    }
    renderer.render(scene, cam);
  };

  const shouldRun = () => visible && !document.hidden && !dead;
  const sync = () => {
    if (shouldRun() && !running) {
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
      void video.play().catch(() => undefined);
    } else if (!shouldRun() && running) {
      running = false;
      cancelAnimationFrame(raf);
      video.pause();
    }
  };
  const io = new IntersectionObserver((es) => {
    visible = es[es.length - 1]?.isIntersecting ?? true;
    sync();
  });
  io.observe(section);
  const onVis = () => sync();
  document.addEventListener('visibilitychange', onVis);
  sync();

  const onLost = (e: Event) => {
    e.preventDefault();
    o.onDowngrade();
  };
  canvas.addEventListener('webglcontextlost', onLost);

  const teardown = () => {
    if (dead) return;
    dead = true;
    running = false;
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    document.removeEventListener('visibilitychange', onVis);
    section.removeEventListener('pointermove', onMove);
    section.removeEventListener('pointerleave', onLeave);
    canvas.removeEventListener('webglcontextlost', onLost);
    geo.dispose();
    pm.dispose();
    quad.dispose();
    quadMesh.geometry.dispose();
    posterTex.dispose();
    sdfTex.dispose();
    videoTex.dispose();
    renderer.dispose();
  };
  register(teardown);
  return teardown;
}
