'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, useTransition } from 'react';
import { industries } from '@/content/taxonomy';

/**
 * W2 industry + search. JS-off: a plain GET form to the current scope (Apply button). JS-on: change/typing updates the URL
 * with a client navigation (server-rendered fragment, no full reload, scroll kept) and the Apply button is hidden.
 */
export function FilterForm({ basePath, industry, q }: { basePath: string; industry?: string; q?: string }) {
  const router = useRouter();
  const [, start] = useTransition();
  const [text, setText] = useState(q ?? '');
  const formRef = useRef<HTMLFormElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const first = useRef(true);

  const go = (ind: string, query: string, replace = false) => {
    const sp = new URLSearchParams();
    if (ind) sp.set('industry', ind);
    if (query.trim()) sp.set('q', query.trim());
    const href = `${basePath}${sp.size ? `?${sp}` : ''}`;
    start(() => (replace ? router.replace(href, { scroll: false }) : router.push(href, { scroll: false })));
  };

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => go(formRef.current?.industry.value ?? '', text, true), 350);
    return () => clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <form
      ref={formRef}
      className="filter-form"
      action={basePath}
      method="get"
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        go(e.currentTarget.industry.value, text);
      }}
    >
      <label htmlFor="w2-industry">Industry</label>
      <select id="w2-industry" name="industry" className="select" defaultValue={industry ?? ''} onChange={(e) => go(e.target.value, text)}>
        <option value="">All industries</option>
        {industries.map((i) => (
          <option key={i.slug} value={i.slug}>
            {i.name}
          </option>
        ))}
      </select>
      <label htmlFor="w2-q">Search</label>
      <input id="w2-q" name="q" type="search" className="input" placeholder="Search projects…" value={text} onChange={(e) => setText(e.target.value)} />
      <button className="btn btn--glass btn--sm filter-apply" type="submit">
        Apply
      </button>
    </form>
  );
}
