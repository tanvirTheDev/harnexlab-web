import type { Metadata } from 'next';
import { ServicesIndex } from '@/components/services/ServicesIndex';

export const metadata: Metadata = {
  title: 'Services: AI automation, software, cloud and design | Harnexlab',
  description: 'Harnexlab turns complex business work into simple, controlled systems. See the problems we solve and the service for each.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <main id="main" className="main--flush">
      <ServicesIndex />
    </main>
  );
}
