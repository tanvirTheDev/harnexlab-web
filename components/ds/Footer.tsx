import { FooterAccordion } from './FooterAccordion';
import Link from 'next/link';
import { services } from '@/content/services';
import { companyLinks, site } from '@/content/site';
import { industries, visibleCategories } from '@/content/taxonomy';
import { LogoMark } from './Logo';
import { Badge } from './Badge';

type BadgeData = { label: string; href: string };

/** Footer = canonical NAP surface. Only visible taxonomy renders. Mobile columns collapse via native <details>.
 *  Their `open` is changed on purpose before hydration (≤600px script below), hence suppressHydrationWarning on them only. */
export function SiteFooter({ badges = [], labelSuffix = '' }: { badges?: BadgeData[]; labelSuffix?: string }) {
  const col = (title: string, links: { label: string; href: string }[]) => (
    <nav className="footer-col" aria-label={title + labelSuffix}>
      <details open suppressHydrationWarning>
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
      <span className="foot-line" aria-hidden="true" />
      <FooterAccordion />
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-id">
            <Link className="footer-id__mark" href="/" aria-label="harnexlab — home">
              <LogoMark />
            </Link>
            <p className="footer-tagline">
              {site.tagline.split('. ').map((s, i, a) => (
                <span key={s}>
                  {i < a.length - 1 ? `${s}.` : s}
                  {i < a.length - 1 && <br />}
                </span>
              ))}
            </p>
            <a className="footer-mail" href={`mailto:${site.email}`}>
              <span>{site.email}</span> <span aria-hidden="true">↗</span>
            </a>
            <p>{site.description}</p>
            {site.deckHref && (
              <a className="deck-btn" href={site.deckHref} download>
                ↓ Company deck
              </a>
            )}
          </div>
          {col('Work', [{ label: 'All work', href: '/work' }, ...visibleCategories.map((c) => ({ label: c.name, href: `/work/${c.slug}` }))])}
          {col('Services', services.map((s) => ({ label: s.name, href: `/services/${s.slug}` })))}
          {col('Industries', industries.map((i) => ({ label: i.name, href: `/industries/${i.slug}` })))}
          {col('Company', [...companyLinks])}
          <div className="footer-col footer-contact">
            <details open suppressHydrationWarning>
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
      </div>
      {/* Giant wordmark (decorative: the real name is in the logo link above). Letters rise in on scroll; on desktop they lift under the pointer. */}
      <div className="footer-mark-wrap" aria-hidden="true">
        <div className="footer-mark" data-footer-mark>
          {'harnexlab'.split('').map((ch, i) => (
            <span className="fm-l" key={i}>
              <span className="fm-w">
                <span className="fm-g">{ch}</span>
                <span className="fm-o">{ch}</span>
              </span>
            </span>
          ))}
          <span className="fm-dot" />
        </div>
      </div>
      <div className="footer-inner">
        <div className="footer-legal">
          <span>© 2026 {site.name}</span>
          <span className="footer-legal__links">
            <Link prefetch={false} href="/privacy-policy">Privacy Policy</Link>
            {/* The site sets no cookies today. Add a consent banner here before adding analytics or other trackers. */}
            <Link prefetch={false} href="/privacy-policy#cookies">
              Cookies
            </Link>
          </span>
          <a className="back-top" href="#" data-back-top>
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
      {/* Collapse accordions before first paint on narrow screens (prevents CLS); FooterAccordion keeps it in sync on resize. */}
      <script dangerouslySetInnerHTML={{ __html: "if(matchMedia('(max-width:600px)').matches)document.querySelectorAll('footer.site-footer .footer-col details').forEach(function(d){d.open=false})" }} />
    </footer>
  );
}
