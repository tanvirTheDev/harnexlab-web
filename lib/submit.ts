/** Stub. The real endpoint is chosen later. Never put keys here. */
export type LeadPayload = {
  name: string;
  email: string;
  company: string;
  problem: string;
  budget: string;
  sourcePage?: string;
};

export async function submitLead(_payload: LeadPayload): Promise<{ ok: true }> {
  void _payload;
  return { ok: true };
}
