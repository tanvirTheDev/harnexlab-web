import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServicePage } from '@/components/services/ServicePage';
import { getService, services } from '@/content/services';

type Props = { params: Promise<{ service: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).service);
  if (!s) return {};
  return { title: `${s.name}: ${s.problem} | Harnexlab`, description: s.solution, alternates: { canonical: `/services/${s.slug}` } };
}

export default async function Page({ params }: Props) {
  const s = getService((await params).service);
  if (!s) notFound();
  return (
    <main id="main" className="main--flush">
      <ServicePage s={s} />
    </main>
  );
}
