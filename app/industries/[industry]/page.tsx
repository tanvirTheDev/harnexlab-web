import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { IndustryPage } from '@/components/industries/Industries';
import { getIndustry, industryList } from '@/content/industries';

type Props = { params: Promise<{ industry: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return industryList.map((i) => ({ industry: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const i = getIndustry((await params).industry);
  if (!i) return {};
  return { title: `${i.name} software and AI | Harnexlab`, description: i.headline, alternates: { canonical: `/industries/${i.slug}` } };
}

export default async function Page({ params }: Props) {
  const ind = getIndustry((await params).industry);
  if (!ind) notFound();
  return (
    <main id="main" className="main--flush">
      <IndustryPage ind={ind} />
    </main>
  );
}
