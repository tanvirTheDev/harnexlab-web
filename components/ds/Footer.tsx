import Link from 'next/link';
import { companyLinks, site } from '@/content/site';
import { industries, visibleCategories } from '@/content/taxonomy';
import { Logo } from './Logo';
import { Badge } from './Badge';

type BadgeData = { label: string; href: string };

/** Footer = canonical NAP surface. Only visible taxonomy renders. Mobile columns collapse via native <details>. */
export function SiteFooter({ badges = [] }: { badges?: BadgeData[] }) {
  const col = (title: string, links: { label: string; href: string }[]) => (
    <nav className="footer-col" aria-label={title}>
      <details open>
        <summary>{title}</summary>
        <ul>
          {links.map((l) => (
            <li key={l.href + l.label}>
              <Link href={l.href}>{l.label}</Link>
            </li>
          ))}
        </ul>
      </details>
    </nav>
  );
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-id">
            <Logo />
            <p>{site.description}</p>
            {site.deckHref && (
              <a className="deck-btn" href={site.deckHref} download>
                ↓ Company deck
              </a>
            )}
          </div>
          {col('Work', [{ label: 'All work', href: '/work' }, ...visibleCategories.map((c) => ({ label: c.name, href: `/work/${c.slug}` }))])}
          {col('Services', [{ label: '[Service pages: admin-managed list]', href: '/services' }])}
          {col('Industries', industries.map((i) => ({ label: i.name, href: `/industries/${i.slug}` })))}
          {col('Company', [...companyLinks])}
          <div className="footer-col footer-contact">
            <details open>
              <summary>Contact</summary>
              <address>
                {site.address.map((l) => (
                  <span key={l}>
                    {l}
                    <br />
                  </span>
                ))}
                <a href={`mailto:${site.email}`}>{site.email}</a>
                <br />
                <a href={site.whatsapp}>WhatsApp</a>
              </address>
              <div className="socials">
                {site.socials.map((s) => (
                  <a key={s.label} href={s.href} aria-label={s.label} data-short={s.short} rel="noopener" />
                ))}
              </div>
            </details>
          </div>
        </div>
        {badges.length > 0 && (
          <div className="footer-badge-slot" role="group" aria-label="Partner badges">
            {badges.map((b) => (
              <Badge key={b.label} href={b.href}>
                {b.label}
              </Badge>
            ))}
          </div>
        )}
        <div className="footer-legal">
          <span>© 2026 {site.name}</span>
          <span style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <a href="#cookie-preferences" data-cookie-preferences>
              Cookie preferences
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
