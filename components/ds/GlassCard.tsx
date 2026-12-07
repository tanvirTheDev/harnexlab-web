import Link from 'next/link';
import type { ReactNode } from 'react';
import { cx } from './cx';
import { SkillTags, ConfidentialChip } from './Badge';

/** Card grids never blur (R-M14): glass fill + border only. Whole card is the link (JS-off path). */
export function GlassCard({ href, title, children, cta, className }: { href?: string; title: string; children?: ReactNode; cta?: string; className?: string }) {
  const body = (
    <>
      <h3>{title}</h3>
      {children && <p>{children}</p>}
      {cta && <span className="arrow">{cta} →</span>}
    </>
  );
  return href ? (
    <Link className={cx('glass-card', className)} href={href} prefetch={false}>
      {body}
    </Link>
  ) : (
    <div className={cx('glass-card', className)}>{body}</div>
  );
}

export type MemberCardData = { slug: string; name: string; role: string; skills: readonly string[]; photo?: ReactNode; previewHint?: string; extra?: ReactNode };

/** Member card. Placeholder portraits are abstract, never stock faces posing as staff. */
export function MemberCard({ member, className }: { member: MemberCardData; className?: string }) {
  return (
    <Link className={cx('glass-card', 'card-member', className)} href={`/lab/${member.slug}`} prefetch={false}>
      <div className="card-member__photo">
        {member.photo ?? '[Photo]'}
        {member.previewHint && <span className="preview-hint">{member.previewHint}</span>}
      </div>
      <div className="card-member__body">
        <div className="card-member__name">{member.name}</div>
        <div className="card-member__role">{member.role}</div>
        {member.extra}
        <SkillTags tags={member.skills} />
      </div>
    </Link>
  );
}

export type ProjectCardData = { slug: string; title: string; category: string; industry?: string; result: string; resultLabel?: string; confidential?: boolean; descriptor?: string; media?: ReactNode; label?: string };

/** Project card. Label uses a solid scrim, no blur (R-M14). Confidential keeps the result number unmasked. */
export function ProjectCard({ project, className, labelShown }: { project: ProjectCardData; className?: string; labelShown?: boolean }) {
  return (
    <Link className={cx('glass-card', 'card-project', project.confidential && 'card-project--confidential', labelShown && 'is-label-shown', className)} href={`/work/${project.slug}`} prefetch={false}>
      <div className="card-project__media">
        {project.media ?? '[Loop video / poster]'}
        <span className="card-project__label">{project.label ?? 'View case study'}</span>
      </div>
      <div className="card-project__body">
        {project.confidential && <ConfidentialChip />}
        <div className="card-project__meta">
          {project.category}
          {project.industry ? ` · ${project.industry}` : ''}
        </div>
        <div className="card-project__title">{project.confidential ? (project.descriptor ?? project.title) : project.title}</div>
        <div className="card-project__result">
          <strong>{project.result}</strong> {project.resultLabel}
        </div>
      </div>
    </Link>
  );
}

export type InfoRow = { label: string; value: ReactNode };

/** C2 info row: definition list, one of the few blurred cards. Absent pairs are simply not rendered. */
export function InfoCard({ rows, className }: { rows: (InfoRow | false | null | undefined)[]; className?: string }) {
  return (
    <div className={cx('glass-card', 'card-info', className)}>
      <dl>
        {rows.filter((r): r is InfoRow => Boolean(r)).map((r) => (
          <div key={r.label} style={{ display: 'contents' }}>
            <dt>{r.label}</dt>
            <dd>{r.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function GlowStage({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx('glow-stage', className)}>{children}</div>;
}
