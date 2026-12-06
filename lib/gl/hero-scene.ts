import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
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
import { register } from '@/lib/motion/registry';

/**
 * Home hero WebGL scene (lazy chunk). One fullscreen pass + one Points pass:
 *   1. the hero video (or poster until it plays) is drawn cover-fit;
 *   2. the two-triangle "h" mark is a liquid-glass pane that refracts that video (SDF, analytic);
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

type Tri = [number, number, number, number, number, number];
// The brand mark in its 28×28 SVG space (components/ds/Logo.tsx): two triangles.
const TRI_A: Tri = [3, 26, 3, 2, 14, 26];
const TRI_B: Tri = [12, 26, 18.5, 12, 25, 26];
const f = (n: number) => n.toFixed(1); // GLSL float literal
const MARK_H = 24; // mark height in SVG units (y 2…26)
const MARK_C: [number, number] = [14, 14]; // mark centre in SVG units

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

float sdTri(vec2 p, vec2 p0, vec2 p1, vec2 p2){
  vec2 e0=p1-p0, e1=p2-p1, e2=p0-p2;
  vec2 v0=p-p0, v1=p-p1, v2=p-p2;
  vec2 q0=v0-e0*clamp(dot(v0,e0)/dot(e0,e0),0.,1.);
  vec2 q1=v1-e1*clamp(dot(v1,e1)/dot(e1,e1),0.,1.);
  vec2 q2=v2-e2*clamp(dot(v2,e2)/dot(e2,e2),0.,1.);
  float s=sign(e0.x*e2.y-e0.y*e2.x);
  vec2 d=min(min(vec2(dot(q0,q0),s*(v0.x*e0.y-v0.y*e0.x)),
                 vec2(dot(q1,q1),s*(v1.x*e1.y-v1.y*e1.x))),
                 vec2(dot(q2,q2),s*(v2.x*e2.y-v2.y*e2.x)));
  return -sqrt(d.x)*sign(d.y);
}
float smin(float a, float b, float k){ float h=clamp(.5+.5*(b-a)/k,0.,1.); return mix(b,a,h)-k*h*(1.-h); }

// Distance (css px, negative inside) to the two-triangle mark.
float markSdf(vec2 p){
  float sc = uMark.z / ${MARK_H.toFixed(1)};
  vec2 q = (p - uMark.xy) / sc + vec2(${MARK_C[0].toFixed(1)}, ${MARK_C[1].toFixed(1)});
  float a = sdTri(q, vec2(${f(TRI_A[0])}, ${f(TRI_A[1])}), vec2(${f(TRI_A[2])}, ${f(TRI_A[3])}), vec2(${f(TRI_A[4])}, ${f(TRI_A[5])}));
  float b = sdTri(q, vec2(${f(TRI_B[0])}, ${f(TRI_B[1])}), vec2(${f(TRI_B[2])}, ${f(TRI_B[3])}), vec2(${f(TRI_B[4])}, ${f(TRI_B[5])}));
  return (smin(a, b, 0.6) + 0.55) * sc; // +0.55 svg units = soft round-over
}

vec2 coverUv(vec2 uv){
  float ra = uRes.x / uRes.y, rv = uTexSize.x / uTexSize.y;
  vec2 s = ra > rv ? vec2(1., rv/ra) : vec2(ra/rv, 1.);
  return (uv - .5) * s + .5;
}
vec3 vid(vec2 pPx){ // pPx in css px, y down
  vec2 uv = vec2(pPx.x / uRes.x, 1. - pPx.y / uRes.y);
  return texture2D(uTex, coverUv(clamp(uv, 0., 1.))).rgb;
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
  float d = markSdf(p);
  if (uFull > .5) d += sin(p.y * .021 + uTime * 1.3) * cos(p.x * .017 - uTime * 1.1) * S * .006;
  float reveal = (1. - uGlass) * S * .30;
  float inside = 1. - smoothstep(-1.5, 1.5, d + reveal);

  // outward normal from the SDF itself (central differences, y down): smooth, no 2×2 derivative blocks
  vec2 g = normalize(vec2(markSdf(p + vec2(1., 0.)) - markSdf(p - vec2(1., 0.)), markSdf(p + vec2(0., 1.)) - markSdf(p - vec2(0., 1.))) + 1e-5);
  float t = clamp(-d / (S * .20), 0., 1.);            // 0 at rim → 1 deep inside
  float rimK = pow(1. - t, 2.2);
  vec2 off = g * rimK * S * .22;                         // css px, y down
  vec2 pc = uMark.xy + (ps - uMark.xy) * .90;           // slight magnification
  vec3 col;
  if (uFull > .5) {
    col.r = vid(pc + off * 1.00).r;
    col.g = vid(pc + off * 1.07).g;
    col.b = vid(pc + off * 1.14).b;
    vec3 frost = (vid(pc + off + vec2(6., 0.)) + vid(pc + off - vec2(6., 0.)) + vid(pc + off + vec2(0., 6.)) + vid(pc + off - vec2(0., 6.))) * .25;
    col = mix(col, frost, .35);
  } else {
    col = vid(pc + off);
  }
  col *= .78;                                           // glass body a touch darker so the rim reads
  col += vec3(.035, .02, .015);
  // fresnel rim + moving specular sweep
  vec3 orange = vec3(1., .31, 0.);
  col += rimK * mix(vec3(.95), orange, .38) * .55;
  float sweep = smoothstep(.0, .5, 1. - abs(fract((p.x + p.y * .6) / (S * 1.6) - uTime * .06) - .5) * 2.);
  col += sweep * pow(1. - t, 1.5) * .10;
  float spec = pow(max(dot(g, normalize(vec2(-.55, -.85))), 0.), 5.) * pow(1. - t, 1.2);
  col += spec * .45;
  vec3 outc = mix(base, col, inside * step(.001, uGlass));

  // two-tier glow (R-M4): soft accent glow hugging the mark, never under text because the mark sits clear of it
  float glow = exp(-max(d, 0.) / (S * .07)) * (1. - inside) * uGlass;
  outc += orange * glow * .30;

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
  float fadeIn = smoothstep(0., .12, uProg + aSeed * .05);
  float keep = mix(1., .22, smoothstep(.78, 1., uProg));
  vA = fadeIn * keep * (.55 + .45 * fract(aSeed * 7.9));
}
`;
const P_FRAG = /* glsl */ `
precision mediump float;
varying float vMix;
varying float vA;
void main(){
  vec2 c = gl_PointCoord - .5;
  float r = length(c);
  if (r > .5) discard;
  float soft = 1. - smoothstep(.15, .5, r);
  vec3 col = mix(vec3(1., .31, 0.), vec3(1., .86, .72), vMix * .8);
  gl_FragColor = vec4(col, soft * vA);
}
`;

