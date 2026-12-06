import type { Metadata } from 'next';
import { parseSearch, WorkListing, type RawSearch } from '@/components/work/WorkListing';

export const metadata: Metadata = {
  title: 'Work | Harnexlab',
  description: 'Every Harnexlab project, filterable by what we built and who we built it for.',
  alternates: { canonical: '/work' },
};

export default async function WorkPage({ searchParams }: { searchParams: Promise<RawSearch> }) {
  return <WorkListing scope={{}} search={parseSearch(await searchParams)} />;
}
