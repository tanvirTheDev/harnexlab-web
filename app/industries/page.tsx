import type { Metadata } from 'next';
import { IndustriesIndex } from '@/components/industries/Industries';
import { industriesCopy } from '@/content/industries';

export const metadata: Metadata = {
  title: `Industries we build for | Harnexlab`,
  description: industriesCopy.answer,
  alternates: { canonical: '/industries' },
};

export default function Page() {
  return (
    <main id="main" className="main--flush">
      <IndustriesIndex />
    </main>
  );
}
