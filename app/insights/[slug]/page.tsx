import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Article } from '@/components/insights/Article';
import { getPost, posts } from '@/content/insights';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return { title: `${p.title} | Harnexlab`, description: p.summary, alternates: { canonical: `/insights/${p.slug}` } };
}

export default async function PostPage({ params }: Props) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  return (
    <main id="main" className="main--flush">
      <Article post={p} />
    </main>
  );
}
