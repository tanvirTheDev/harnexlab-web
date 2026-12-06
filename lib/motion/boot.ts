import gsap from 'gsap';
import Lenis from 'lenis';
import type { CapabilityGate } from './gate';
import { register } from './registry';

/**
 * Motion chunk entry. Loaded dynamically after window load + fonts.ready,
 * never from the first-load bundle. Later steps add ScrollTrigger, SplitText, etc.
 */
export default function boot(gate: CapabilityGate): void {
  if (gate.lenis) {
    const lenis = new Lenis({
      autoRaf: false,
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    register(() => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    });
    (window as unknown as { __hlLenis?: Lenis }).__hlLenis = lenis;
  }
  document.documentElement.classList.add('motion-on');
}
