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
import { servicesWow } from './services';
import { industriesWow } from './industries';
import { sprintWow } from './sprint';
import { trustWow } from './trust';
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
  // Build every trigger at the top of the page, then put the visitor back. A `once` trigger created when its element
  // is already scrolled past kills itself inside ScrollTrigger's refresh loop and throws, which switched all motion
  // off after Back (the browser restores the scroll position before we boot).
  const restoreY = window.scrollY;
  const jump = (top: number) => window.scrollTo({ top, behavior: 'instant' });
  if (restoreY > 0) jump(0);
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
      if (!target) return;
      // Let the browser make its own instant jump first, so it records where the visitor was (Back returns there).
      const root = document.documentElement;
      root.style.scrollBehavior = 'auto';
      setTimeout(() => {
        lenis!.scrollTo(window.scrollY, { immediate: true, force: true }); // sync to where the browser landed
        root.style.scrollBehavior = '';
      });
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
  servicesWow(ctx); // wow 11: /services + service pages
  industriesWow(ctx); // wow 12: /industries + industry pages
  sprintWow(ctx); // wow 13: /sprint
  trustWow(ctx); // wow 14: /security, /privacy-policy, 404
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
  if (restoreY > 0) {
    jump(restoreY);
    ScrollTrigger.update();
  }
  register(() => {
    ScrollTrigger.getAll().forEach((t) => t.kill());
    gsap.globalTimeline.clear();
  });
  if (!gate.saveData) videoOrchestrator(); // Save-Data: posters only
}
