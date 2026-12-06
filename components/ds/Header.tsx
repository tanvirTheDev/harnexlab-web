import Link from 'next/link';
import type { Ref } from 'react';
import { primaryNav, site } from '@/content/site';
import { cx } from './cx';
import { Logo } from './Logo';

export type HeaderProps = {
  current?: string; // href of the current section
  compact?: boolean;
  opaque?: boolean;
  hidden?: boolean;
  /** Production header: fixed overlay (main reserves the space). Specimens leave this off. */
  fixed?: boolean;
  className?: string;
  /** Landmark names must be unique on a page; specimens override this. */
  navLabel?: string;
  headerRef?: Ref<HTMLElement>;
  triggerRef?: Ref<HTMLButtonElement>;
  onMenuOpen?: () => void;
  menuExpanded?: boolean;
};

// prefetch is off on chrome links until the target routes exist (Step 10 re-enables it): prefetching 404s fails Lighthouse best-practices.
export function SiteHeader({ current, compact, opaque, hidden, fixed, className, navLabel = 'Primary', headerRef, triggerRef, onMenuOpen, menuExpanded = false }: HeaderProps) {
  return (
    <header ref={headerRef} id={fixed ? 'site-header' : undefined} className={cx('site-header', fixed && 'site-header--fixed', compact && 'site-header--compact', opaque && 'site-header--opaque', hidden && 'site-header--hidden', className)}>
      <Logo wordmark />
      <nav className="nav" aria-label={navLabel}>
        <ul>
          {primaryNav.map((n) => (
            <li key={n.href}>
              <Link prefetch={false} href={n.href} data-text={n.label} aria-current={current === n.href ? 'page' : undefined}>
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <Link prefetch={false} className="header-cta header-cta--bar" href={site.ctaHref}>
        {site.ctaLabel}
      </Link>
      <button ref={triggerRef} type="button" className="menu-trigger" aria-expanded={menuExpanded} aria-controls="mobile-menu" aria-haspopup="dialog" aria-label="Open menu" onClick={onMenuOpen}>
        ☰
      </button>
    </header>
  );
}
