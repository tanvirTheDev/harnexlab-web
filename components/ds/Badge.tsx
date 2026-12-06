import type { ReactNode } from 'react';
import { cx } from './cx';

/** Trust bar: one glass container, role=group. Clutch chip is earned-only (off at launch). */
export function TrustBar({ children, clutch = false, label = 'Team facts', className }: { children: ReactNode; clutch?: boolean; label?: string; className?: string }) {
  return (
    <div className={cx('trust-bar', className)} role="group" aria-label={label} data-clutch={clutch ? 'earned' : undefined}>
      {children}
    </div>
  );
}
export function TrustChip({ children, rating }: { children: ReactNode; rating?: boolean }) {
  return <span className={cx('trust-chip', rating && 'trust-chip--rating')}>{children}</span>;
}

export function SkillTags({ tags }: { tags: readonly string[] }) {
  return (
    <ul className="skill-tags" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
      {tags.map((t, i) => (
        <li key={`${t}-${i}`} className="skill-tag">
          {t}
        </li>
      ))}
    </ul>
  );
}

export function SkillTagLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a className={cx('skill-tag', 'skill-tag--link', className)} href={href}>
      {children}
    </a>
  );
}

export function ConfidentialChip() {
  return (
    <span className="chip-confidential">
      <span className="dot" aria-hidden="true" />
      Confidential project
    </span>
  );
}

/** Partner badge. Only render once actually earned (PRD H11). Links to the issuing directory. */
export function Badge({ href, children, mark, className }: { href: string; children: ReactNode; mark?: string; className?: string }) {
  return (
    <a className={cx('badge', className)} href={href} rel="noopener">
      {mark && (
        <span className="badge__mark" aria-hidden="true">
          {mark}
        </span>
      )}
      {children}
    </a>
  );
}
