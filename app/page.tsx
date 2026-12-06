import { HomeHero } from '@/components/home/HomeHero';
import { Showcase } from '@/components/home/Showcase';
import { Team } from '@/components/home/Team';
import { Culture, FinalCta, HomeFaq, Insights, Method, Ownership, Problems, StatsBand } from '@/components/home/Sections';

/** Home. H10 (client voices) and H11 (badges) are off at launch: not rendered, no hole. */
export default function Home() {
  return (
    <main id="main" className="main--flush">
      <HomeHero />
      <Team />
      <Showcase />
      <StatsBand />
      <Problems />
      <Method />
      <Ownership />
      <Culture />
      <Insights />
      <HomeFaq />
      <FinalCta />
    </main>
  );
}
