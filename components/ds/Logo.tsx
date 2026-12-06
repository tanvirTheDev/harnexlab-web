import Link from 'next/link';

/** Two-triangle "h" mark, inline SVG stand-in until the brand asset arrives. Wordmark lowercase (R-m17). */
export function LogoMark() {
  return (
    <svg className="logo__mark" viewBox="0 0 28 28" aria-hidden="true" focusable="false">
      <polygon points="3,26 3,2 14,26" />
      <polygon points="12,26 18.5,12 25,26" />
    </svg>
  );
}

export function Logo({ wordmark = true }: { wordmark?: boolean }) {
  return (
    <Link className="logo" href="/" aria-label="harnexlab — home">
      <LogoMark />
      {wordmark && <span className="logo__word">harnexlab</span>}
    </Link>
  );
}
