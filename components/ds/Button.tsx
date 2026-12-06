import Link from 'next/link';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from './cx';

type Common = { variant?: 'primary' | 'glass' | 'ghost'; size?: 'sm' | 'lg'; full?: boolean; className?: string; children: ReactNode };
type AsLink = Common & { href: string } & Omit<ComponentPropsWithoutRef<'a'>, 'href' | 'className' | 'children'>;
type AsButton = Common & { href?: undefined } & Omit<ComponentPropsWithoutRef<'button'>, 'className' | 'children'>;

/** DS button. `.btn--primary` labels are ink on orange (D5). Dead CTAs use `disabled`. */
export function Button(props: AsLink | AsButton) {
  const { variant = 'primary', size, full, className, children, ...rest } = props;
  const cls = cx('btn', `btn--${variant}`, size && `btn--${size}`, full && 'btn--full', className);
  if ('href' in rest && rest.href !== undefined) {
    const { href, ...a } = rest as Omit<AsLink, keyof Common>;
    return (
      <Link href={href} prefetch={false} className={cls} {...a}>
        {children}
      </Link>
    );
  }
  const b = rest as Omit<AsButton, keyof Common>;
  return (
    <button type="button" className={cls} {...b}>
      {children}
    </button>
  );
}
