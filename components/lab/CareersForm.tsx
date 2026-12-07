'use client';

import { useState, type FormEvent } from 'react';
import { FormSuccess, SubmitButton, TextAreaField, TextField, TurnstileSlot } from '@/components/ds';

type Errors = Partial<Record<'name' | 'email' | 'message', string>>;

/**
 * L6. Four fields + Turnstile slot (≤5). lead_type=careers keeps it apart from sales leads.
 * Frontend only for now: validates in the browser and shows the inline success state. The real POST + server validation is wired at launch.
 */
export function CareersForm({ success }: { success: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const next: Errors = {};
    if (!String(f.get('name') ?? '').trim()) next.name = 'Enter your name';
    if (!/^\S+@\S+\.\S+$/.test(String(f.get('email') ?? ''))) next.email = 'Enter a valid email, like name@company.com';
    if (String(f.get('message') ?? '').trim().length < 10) next.message = 'Tell us a little more (10+ characters) or paste a link';
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }
    setSent(true);
  }

  if (sent) return <FormSuccess>{success}</FormSuccess>;

  return (
    <form className="careers-form" action="/lab/careers" method="post" noValidate onSubmit={onSubmit}>
      <input type="hidden" name="lead_type" value="careers" />
      <TextField id="cf-name" name="name" label="Name" required autoComplete="name" error={errors.name} />
      <TextField id="cf-email" name="email" type="email" label="Email" required autoComplete="email" error={errors.email} />
      <TextField id="cf-interest" name="interest" label="Role or interest" hint="For example: AI engineer, product design, a project idea" />
      <TextAreaField id="cf-message" name="message" label="Message or portfolio link" required rows={4} error={errors.message} />
      <TurnstileSlot />
      <SubmitButton>Send</SubmitButton>
    </form>
  );
}
