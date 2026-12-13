import { Mesh, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2, Vector3, WebGLRenderer } from 'three';
import { register } from '@/lib/motion/registry';

/**
 * Home hero "light ribbon" (lazy chunk). One fullscreen fragment shader, no video, no textures:
 * a bundle of thin glowing strands that flows left→right, widens toward the right edge and bends toward the cursor.
 * Brand palette: ember orange → hot white core, with a faint cool-blue underglow for depth.
 * HTML-first: if anything here fails the CSS gradient fallback stays.
 */
export type RibbonOpts = {
  tier: 2 | 3;
  section: HTMLElement;
  mediaEl: HTMLElement;
  canvas: HTMLCanvasElement;
  onDowngrade: () => void;
};

const VERT = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

const frag = (n: number) => /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform vec2 uRes;
uniform float uTime;
uniform float uIntro;
uniform vec3 uMouse;   // x,y css px (y down), strength
const int N = ${n};

float hash(float x){ return fract(sin(x * 127.1) * 43758.5453); }

float centre(float x, float t){
  return .24 * x - .02
       + .055 * sin(x * 2.1 + t * .30)
       + .032 * sin(x * 4.3 - t * .45 + 1.7)
       + .016 * sin(x * 7.3 + t * .62 + 4.1);
}

void main(){
  float ax = uRes.x / uRes.y;
  vec2 p = (vUv - .5) * vec2(ax, 1.);          // y up, x aspect-corrected
  float t = uTime;
  float x = p.x;

  float c = centre(x, t);
  vec2 m = vec2((uMouse.x / uRes.x - .5) * ax, .5 - uMouse.y / uRes.y);
  float md = length(p - m);
  c += (m.y - c) * uMouse.z * .30 * exp(-md * md * 9.);   // bend toward the cursor

  float grow = smoothstep(-.35, 1., x / (ax * .5));
  float spread = (.012 + .10 * grow) * mix(.25, 1., uIntro);

  float acc = 0.;
  for (int i = 0; i < N; i++) {
    float fi = float(i) / float(N - 1);
    float o = (fi - .5) * 2.;
    float ph = fi * 10.7;
    float w = (.0011 + .0016 * hash(fi * 13.)) * (1. + 1.4 * grow);
    float y = c + o * spread * (1. + .35 * sin(x * 3. + t * .5 + ph)) + .006 * grow * sin(x * 8. + t * .8 + ph * 3.);
    float d = p.y - y;
    float strand = exp(-d * d / (w * w));
    float flow = .55 + .45 * sin(x * 5. - t * (.9 + hash(fi * 7.)) + ph * 2.);   // light travelling along each strand
    acc += strand * flow * (.55 + .45 * hash(fi * 3.7));
  }
  // normalise by strand density so the narrow left end doesn't blow out and the wide right end stays bright
  float dens = float(N) * 1.77 * (.0019 * (1. + 1.4 * grow)) / (2. * spread);
  acc *= 1.5 / max(dens, 1.);

  float hd = p.y - c;
  float haze = exp(-hd * hd / (spread * spread * 3.0 + .0016)) * .50 + exp(-hd * hd / .035) * .10;
  float v = (acc + haze) * smoothstep(-.62 * ax, .02, x) * (1. - .55 * smoothstep(.55, 1.2, abs(p.y)));
  v *= uIntro;

  vec3 deep = vec3(.30, .05, .0), ember = vec3(.984, .365, .02), hot = vec3(1., .86, .66);
  vec3 col = mix(deep, ember, smoothstep(.02, .55, v));
  col = mix(col, hot, smoothstep(.65, 1.5, v));
  col *= smoothstep(0., .08, v);

  // faint cool underglow below the ribbon (depth, echoes the blue grade of the earlier hero)
  float bd = p.y - (c - .30 - .06 * sin(x * 1.7 - t * .2));
  col += vec3(.10, .24, .85) * exp(-bd * bd / .03) * .16 * smoothstep(-.3 * ax, .4 * ax, x) * uIntro;

  col += (hash(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + t) - .5) * .018;   // dither: no banding in the dark
  gl_FragColor = vec4(max(col, 0.), 1.);
}
`;

export function startRibbonScene(o: RibbonOpts): () => void {
  const { tier, section, mediaEl, canvas } = o;
  const full = tier === 3;
  canvas.style.cssText += ';position:absolute;inset:0;width:100%;height:100%';
  const renderer = new WebGLRenderer({ canvas, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  const maxDpr = full ? 1.25 : 1;
  const minDpr = 0.55;
  let dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
  renderer.setPixelRatio(dpr);

  const scene = new Scene();
  const cam = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const res = new Vector2(1, 1);
  const mouse = new Vector3(0, 0, 0);
  const uniforms = { uRes: { value: res }, uTime: { value: 0 }, uIntro: { value: 0 }, uMouse: { value: mouse } };
  const mat = new ShaderMaterial({ vertexShader: VERT, fragmentShader: frag(full ? 30 : 16), depthTest: false, depthWrite: false, uniforms });
  const mesh = new Mesh(new PlaneGeometry(2, 2), mat);
  mesh.frustumCulled = false;
  scene.add(mesh);

  const resize = () => {
    const w = Math.max(1, section.clientWidth), h = Math.max(1, section.clientHeight);
    res.set(w, h);
    renderer.setSize(w, h, false);
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(section);

  let mTarget = 0;
  const fine = matchMedia('(pointer: fine)').matches && matchMedia('(hover: hover)').matches;
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const r = section.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
    mTarget = 1;
  };
  const onLeave = () => (mTarget = 0);
  if (fine) {
    section.addEventListener('pointermove', onMove, { passive: true });
    section.addEventListener('pointerleave', onLeave);
  }

  let raf = 0, running = false, visible = true, dead = false, started = false;
  let t0 = 0, last = 0, accMs = 0, frames = 0, slow = 0;
  const frame = (now: number) => {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    const dt = now - last;
    last = now;
    if (dt < 250) {
      accMs += dt;
      if (++frames === 45) {
        const avg = accMs / frames;
        if (avg > 24 && dpr > minDpr) {
          dpr = Math.max(minDpr, dpr * 0.8);
          renderer.setPixelRatio(dpr);
          renderer.setSize(res.x, res.y, false);
          slow = 0;
        } else if (avg > 38 && dpr <= minDpr + 0.01) {
          if (++slow >= 3) return o.onDowngrade();
        } else slow = 0;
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
    uniforms.uTime.value = time + 20;
    uniforms.uIntro.value = 1 - Math.pow(1 - Math.min(1, time / 2.2), 3);
    mouse.z += (mTarget - mouse.z) * 0.08;
    renderer.render(scene, cam);
  };

  const sync = () => {
    const should = visible && !document.hidden && !dead;
    if (should && !running) {
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    } else if (!should && running) {
      running = false;
      cancelAnimationFrame(raf);
    }
  };
  const io = new IntersectionObserver((es) => {
    visible = es[es.length - 1]?.isIntersecting ?? true;
    sync();
  });
  io.observe(section);
  document.addEventListener('visibilitychange', sync);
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
    document.removeEventListener('visibilitychange', sync);
    section.removeEventListener('pointermove', onMove);
    section.removeEventListener('pointerleave', onLeave);
    canvas.removeEventListener('webglcontextlost', onLost);
    mesh.geometry.dispose();
    mat.dispose();
    renderer.dispose();
  };
  register(teardown);
  return teardown;
}
