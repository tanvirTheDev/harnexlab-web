/** Single source of truth for what motion this visitor gets (GSAP spec §2.1). Client-only. */
export type CapabilityGate = {
  reduced: boolean;
  saveData: boolean;
  decorative: boolean; // cursor light, glow drift
  marquee: boolean;
  pins: boolean;
  lenis: boolean;
};

type NetworkInfo = { saveData?: boolean; effectiveType?: string; downlinkMax?: number };

export function getCapabilityGate(): CapabilityGate {
  const params = new URLSearchParams(location.search);
  const reduced =
    matchMedia('(prefers-reduced-motion: reduce)').matches || params.has('reduced');
  const conn = ((navigator as Navigator & { connection?: NetworkInfo }).connection ??
    {}) as NetworkInfo;
  const saveData =
    conn.saveData === true ||
    ['slow-2g', '2g'].includes(conn.effectiveType ?? '') ||
    (conn.downlinkMax != null && conn.downlinkMax < 1.5);
  const fine = matchMedia('(pointer: fine)').matches;
  const desktop = matchMedia('(min-width: 1024px)').matches;
  return {
    reduced,
    saveData,
    decorative: !reduced && !saveData && fine && desktop,
    marquee: !reduced && fine && matchMedia('(hover: hover)').matches,
    pins: !reduced && desktop,
    lenis: !reduced && !saveData,
  };
}
