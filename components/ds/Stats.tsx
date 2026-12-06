import { cx } from './cx';

export type StatData = { value: string; label: string; measure?: string; final?: number; prefix?: string; suffix?: string };

/** The final value is always in the HTML. `data-final` lets the motion layer count up (motion-on only). */
export function Stat({ value, label, measure, final, prefix, suffix, measured }: StatData & { measured?: boolean }) {
  return (
    <div className={cx('stat', measured && 'stat--measured')}>
      <span className="stat__value num" data-final={final} data-prefix={prefix} data-suffix={suffix}>
        {value}
      </span>
      <p className="stat__label">{label}</p>
      {measure && <p className="stat__measure">{measure}</p>}
    </div>
  );
}

export function StatsStrip({ stats, measured, label = 'Harnexlab in numbers' }: { stats: StatData[]; measured?: boolean; label?: string }) {
  return (
    <div className="stats-strip" role="group" aria-label={label}>
      {stats.map((s) => (
        <Stat key={s.label} {...s} measured={measured} />
      ))}
    </div>
  );
}
