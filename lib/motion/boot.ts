import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { caseStudy } from './case';
import { caseWow } from './case-wow';
import { cardStagger } from './cards';
import { contactWow } from './contact';
import { countUps } from './countup';
import { cardMorph } from './morph';
import { ctaLight } from './ctalight';
import { decorative } from './decor';
import { footerWow } from './footer';
import { galleryReel } from './gallery';
import { insightsWow } from './insights';
import type { CapabilityGate } from './gate';
import { marquee } from './marquee';
import { particleStats } from './particles';
import { desktopScroll } from './pin';
import { register } from './registry';
import { stackDeck } from './stack';
import { teamHover } from './team-hover';
import { teamWall } from './wall';
import { videoOrchestrator } from './video';
import { wordsRise } from './words';

/**
 * Motion chunk entry. Loaded dynamically after window load + fonts.ready, never from the first-load bundle.
 * Order (timeline doc): Lenis → words (M2) → cards (M3/M12) → pins + zoom (M4/M6) → count-up (M5) → marquee (M7)
 * → decorative (M8/M11) → refresh. Any failure kills motion and leaves the static page.
 */
export default function boot(gate: CapabilityGate, opts: { navigate?: (href: string) => void } = {}): void {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  let lenis: Lenis | undefined;
  if (gate.lenis) {
    lenis = new Lenis({
      autoRaf: false,
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });
    const tick = (time: number) => lenis!.raf(time * 1000);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    register(() => {
      gsap.ticker.remove(tick);
      lenis!.destroy();
    });
    (window as unknown as { __hlLenis?: Lenis }).__hlLenis = lenis;
    // Hash links and keyboard anchors must not glide (a11y).
    const onHash = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      const target = a && a.hash.length > 1 ? document.getElementById(a.hash.slice(1)) : null;
      if (target) lenis!.scrollTo(target, { immediate: true });
    };
    document.addEventListener('click', onHash);
    register(() => document.removeEventListener('click', onHash));
  }
  const ctx = { gsap, ScrollTrigger, SplitText, gate, lenis };
  document.documentElement.classList.add('motion-on');
  wordsRise(ctx);
  cardStagger(ctx);
  desktopScroll(ctx);
  stackDeck(ctx);
  caseStudy(ctx);
  galleryReel(ctx); // wow 7
  caseWow(ctx); // wow 8: C9 readout, C10 assembly, C11 deal
  contactWow(ctx); // wow 9: /contact
  insightsWow(ctx); // wow 10: /insights + articles
  particleStats(ctx); // wow 4: must claim its numbers before count-up
  countUps(ctx);
  marquee(ctx);
  teamWall(ctx); // wow 1: after the marquee has built its tracks
  teamHover(ctx);
  ctaLight(ctx); // wow 5
  cardMorph(opts.navigate); // wow 2
  footerWow(ctx); // wow 6
  decorative(ctx);
  ScrollTrigger.refresh();
  register(() => {
    ScrollTrigger.getAll().forEach((t) => t.kill());
    gsap.globalTimeline.clear();
  });
  if (!gate.saveData) videoOrchestrator(); // Save-Data: posters only
}
