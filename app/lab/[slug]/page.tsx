import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Profile } from '@/components/lab/Profile';
import { getMember, members } from '@/content/lab';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return members.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = getMember((await params).slug);
  if (!m) return {};
  return {
    title: `${m.name}, ${m.role} | Harnexlab Lab`,
    description: `${m.name} is a ${m.role.toLowerCase()} at Harnexlab with ${m.years} years of experience in ${m.skills.join(', ')}.`,
    alternates: { canonical: `/lab/${m.slug}` },
  };
}

export default async function MemberPage({ params }: Props) {
  const m = getMember((await params).slug);
  if (!m) notFound();
  return <Profile m={m} />;
}
