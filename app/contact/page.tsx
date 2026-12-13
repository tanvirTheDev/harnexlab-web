import type { Metadata } from 'next';
import { Contact } from '@/components/contact/Contact';

export const metadata: Metadata = {
  title: 'Contact: Book a Harness Sprint | Harnexlab',
  description: 'Book a call or send us the complex problem. Email, WhatsApp and office details.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <main id="main" className="main--flush">
      <Contact />
    </main>
  );
}
