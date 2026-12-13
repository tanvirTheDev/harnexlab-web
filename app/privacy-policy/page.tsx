import type { Metadata } from 'next';
import { Privacy } from '@/components/trust/Privacy';

export const metadata: Metadata = {
  title: 'Privacy Policy | Harnexlab',
  description: 'What this website collects, why, and your rights.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPage() {
  return (
    <main id="main" className="main--flush">
      <Privacy />
    </main>
  );
}
