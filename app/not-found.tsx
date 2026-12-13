import type { Metadata } from 'next';
import { NotFound } from '@/components/trust/NotFound';

export const metadata: Metadata = { title: 'Page not found | Harnexlab' };

export default function NotFoundPage() {
  return (
    <main id="main" className="main--flush">
      <NotFound />
    </main>
  );
}
