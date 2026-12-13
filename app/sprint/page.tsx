import type { Metadata } from 'next';
import { Sprint } from '@/components/sprint/Sprint';

export const metadata: Metadata = {
  title: 'Harness Sprint: five days to a plan you keep | Harnexlab',
  description: 'A paid five-day first step: map one problem, design a controlled solution, prototype the riskiest part and get a written plan.',
  alternates: { canonical: '/sprint' },
};

export default function SprintPage() {
  return (
    <main id="main" className="main--flush">
      <Sprint />
    </main>
  );
}
