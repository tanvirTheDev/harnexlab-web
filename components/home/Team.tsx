import { MemberCard } from '@/components/ds';
import { team } from '@/content/home';
import { MARK_BLACK_PATH, MARK_BOX, MARK_ORANGE_PATH } from '@/lib/brand/mark';

/** Photo slot until real, consented photos exist: brand-tinted panel with the faint mark and a bracketed label. Never a stock face. */
function PhotoSlot() {
  return (
    <span className="ph">
      <svg className="ph__mark" viewBox={`${MARK_BOX.x} ${MARK_BOX.y} ${MARK_BOX.w} ${MARK_BOX.h}`} aria-hidden="true" focusable="false">
        <path d={MARK_ORANGE_PATH} />
        <path d={MARK_BLACK_PATH} />
      </svg>
      <span className="ph__label">[HD photo]</span>
    </span>
  );
}

/**
 * H3. Base = two static swipeable rows (scroll-snap): the JS-off, touch and reduced-motion state.
 * Desktop + motion-on: the motion layer turns them into opposite-direction drifting marquees.
 * Every card is a real link to its profile (JS-off path). Placeholders are bracketed: no stock faces as staff.
 */
export function Team() {
  const rows = [team.members.slice(0, team.rowSplit), team.members.slice(team.rowSplit)];
  return (
    <section id="h3-team" className="home-sec" aria-labelledby="h3-title">
      <div className="glow" aria-hidden="true" />
      <div className="container">
        <div className="team-head">
          <div className="team-head__text">
            <p className="eyebrow">{team.eyebrow}</p>
            <h2 id="h3-title" data-words>
              {team.title}
            </h2>
            <p className="team-sub">{team.sub}</p>
          </div>
          {/* Visible pause control (WCAG 2.2.2). Shown only when it can act: motion-on, or desktop reduced ("Rows static"). */}
          <button className="btn btn--glass btn--sm team-pause" type="button" aria-pressed="false" data-team-pause>
            ⏸ Pause rows
          </button>
        </div>
        {rows.map((row, i) => (
          <div key={i} className="marquee-row" id={`h3-row-${i + 1}`} role="group" aria-label={`Team row ${i + 1}`} data-marquee-row={i + 1}>
            {row.map((m) => (
              <MemberCard key={m.slug} member={{ ...m, photo: <PhotoSlot /> }} />
            ))}
          </div>
        ))}
        <p className="team-more">
          <a className="btn btn--glass" href={team.moreHref}>
            {team.moreLabel} <span aria-hidden="true">→</span>
          </a>
        </p>
      </div>
    </section>
  );
}
