import type { ReactNode } from 'react';

export type FaqItem = { q: string; a: ReactNode; open?: boolean };

/** Native <details>/<summary>: works JS-off, keyboard-operable, state exposed natively. */
export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="faq">
      {items.map((it) => (
        <details key={it.q} open={it.open}>
          <summary>
            <span>{it.q}</span>
            <svg className="icon" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
            </svg>
          </summary>
          <div className="faq__answer">{it.a}</div>
        </details>
      ))}
    </div>
  );
}
