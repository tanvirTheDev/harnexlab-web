import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from './cx';

type FieldMeta = { id: string; label: string; required?: boolean; hint?: string; error?: string; success?: string };

function Label({ id, label, required }: Pick<FieldMeta, 'id' | 'label' | 'required'>) {
  return (
    <label htmlFor={id}>
      {label}
      {required && (
        <>
          {' '}
          <span className="req" aria-hidden="true">
            *
          </span>
        </>
      )}
    </label>
  );
}

function Messages({ id, hint, error, success }: Pick<FieldMeta, 'id' | 'hint' | 'error' | 'success'>) {
  return (
    <>
      {hint && !error && !success && (
        <p className="hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {error && (
        <p className="error-msg" id={`${id}-err`}>
          <span aria-hidden="true">⚠</span> {error}
        </p>
      )}
      {success && !error && (
        <p className="success-msg" id={`${id}-ok`}>
          <span aria-hidden="true">✓</span> {success}
        </p>
      )}
    </>
  );
}

function describedBy({ id, hint, error, success }: FieldMeta) {
  const ids = [error && `${id}-err`, !error && success && `${id}-ok`, !error && !success && hint && `${id}-hint`].filter(Boolean);
  return ids.length ? ids.join(' ') : undefined;
}

type InputProps = FieldMeta & Omit<ComponentPropsWithoutRef<'input'>, 'id' | 'className'> & { className?: string; wrapperClassName?: string };

/** Visible <label for> always; errors use aria-invalid + aria-describedby. Native validation off, server is the source of truth. */
export function TextField({ id, label, required, hint, error, success, className, wrapperClassName, ...rest }: InputProps) {
  return (
    <div className={cx('field', error && 'field--error', !error && success && 'field--success', wrapperClassName)}>
      <Label id={id} label={label} required={required} />
      <input
        id={id}
        className={cx('input', className)}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy({ id, label, hint, error, success })}
        {...rest}
      />
      <Messages id={id} hint={hint} error={error} success={success} />
    </div>
  );
}

type AreaProps = FieldMeta & Omit<ComponentPropsWithoutRef<'textarea'>, 'id' | 'className'> & { className?: string };
export function TextAreaField({ id, label, required, hint, error, success, className, ...rest }: AreaProps) {
  return (
    <div className={cx('field', error && 'field--error', !error && success && 'field--success')}>
      <Label id={id} label={label} required={required} />
      <textarea
        id={id}
        className={cx('textarea', className)}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy({ id, label, hint, error, success })}
        {...rest}
      />
      <Messages id={id} hint={hint} error={error} success={success} />
    </div>
  );
}

type SelectProps = FieldMeta & Omit<ComponentPropsWithoutRef<'select'>, 'id' | 'className'> & { className?: string; options: readonly { value: string; label: string }[] };
/** Used by the W2 /work industry dropdown only. Not part of the contact form (R-M10). */
export function SelectField({ id, label, required, hint, error, success, className, options, ...rest }: SelectProps) {
  return (
    <div className={cx('field', error && 'field--error')}>
      <Label id={id} label={label} required={required} />
      <select id={id} className={cx('select', className)} required={required} aria-invalid={error ? true : undefined} aria-describedby={describedBy({ id, label, hint, error, success })} {...rest}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <Messages id={id} hint={hint} error={error} success={success} />
    </div>
  );
}

export type ChipOption = { value: string; label: string; disabled?: boolean };

/** Budget range: radio chips in a <fieldset>; selected chip carries neon (active-filter surface). */
export function ChipGroup({ name, legend, options, required, error, hint, defaultValue, value, onChange }: {
  name: string; legend: string; options: readonly ChipOption[]; required?: boolean; error?: string; hint?: string;
  defaultValue?: string; value?: string; onChange?: (v: string) => void;
}) {
  const errId = `${name}-err`;
  const hintId = `${name}-hint`;
  return (
    <fieldset className={cx('field', error && 'field--error')} aria-describedby={error ? errId : hint ? hintId : undefined}>
      <legend className="legend">
        {legend}
        {required && (
          <>
            {' '}
            <span className="req" aria-hidden="true">
              *
            </span>
          </>
        )}
      </legend>
      <div className="chip-group">
        {options.map((o) => {
          const id = `${name}-${o.value}`;
          return (
            <span key={o.value} style={{ display: 'contents' }}>
              <input
                type="radio"
                id={id}
                name={name}
                value={o.value}
                disabled={o.disabled}
                {...(value !== undefined ? { checked: value === o.value, onChange: () => onChange?.(o.value) } : { defaultChecked: defaultValue === o.value })}
              />
              <label htmlFor={id}>{o.label}</label>
            </span>
          );
        })}
      </div>
      {hint && !error && (
        <p className="hint" id={hintId}>
          {hint}
        </p>
      )}
      {error && (
        <p className="error-msg" id={errId}>
          <span aria-hidden="true">⚠</span> {error}
        </p>
      )}
    </fieldset>
  );
}

export function SubmitButton({ children, className, ...rest }: ComponentPropsWithoutRef<'button'>) {
  return (
    <button type="submit" className={cx('submit', className)} {...rest}>
      {children}
    </button>
  );
}

/** Inline success, never an alert dialog. */
export function FormSuccess({ children }: { children: ReactNode }) {
  return (
    <div className="form-success" role="status">
      {children}
    </div>
  );
}

export function TurnstileSlot({ children }: { children?: ReactNode }) {
  return <div className="turnstile-slot">{children ?? '[Turnstile widget slot: accessible mode. Loads after first paint.]'}</div>;
}
