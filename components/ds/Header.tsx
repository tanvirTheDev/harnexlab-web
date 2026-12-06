import Link from 'next/link';
import { primaryNav, site } from '@/content/site';
import { cx } from './cx';
import { Logo } from './Logo';

export type HeaderProps = {
  current?: string; // href of the current section
  compact?: boolean;
  opaque?: boolean;
  hidden?: boolean;
  /** Presentational for now: Step 3 wires hide/reveal, compact state and the mobile menu. */
  className?: string;
  /** Landmark names must be unique on a page; specimens override this. */
  navLabel?: string;
};

export function SiteHeader({ current, compact, opaque, hidden, className, navLabel = 'Primary' }: HeaderProps) {
  return (
    <header className={cx('site-header', compact && 'site-header--compact', opaque && 'site-header--opaque', hidden && 'site-header--hidden', className)}>
      <Logo wordmark={!compact} />
      <nav className="nav" aria-label={navLabel}>
        <ul>
          {primaryNav.map((n) => (
            <li key={n.href}>
              <Link href={n.href} aria-current={current === n.href ? 'page' : undefined}>
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <Link className="header-cta header-cta--bar" href={site.ctaHref}>
        {site.ctaLabel}
      </Link>
      <button type="button" className="menu-trigger" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu">
        ☰
      </button>
    </header>
  );
}
