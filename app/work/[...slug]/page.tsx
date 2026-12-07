import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CaseStudy } from '@/components/case/CaseStudy';
import { parseSearch, WorkListing, type RawSearch } from '@/components/work/WorkListing';
import { getCaseStudy } from '@/content/case-studies';
import { categories } from '@/content/taxonomy';
import { resolveScope } from '@/content/work';

type Props = { params: Promise<{ slug: string[] }>; searchParams: Promise<RawSearch> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = resolveScope((await params).slug);
  if (r?.kind === 'project') {
    const cs = getCaseStudy(r.slug);
    if (!cs) return {};
    // Title/OG use the project name only: client identity never leaks into metadata (confidential rule).
    return {
      title: `${cs.project.title} · ${cs.categoryName} case study | Harnexlab`,
      description: `${cs.categoryName} case study: ${cs.project.result}.`,
      alternates: { canonical: `/work/${cs.project.slug}` },
    };
  }
  if (!r) return {};
  const cat = categories.find((c) => c.slug === r.category)!;
  const name = cat.subs.find((s) => s.slug === r.sub)?.name ?? cat.name;
  return { title: `${name} work | Harnexlab`, alternates: { canonical: `/work/${r.category}${r.sub ? `/${r.sub}` : ''}` } };
}

/**
 * One segment space shared by categories and projects (sitemap §1.1): categories win, then project slugs.
 * A project slug renders its case study (C1–C14).
 */
export default async function WorkSlugPage({ params, searchParams }: Props) {
  const r = resolveScope((await params).slug);
  if (!r) notFound();
  if (r.kind === 'project') {
    const cs = getCaseStudy(r.slug);
    if (!cs) notFound();
    return <CaseStudy cs={cs} />;
  }
  return <WorkListing scope={{ category: r.category, sub: r.sub }} search={parseSearch(await searchParams)} />;
}
