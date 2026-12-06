import Link from 'next/link';
import type { MouseEvent, Ref } from 'react';
import { industries, visibleCategories } from '@/content/taxonomy';
import { site } from '@/content/site';
import { Logo } from './Logo';

type Props = {
  id?: string;
  /** Static specimen (styleguide): a plain div, not a live dialog. */
  preview?: boolean;
  dialogRef?: Ref<HTMLDialogElement>;
  onClose?: () => void;
  onNavigate?: (e: MouseEvent<HTMLElement>) => void;
};

/** Full-screen glass menu. CTA first, full width. Sub-lists are native <details>. Live version = native <dialog>. */
export function MobileMenu({ id = 'mobile-menu', preview = false, dialogRef, onClose, onNavigate }: Props) {
  const inner = (
    <>
      <div className="mobile-menu__head">
        <Logo />
        <button type="button" className="close" aria-label="Close menu" autoFocus={!preview} onClick={onClose}>
          ✕
        </button>
      </div>
      <Link prefetch={false} className="header-cta" href={site.ctaHref}>
        {site.ctaLabel}
      </Link>
      <ul>
        <li>
          <details>
            <summary>Work</summary>
            <ul>
              <li><Link prefetch={false} href="/work">All work</Link></li>
              {visibleCategories.map((c) => (
                <li key={c.slug}><Link prefetch={false} href={`/work/${c.slug}`}>{c.name}</Link></li>
              ))}
            </ul>
          </details>
        </li>
        <li><Link prefetch={false} href="/services">Services</Link></li>
        <li>
          <details>
            <summary>Industries</summary>
            <ul>
              <li><Link prefetch={false} href="/industries">All industries</Link></li>
              {industries.map((i) => (
                <li key={i.slug}><Link prefetch={false} href={`/industries/${i.slug}`}>{i.name}</Link></li>
              ))}
            </ul>
          </details>
        </li>
        <li><Link prefetch={false} href="/lab">Lab</Link></li>
        <li><Link prefetch={false} href="/insights">Insights</Link></li>
        <li><Link prefetch={false} href="/sprint">Harness Sprint</Link></li>
        <li><Link prefetch={false} href="/security">Security</Link></li>
        <li><Link prefetch={false} href="/contact">Contact</Link></li>
      </ul>
      <div className="mobile-menu__foot">
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <a href={site.whatsapp}>WhatsApp</a>
      </div>
    </>
  );
  if (preview) {
    return (
      <div className="mobile-menu" id={id} role="group" aria-label="Menu (static specimen)">
        {inner}
      </div>
    );
  }
  return (
    <dialog ref={dialogRef} className="mobile-menu" id={id} aria-label="Menu" onClick={onNavigate}>
      {inner}
    </dialog>
  );
}
