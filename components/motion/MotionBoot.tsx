'use client';

import { useEffect } from 'react';
import { getCapabilityGate } from '@/lib/motion/gate';
import { killAllMotion } from '@/lib/motion/registry';

/**
 * Renders nothing. After load and font readiness it decides which motion the
 * visitor gets. Reduced motion loads ZERO animation libraries.
 */
export function MotionBoot() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('js');
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => mq.matches && killAllMotion();
    mq.addEventListener('change', onChange);
    (window as unknown as { __hlKillMotion?: () => void }).__hlKillMotion = killAllMotion;

    let cancelled = false;
    const start = async () => {
      const gate = getCapabilityGate();
      if (gate.reduced) {
        root.classList.add('reduced-mode');
        const b = document.querySelector<HTMLButtonElement>('[data-team-pause]');
        if (b) {
          b.setAttribute('aria-disabled', 'true');
          b.textContent = 'Rows static';
        }
        return;
      }
      try {
        await document.fonts.ready;
        if (cancelled) return;
        const { default: boot } = await import('@/lib/motion/boot');
        if (!cancelled) boot(gate);
      } catch {
        killAllMotion(); // fail to static, never broken
      }
    };
    if (document.readyState === 'complete') void start();
    else window.addEventListener('load', start, { once: true });

    return () => {
      cancelled = true;
      mq.removeEventListener('change', onChange);
      window.removeEventListener('load', start);
    };
  }, []);
  return null;
}
