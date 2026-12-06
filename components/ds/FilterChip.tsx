import Link from 'next/link';
import type { ReactNode } from 'react';
import { cx } from './cx';

type Props = { children: ReactNode; count?: number; className?: string; disabled?: boolean };

/** Link chip: JS-off path. Current = aria-current + neon (active filters are the only neon chip). */
export function FilterChipLink({ href, active, children, count, className, disabled }: Props & { href: string; active?: boolean }) {
  return (
    <Link href={href} className={cx('chip', className)} aria-current={active ? 'true' : undefined} aria-disabled={disabled || undefined}>
      {children}
      {count !== undefined && <span className="chip__count">{count}</span>}
    </Link>
  );
}

/** Toggle chip: JS-on, `aria-pressed`. Pair with an `aria-live="polite"` count region. */
export function FilterChipButton({ pressed, onClick, children, count, className, disabled }: Props & { pressed: boolean; onClick?: () => void }) {
  return (
    <button type="button" className={cx('chip', className)} aria-pressed={pressed} onClick={onClick} disabled={disabled}>
      {children}
      {count !== undefined && <span className="chip__count">{count}</span>}
    </button>
  );
}

export function ChipRow({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <div className="chip-row" role="group" aria-label={label}>
      {children}
    </div>
  );
}
