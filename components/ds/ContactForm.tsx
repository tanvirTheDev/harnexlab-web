'use client';

import { useState } from 'react';
import { submitLead } from '@/lib/submit';
import { ChipGroup, FormSuccess, SubmitButton, TextAreaField, TextField, TurnstileSlot } from './Form';

/** CO3: exactly 5 fields (R-M10): name, email, company, problem, budget. Budget labels are placeholders. */
const BUDGETS = [
  { value: 'range-1', label: '[Range 1]' },
  { value: 'range-2', label: '[Range 2]' },
  { value: 'range-3', label: '[Range 3]' },
  { value: 'not-sure', label: 'Not sure yet' },
] as const;

type Errors = Partial<Record<'name' | 'email' | 'problem' | 'budget', string>>;

export function ContactForm({ sourcePage }: { sourcePage?: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const [budget, setBudget] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? '').trim();
    const next: Errors = {};
    if (!v('name')) next.name = 'Please tell us your name.';
    if (!/^\S+@\S+\.\S+$/.test(v('email'))) next.email = 'Enter an email we can reply to.';
    if (v('problem').length < 20) next.problem = 'Tell us a bit more: at least 20 characters.';
    if (!budget) next.budget = 'Pick a budget range.';
    setErrors(next);
    if (Object.keys(next).length) {
      (e.currentTarget.querySelector('[aria-invalid="true"], .field--error input') as HTMLElement | null)?.focus();
      return;
    }
    setSending(true);
    await submitLead({ name: v('name'), email: v('email'), company: v('company'), problem: v('problem'), budget, sourcePage });
    setSending(false);
    setDone(v('email'));
  }

  if (done) {
    return (
      <FormSuccess>
        <strong>Message sent.</strong> [Response-time expectation.] We&apos;ll reply to <strong>{done}</strong>.
      </FormSuccess>
    );
  }

  return (
    <form className="form-card" onSubmit={onSubmit} noValidate>
      <TextField id="f-name" name="name" label="Name" required autoComplete="name" placeholder="[Your name]" error={errors.name} />
      <TextField id="f-email" name="email" type="email" label="Email" required autoComplete="email" placeholder="you@[company].com" error={errors.email} />
      <TextField id="f-company" name="company" label="Company" autoComplete="organization" placeholder="[Company]" />
      <TextAreaField id="f-problem" name="problem" label="What problem can we take on?" required placeholder="[Describe the complex work: processes, systems, reports…]" error={errors.problem} />
      <ChipGroup name="budget_range" legend="Budget range" required options={BUDGETS} value={budget} onChange={setBudget} error={errors.budget} hint="Pick the closest range." />
      <TurnstileSlot />
      <SubmitButton disabled={sending}>{sending ? 'Sending…' : 'Send. We reply within [__ h]'}</SubmitButton>
    </form>
  );
}
