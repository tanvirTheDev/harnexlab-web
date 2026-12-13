'use client';

import { useState } from 'react';

const verdict = (n: number) =>
  n === 0 ? 'Tick what sounds familiar.' : n === 1 ? 'One is enough to start a conversation.' : n < 4 ? 'This is what a Sprint is for.' : 'This is exactly where we should start.';

/** SP1: the qualifying bullets as a self-check. Plain checkboxes, so it reads fine without script. */
export function FitCheck({ items }: { items: string[] }) {
  const [on, setOn] = useState<boolean[]>(() => items.map(() => false));
  const n = on.filter(Boolean).length;

  return (
    <div className="sp-fit">
      <ul className="sp-fit__list" role="list">
        {items.map((t, i) => (
          <li key={t}>
            <label className={on[i] ? 'is-on' : undefined}>
              <input type="checkbox" checked={on[i]} onChange={() => setOn((s) => s.map((v, k) => (k === i ? !v : v)))} />
              <span className="sp-fit__box" aria-hidden="true">
                ✓
              </span>
              <span>{t}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="sp-fit__meter">
        <span className="sp-fit__bar" aria-hidden="true">
          <i style={{ transform: `scaleX(${n / items.length})` }} />
        </span>
        <p role="status">
          <strong>
            {n} of {items.length}
          </strong>{' '}
          {verdict(n)}
        </p>
        <a className="btn btn--glass" href="#book">
          Talk it through
        </a>
      </div>
    </div>
  );
}
