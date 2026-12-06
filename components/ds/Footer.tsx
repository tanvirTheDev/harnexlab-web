import { FooterAccordion } from './FooterAccordion';
import Link from 'next/link';
import { companyLinks, site } from '@/content/site';
import { industries, visibleCategories } from '@/content/taxonomy';
import { Logo } from './Logo';
import { Badge } from './Badge';

type BadgeData = { label: string; href: string };

/** Footer = canonical NAP surface. Only visible taxonomy renders. Mobile columns collapse via native <details>. */
export function SiteFooter({ badges = [], labelSuffix = '' }: { badges?: BadgeData[]; labelSuffix?: string }) {
  const col = (title: string, links: { label: string; href: string }[]) => (
    <nav className="footer-col" aria-label={title + labelSuffix}>
      <details open>
        <summary>{title}</summary>
        <ul>
          {links.map((l) => (
            <li key={l.href + l.label}>
              <Link prefetch={false} href={l.href}>{l.label}</Link>
            </li>
          ))}
        </ul>
      </details>
    </nav>
  );
  return (
    <footer className="site-footer">
      <FooterAccordion />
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
            <Link prefetch={false} href="/privacy-policy">Privacy Policy</Link>
            <a href="#cookie-preferences" data-cookie-preferences>
              Cookie preferences
            </a>
          </span>
        </div>
      </div>
      {/* Collapse accordions before first paint on narrow screens (prevents CLS); FooterAccordion keeps it in sync on resize. */}
      <script dangerouslySetInnerHTML={{ __html: "if(matchMedia('(max-width:600px)').matches)document.querySelectorAll('footer.site-footer .footer-col details').forEach(function(d){d.open=false})" }} />
    </footer>
  );
}
