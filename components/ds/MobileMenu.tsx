import Link from 'next/link';
import { industries, visibleCategories } from '@/content/taxonomy';
import { site } from '@/content/site';
import { Logo } from './Logo';

/** Full-screen glass menu. CTA first, full width. Sub-lists are native <details> (JS-free). */
export function MobileMenu({ id = 'mobile-menu', preview = false }: { id?: string; preview?: boolean }) {
  return (
    <div className="mobile-menu" id={id} {...(preview ? { 'aria-label': 'Menu (static specimen)', role: 'group' } : { role: 'dialog', 'aria-modal': true, 'aria-label': 'Menu' })}>
      <div className="mobile-menu__head">
        <Logo />
        <button type="button" className="close" aria-label="Close menu">
          ✕
        </button>
      </div>
      <Link className="header-cta" href={site.ctaHref}>
        {site.ctaLabel}
      </Link>
      <ul>
        <li>
          <details>
            <summary>Work</summary>
            <ul>
              <li><Link href="/work">All work</Link></li>
              {visibleCategories.map((c) => (
                <li key={c.slug}><Link href={`/work/${c.slug}`}>{c.name}</Link></li>
              ))}
            </ul>
          </details>
        </li>
        <li><Link href="/services">Services</Link></li>
        <li>
          <details>
            <summary>Industries</summary>
            <ul>
              {industries.map((i) => (
                <li key={i.slug}><Link href={`/industries/${i.slug}`}>{i.name}</Link></li>
              ))}
            </ul>
          </details>
        </li>
        <li><Link href="/lab">Lab</Link></li>
        <li><Link href="/insights">Insights</Link></li>
        <li><Link href="/sprint">Harness Sprint</Link></li>
        <li><Link href="/security">Security</Link></li>
        <li><Link href="/contact">Contact</Link></li>
      </ul>
      <div className="mobile-menu__foot">
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <a href={site.whatsapp}>WhatsApp</a>
      </div>
    </div>
  );
}
