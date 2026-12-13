import { site } from '@/content/site';

/**
 * Sends a lead. Set NEXT_PUBLIC_CONTACT_ENDPOINT to a URL that accepts a JSON POST (the real backend: Turnstile,
 * validation, CRM, team email). Without it, or if it fails, the caller gets a pre-filled mailto link instead, so a
 * message is never reported as sent when nothing was sent. Never put keys here.
 */
export type LeadPayload = {
  name: string;
  email: string;
  company: string;
  problem: string;
  budget: string;
  sourcePage?: string;
};

export type LeadResult = { ok: true } | { ok: false; mailto: string };

const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

export function leadMailto(p: LeadPayload): string {
  const subject = `Harness Sprint enquiry from ${p.name}`;
  const body = [p.problem, '', `Name: ${p.name}`, `Email: ${p.email}`, p.company && `Company: ${p.company}`, `Budget range: ${p.budget}`]
    .filter((l) => l !== '')
    .join('\n');
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function submitLead(payload: LeadPayload): Promise<LeadResult> {
  if (endpoint) {
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (res.ok) return { ok: true };
    } catch {
      /* network error: fall through to email */
    }
  }
  return { ok: false, mailto: leadMailto(payload) };
}
