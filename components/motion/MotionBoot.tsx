'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { getCapabilityGate } from '@/lib/motion/gate';
import { killAllMotion, teardownMotion } from '@/lib/motion/registry';

/**
 * Renders nothing. After load and font readiness it decides which motion the
 * visitor gets. Reduced motion loads ZERO animation libraries.
 */
export function MotionBoot() {
  const pathname = usePathname();
  const router = useRouter();
  const routerRef = useRef(router);
  useEffect(() => {
    routerRef.current = router;
  }, [router]);
  const booted = useRef<null | (() => void)>(null);
  const firstPath = useRef(pathname);

  // Client-side route change: motion modules bind to the DOM once, so tear down and boot again for the new page.
  useEffect(() => {
    if (pathname === firstPath.current) return;
    firstPath.current = pathname;
    const reboot = booted.current;
    if (!reboot) return;
    teardownMotion();
    const id = requestAnimationFrame(() => requestAnimationFrame(reboot));
    return () => cancelAnimationFrame(id);
  }, [pathname]);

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
        if (cancelled) return;
        const opts = { navigate: (href: string) => routerRef.current.push(href) };
        boot(gate, opts);
        booted.current = () => {
          try {
            boot(getCapabilityGate(), opts);
          } catch {
            killAllMotion();
          }
        };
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
