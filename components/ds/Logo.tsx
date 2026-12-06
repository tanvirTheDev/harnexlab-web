import Link from 'next/link';
import { MARK_BLACK_PATH, MARK_BOX, MARK_ORANGE_PATH } from '@/lib/brand/mark';

/** The Harnexlab mark: orange wedge + inverted triangle (white on the dark UI, black on light). Wordmark lowercase (R-m17). */
export function LogoMark() {
  return (
    <svg className="logo__mark" viewBox={`${MARK_BOX.x} ${MARK_BOX.y} ${MARK_BOX.w} ${MARK_BOX.h}`} aria-hidden="true" focusable="false">
      <path className="logo__a" d={MARK_ORANGE_PATH} />
      <path className="logo__b" d={MARK_BLACK_PATH} />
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
