import { showcase } from '@/content/home';
import { media } from '@/content/media';
import { visibleCategories } from '@/content/taxonomy';
import { ShowcaseDeck } from './ShowcaseDeck';

/** H4 server wrapper: resolves posters, sources and chips here so the client deck ships only the six cards' data. */
export function Showcase() {
  const projects = showcase.projects.map((p) => {
    const m = media[p.media];
    return { slug: p.slug, category: p.category, categoryName: p.categoryName, title: p.title, result: p.result, poster: m.poster.src, sources: m.sources.map((s) => ({ src: s.src, type: s.type })) };
  });
  const cats = visibleCategories.filter((c) => showcase.projects.some((p) => p.category === c.slug)).map((c) => ({ slug: c.slug, label: c.shortName ?? c.name }));
  return <ShowcaseDeck title={showcase.title} viewAll={showcase.viewAll} projects={projects} cats={cats} />;
}
