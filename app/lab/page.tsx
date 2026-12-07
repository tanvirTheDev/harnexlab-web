import type { Metadata } from 'next';
import { Lab } from '@/components/lab/Lab';
import { labCopy } from '@/content/lab';

export const metadata: Metadata = {
  title: 'The Lab: 25 people, 35+ skills, one team | Harnexlab',
  description: `${labCopy.hero.sub} Meet the people, the studio and how we work.`,
  alternates: { canonical: '/lab' },
};

type Props = { searchParams: Promise<{ skill?: string | string[] }> };

export default async function LabPage({ searchParams }: Props) {
  const s = (await searchParams).skill;
  return <Lab skill={Array.isArray(s) ? s[0] : s} />;
}
