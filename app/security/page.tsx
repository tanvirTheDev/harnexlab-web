import type { Metadata } from 'next';
import { Security } from '@/components/trust/Security';

export const metadata: Metadata = {
  title: 'Security: data, access, NDA and ownership | Harnexlab',
  description: 'Where client data lives, who can reach it, NDAs, code ownership and the actual status of certifications.',
  alternates: { canonical: '/security' },
};

export default function SecurityPage() {
  return (
    <main id="main" className="main--flush">
      <Security />
    </main>
  );
}
