import { HOME_HERO } from '@/content/home';

/** Picks the hero by HOME_HERO. Dynamic import keeps the unused variant's client code out of the page bundle. */
export async function HomeHero() {
  if (HOME_HERO === 'glass') {
    const { Hero } = await import('./Hero');
    return <Hero />;
  }
  const { HeroRibbon } = await import('./HeroRibbon');
  return <HeroRibbon />;
}
