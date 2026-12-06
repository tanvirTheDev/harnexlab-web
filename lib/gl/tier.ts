/**
 * Device tier probe (tiny, ships in the main bundle). Replaces detect-gpu's benchmark download with
 * signals we can read synchronously. QA override: ?tier=1|2|3.
 *   1 = poster + CSS glow, zero WebGL, zero motion libs (reduced motion, Save-Data, weak/software GPU)
 *   2 = simpler shaders, fewer particles, DPR ≤ 1.25, no cursor lens (phones, integrated GPUs)
 *   3 = full scene (desktop with a real GPU)
 */
export type Tier = 1 | 2 | 3;
export type TierInfo = { tier: Tier; reason: string; renderer?: string };

type Net = { saveData?: boolean; effectiveType?: string };

export function probeTier(): TierInfo {
  const q = new URLSearchParams(location.search).get('tier');
  if (q === '1' || q === '2' || q === '3') return { tier: Number(q) as Tier, reason: 'override' };

  if (matchMedia('(prefers-reduced-motion: reduce)').matches || new URLSearchParams(location.search).has('reduced')) {
    return { tier: 1, reason: 'reduced-motion' };
  }
  const conn = ((navigator as Navigator & { connection?: Net }).connection ?? {}) as Net;
  if (conn.saveData || ['slow-2g', '2g', '3g'].includes(conn.effectiveType ?? '')) return { tier: 1, reason: 'save-data' };
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  if ((mem != null && mem <= 2) || (navigator.hardwareConcurrency || 4) <= 2) return { tier: 1, reason: 'low-end-cpu' };

  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2', { powerPreference: 'high-performance', failIfMajorPerformanceCaveat: true }) as WebGL2RenderingContext | null;
  if (!gl) return { tier: 1, reason: 'no-webgl2' };
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const renderer = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
  gl.getExtension('WEBGL_lose_context')?.loseContext();

  if (/swiftshader|llvmpipe|software|microsoft basic|softpipe/i.test(renderer)) return { tier: 1, reason: 'software-gpu', renderer };
  if (/adreno \(?tm\)? ?[2-5]\d\d\b|mali-?(4|t[2-8])\d\d|powervr|videocore/i.test(renderer)) return { tier: 1, reason: 'weak-gpu', renderer };
  const phone = matchMedia('(pointer: coarse)').matches || innerWidth < 768;
  if (phone) return { tier: 2, reason: 'phone', renderer };
  if (/intel.*(hd|uhd) graphics/i.test(renderer) && !/iris/i.test(renderer)) return { tier: 2, reason: 'integrated-gpu', renderer };
  return { tier: 3, reason: 'desktop-gpu', renderer };
}
