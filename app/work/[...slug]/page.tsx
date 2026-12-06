import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { parseSearch, WorkListing, type RawSearch } from '@/components/work/WorkListing';
import { categories } from '@/content/taxonomy';
import { resolveScope } from '@/content/work';

type Props = { params: Promise<{ slug: string[] }>; searchParams: Promise<RawSearch> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = resolveScope((await params).slug);
  if (!r || r.kind !== 'category') return {};
  const cat = categories.find((c) => c.slug === r.category)!;
  const name = cat.subs.find((s) => s.slug === r.sub)?.name ?? cat.name;
  return { title: `${name} work | Harnexlab`, alternates: { canonical: `/work/${r.category}${r.sub ? `/${r.sub}` : ''}` } };
}

/**
 * One segment space shared by categories and projects (sitemap §1.1): categories win, then project slugs.
 * The case-study page (C1–C14) is Step 7; until then a project slug is a 404 rather than an empty shell.
 */
export default async function WorkSlugPage({ params, searchParams }: Props) {
  const r = resolveScope((await params).slug);
  if (!r || r.kind === 'project') notFound();
  return <WorkListing scope={{ category: r.category, sub: r.sub }} search={parseSearch(await searchParams)} />;
}
