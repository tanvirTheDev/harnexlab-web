'use client';

import { useRef, useState } from 'react';

/**
 * W4. JS-on: fetches the next server-rendered page, appends its cards, updates ?page= with replaceState, keeps focus on the
 * button and announces the new count. JS-off: the real prev/next links in the pager do the same job.
 */
export function LoadMore({ nextHref, total, shown, pageSize }: { nextHref: string; total: number; shown: number; pageSize: number }) {
  const [next, setNext] = useState<string | null>(nextHref);
  const [count, setCount] = useState(shown);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const btn = useRef<HTMLButtonElement>(null);

  const load = async () => {
    if (!next || busy) return;
    setBusy(true);
    try {
      const res = await fetch(next, { headers: { accept: 'text/html' } });
      const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
      const cards = [...doc.querySelectorAll('#w3-list > *')];
      const list = document.getElementById('w3-list');
      if (!list || !cards.length) throw new Error('empty');
      cards.forEach((c) => list.appendChild(document.importNode(c, true)));
      window.dispatchEvent(new CustomEvent('hl:cards-added', { detail: { container: list } }));
      const url = new URL(next, location.href);
      history.replaceState(null, '', `${url.pathname}${url.search}`);
      const newCount = count + cards.length;
      setCount(newCount);
      setMsg(`Showing ${newCount} of ${total} projects`);
      const link = doc.querySelector<HTMLAnchorElement>('#w4-pager a[rel="next"]');
      setNext(link ? link.getAttribute('href') : null);
    } catch {
      location.href = next; // never a dead button: fall back to the real paginated page
    } finally {
      setBusy(false);
      btn.current?.focus();
    }
  };

  return (
    <div className="loadmore">
      <p className="sr-only" role="status" aria-live="polite">
        {msg}
      </p>
      {next ? (
        <button ref={btn} type="button" className="btn btn--glass" onClick={load} disabled={busy} aria-busy={busy}>
          {busy ? 'Loading…' : `Load more (${Math.min(pageSize, total - count)} more)`}
        </button>
      ) : (
        <p className="end-note">You’ve seen all {total} projects.</p>
      )}
    </div>
  );
}