function sampleMarkTargets(count: number): { pts: Float32Array; seeds: Float32Array } {
  // points inside the two triangles (by area) with ~30 % on the outlines so the shape reads while it assembles
    const area = (t: Tri) => Math.abs((t[2] - t[0]) * (t[5] - t[1]) - (t[4] - t[0]) * (t[3] - t[1])) / 2;
  const aA = area(TRI_A);
  const total = aA + area(TRI_B);
  const pts = new Float32Array(count * 2);
  const seeds = new Float32Array(count);
  let s = 12345;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < count; i++) {
    const t = rnd() * total < aA ? TRI_A : TRI_B;
    let x: number, y: number;
    if (rnd() < 0.3) {
      const e = Math.floor(rnd() * 3);
      const ax = t[e * 2]!, ay = t[e * 2 + 1]!, bx = t[((e + 1) % 3) * 2]!, by = t[((e + 1) % 3) * 2 + 1]!;
      const u = rnd();
      x = ax + (bx - ax) * u;
      y = ay + (by - ay) * u;
    } else {
      let a = rnd(), b = rnd();
      if (a + b > 1) { a = 1 - a; b = 1 - b; }
      x = t[0] + (t[2] - t[0]) * a + (t[4] - t[0]) * b;
      y = t[1] + (t[3] - t[1]) * a + (t[5] - t[1]) * b;
    }
    pts[i * 2] = x - MARK_C[0];
    pts[i * 2 + 1] = y - MARK_C[1];
    seeds[i] = rnd();
  }
  return { pts, seeds };
}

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

  const qu = {
    uTex: { value: posterTex as Texture },
    uTexSize: { value: new Vector2(poster.naturalWidth || 1920, poster.naturalHeight || 1080) },
    uRes: { value: res },
    uTime: { value: 0 },
    uGlass: { value: 0 },
    uMark: { value: mark },
    uMouse: { value: mouse },
    uFull: { value: full ? 1 : 0 },
  };
  const quad = new ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, depthTest: false, depthWrite: false, uniforms: qu });
  const quadMesh = new Mesh(new PlaneGeometry(2, 2), quad);
  quadMesh.frustumCulled = false;
  scene.add(quadMesh);

  const count = full ? 9000 : 3200;
  const { pts, seeds } = sampleMarkTargets(count);
  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(new Float32Array(count * 3), 3));
  const targets = new Float32Array(count * 2);
  geo.setAttribute('aTarget', new BufferAttribute(targets, 2));
  geo.setAttribute('aSeed', new BufferAttribute(seeds, 1));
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
    videoTex.dispose();
    renderer.dispose();
  };
  register(teardown);
  return teardown;
}
