import Link from 'next/link';
import { cx } from './cx';

export type Crumb = { label: string; href?: string };

/** Last crumb is the current page (not a link). `mobile` collapses middle crumbs into a native <details>. */
export function Breadcrumb({ items, mobile = true, className, label = 'Breadcrumb' }: { items: Crumb[]; mobile?: boolean; className?: string; label?: string }) {
  const collapse = mobile && items.length > 2;
  const first = items[0]!;
  const middle = collapse ? items.slice(1, -1) : [];
  const rest = collapse ? [items[items.length - 1]!] : items.slice(1);
  const renderItem = (c: Crumb, current: boolean) =>
    current ? (
      <span aria-current="page" className="crumb-truncate">
        {c.label}
      </span>
    ) : (
      <Link href={c.href ?? '#'}>{c.label}</Link>
    );
  return (
    <nav aria-label={label} className={cx('breadcrumb', collapse && 'breadcrumb--mobile', className)}>
      <ol>
        <li>{renderItem(first, items.length === 1)}</li>
        {collapse && (
          <li>
            <details>
              <summary aria-label="Show full path">…</summary>
              <div className="crumbs-middle">
                {middle.map((c) => (
                  <Link key={c.label} href={c.href ?? '#'}>
                    {c.label}
                  </Link>
                ))}
              </div>
            </details>
          </li>
        )}
        {middle.map((c) => (
          <li key={c.label} className="crumb-wide">
            {renderItem(c, false)}
          </li>
        ))}
        {rest.map((c, i) => (
          <li key={c.label}>{renderItem(c, i === rest.length - 1)}</li>
        ))}
      </ol>
    </nav>
  );
}
