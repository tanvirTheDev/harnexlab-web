import { MARK_BLACK_PATH, MARK_BOX, MARK_ORANGE_PATH } from '@/lib/brand/mark';

/**
 * The real logo as the hero's static/Tier-1 mark (and the instant before WebGL takes over).
 * Pure HTML/CSS: the two pieces slide together once, then float. Hidden when the WebGL glass mark is drawing.
 */
export function HeroMark() {
  return (
    <svg className="hero-mark" viewBox={`${MARK_BOX.x} ${MARK_BOX.y} ${MARK_BOX.w} ${MARK_BOX.h}`} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="hm-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF7A33" />
          <stop offset="0.55" stopColor="#FF4F00" />
          <stop offset="1" stopColor="#C23A00" />
        </linearGradient>
        <linearGradient id="hm-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF3E8" />
          <stop offset="1" stopColor="#B8A99C" />
        </linearGradient>
      </defs>
      <path className="hm-a" d={MARK_ORANGE_PATH} fill="url(#hm-a)" />
      <path className="hm-b" d={MARK_BLACK_PATH} fill="url(#hm-b)" />
    </svg>
  );
}
