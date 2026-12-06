import { MemberCard } from '@/components/ds';
import { team } from '@/content/home';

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
          <h2 id="h3-title" data-words>
            {team.title}
          </h2>
          {/* Visible pause control (WCAG 2.2.2). Shown only when it can act: motion-on, or desktop reduced ("Rows static"). */}
          <button className="btn btn--glass btn--sm team-pause" type="button" aria-pressed="false" data-team-pause>
            ⏸ Pause rows
          </button>
        </div>
        {rows.map((row, i) => (
          <div key={i} className="marquee-row" id={`h3-row-${i + 1}`} role="group" aria-label={`Team row ${i + 1}`} data-marquee-row={i + 1}>
            {row.map((m) => (
              <MemberCard key={m.slug} member={{ ...m, photo: '[HD photo]' }} />
            ))}
          </div>
        ))}
        <p>
          <a className="meet-link" href={team.moreHref}>
            {team.moreLabel} <span aria-hidden="true">→</span>
          </a>
        </p>
      </div>
    </section>
  );
}
