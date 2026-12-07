import Image from 'next/image';
import Link from 'next/link';
import { Button, MemberCard } from '@/components/ds';
import { VideoModal } from '@/components/ds/VideoModal';
import type { Country, Member } from '@/content/lab';
import { TEAM_PHOTOS, teamPhotos } from '@/content/media';
import { site } from '@/content/site';

/** Client-country flags. The emoji is decorative; the country name is always in the accessible name. */
export function Flags({ countries, lead }: { countries: readonly Country[]; lead?: string }) {
  return (
    <ul className="flags" aria-label={lead ?? 'Client countries'}>
      {countries.map((c) => (
        <li key={c.code} title={c.name}>
          <span aria-hidden="true">{c.flag}</span>
          <span className="sr-only">{c.name}</span>
        </li>
      ))}
    </ul>
  );
}

/** L2 card: same component + hover layers as the home H3 team card, plus years and flags. */
export function LabMemberCard({ m, priority }: { m: Member; priority?: boolean }) {
  const img = TEAM_PHOTOS === 'stock' ? teamPhotos[m.slug] : undefined;
  return (
    <MemberCard
      member={{
        slug: m.slug,
        name: img ? m.name : '[Member name]',
        role: `${img ? m.role : '[Role]'} · ${m.years} yrs`,
        skills: img ? m.skills : ['[Skill]', '[Skill]', '[Skill]'],
        extra: <Flags countries={m.countries} />,
        photo: img ? (
          <>
            <Image className="card-member__img" src={img.src} alt="" width={img.width} height={img.height} sizes="(max-width: 767px) 46vw, (max-width: 1023px) 45vw, 290px" priority={priority} />
            <span className="cm-mono" aria-hidden="true" />
            <span className="cm-spot" aria-hidden="true" />
            <span className="cm-cta" aria-hidden="true">
              View profile <span className="cm-cta__arrow">↗</span>
            </span>
          </>
        ) : (
          '[HD photo]'
        ),
      }}
    />
  );
}

/**
 * Sound film slot (L4 / P2): poster + explicit ▶ (never autoplay) opening the shared video modal (VTT, pause, transcript).
 * The transcript is also on the page in a native <details>, so it is crawlable and works with JS off.
 */
export function Film({ id, poster, posterAlt, label, title, transcript, src, captions, portrait, playLabel = 'Play film' }: {
  id: string; poster: string; posterAlt: string; label: string; title: string; transcript: string; src?: string; captions?: string; playLabel?: string;
  /** Profile intro: the member's portrait sits on a warm brand panel instead of a full-bleed still. */
  portrait?: { src: string; width: number; height: number };
}) {
  return (
    <div className="film">
      <div className={portrait ? 'film__frame film__frame--portrait' : 'film__frame'}>
        {portrait ? (
          <Image className="film__portrait" src={portrait.src} alt={posterAlt} width={portrait.width} height={portrait.height} sizes="(max-width: 767px) 50vw, 420px" />
        ) : (
          <Image className="film__poster" src={poster} alt={posterAlt} fill sizes="(max-width: 1023px) 100vw, 960px" />
        )}
        <span className="film__shade" aria-hidden="true" />
        <div className="film__play">
          <VideoModal triggerLabel={<span>{playLabel}</span>} triggerClassName="film__btn" title={title} subtitle={label} src={src} poster={poster} captionsSrc={captions} transcript={<p>{transcript}</p>} />
          <span className="film__label">{label}</span>
        </div>
      </div>
      <details className="transcript" id={`${id}-transcript`}>
        <summary>Read the transcript</summary>
        <p>{transcript}</p>
      </details>
    </div>
  );
}

/** L7 / P6 terminal band (H14 pattern, smaller). */
export function CtaBand({ id, title, keyword, secondary }: { id: string; title: string; keyword?: string; secondary?: { label: string; href: string } }) {
  return (
    <section className="lab-cta final-cta" id={id} aria-labelledby={`${id}-title`}>
      <div className="glow glow--cta" aria-hidden="true" />
      <div className="container">
        <h2 id={`${id}-title`}>
          {title}
          {keyword && <span className="kw">{keyword}</span>}
        </h2>
        <div className="actions">
          <Button href={site.ctaHref} className="neon-hover">
            {site.ctaLabel}
          </Button>
          {secondary && (
            <Link className="btn btn--glass" href={secondary.href} prefetch={false}>
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
