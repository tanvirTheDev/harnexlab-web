'use client';

import { useState } from 'react';
import { site } from '@/content/site';
import { submitLead, type LeadResult } from '@/lib/submit';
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
  const [done, setDone] = useState<(LeadResult & { email: string }) | null>(null);
  const [budget, setBudget] = useState('');
  const [typed, setTyped] = useState(0); // required text fields that are filled in well enough (0–3)
  const filled = typed + (budget ? 1 : 0);

  function onInput(e: React.FormEvent<HTMLFormElement>) {
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? '').trim();
    const ok = { name: !!v('name'), email: /^\S+@\S+\.\S+$/.test(v('email')), problem: v('problem').length >= 20, budget: !!v('budget_range') };
    setTyped([ok.name, ok.email, ok.problem].filter(Boolean).length);
    // Drop an error as soon as its field is fixed; new errors only appear on submit.
    setErrors((prev) => Object.fromEntries(Object.entries(prev).filter(([k]) => !ok[k as keyof typeof ok])));
  }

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
    const first = Object.keys(next)[0];
    if (first) {
      document.getElementById(first === 'budget' ? `budget_range-${BUDGETS[0].value}` : `f-${first}`)?.focus();
      return;
    }
    setSending(true);
    const label = BUDGETS.find((b) => b.value === budget)?.label ?? budget;
    const result = await submitLead({ name: v('name'), email: v('email'), company: v('company'), problem: v('problem'), budget: label, sourcePage });
    setSending(false);
    setDone({ ...result, email: v('email') });
    if (!result.ok) window.location.href = result.mailto;
  }

  if (done?.ok) {
    return (
      <FormSuccess>
        <strong>Message sent.</strong> [Response-time expectation.] We&apos;ll reply to <strong>{done.email}</strong>.
      </FormSuccess>
    );
  }
  if (done) {
    return (
      <FormSuccess>
        <strong>One more step: press send in your email app.</strong> It should open with your message filled in. If nothing opened,{' '}
        <a href={done.mailto}>try again</a> or write to <a href={`mailto:${site.email}`}>{site.email}</a>.
      </FormSuccess>
    );
  }

  return (
    <form className="form-card" onSubmit={onSubmit} onInput={onInput} noValidate>
      <div className="form-meter" aria-hidden="true">
        <span className="form-meter__bar">
          <i style={{ transform: `scaleX(${filled / 4})` }} />
        </span>
        <span className="form-meter__n">{filled} of 4</span>
      </div>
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
