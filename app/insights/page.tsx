import type { Metadata } from 'next';
import { InsightsIndex } from '@/components/insights/InsightsIndex';
import { insightsCopy } from '@/content/insights';

export const metadata: Metadata = {
  title: 'Insights: articles and videos | Harnexlab',
  description: insightsCopy.sub,
  alternates: { canonical: '/insights' },
};

type Props = { searchParams: Promise<{ topic?: string | string[]; page?: string | string[] }> };
const one = (v?: string | string[]) => (Array.isArray(v) ? v[0] : v);

export default async function InsightsPage({ searchParams }: Props) {
  const sp = await searchParams;
  return (
    <main id="main" className="main--flush">
      <InsightsIndex topic={one(sp.topic)} page={Math.min(20, Math.max(1, parseInt(one(sp.page) ?? '1', 10) || 1))} />
    </main>
  );
}
