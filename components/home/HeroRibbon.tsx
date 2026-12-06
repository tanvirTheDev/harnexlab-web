import { Button } from '@/components/ds';
import { hero } from '@/content/home';
import { RibbonController } from './RibbonController';

/**
 * H2 hero, "light ribbon" version. Server-rendered: black page, real HTML headline (the LCP element), CSS-gradient fallback.
 * A procedural WebGL ribbon (no video, no stock media) is attached after load on capable devices.
 * Switch back to the glass-logo hero with HOME_HERO in content/home.ts.
 */
export function HeroRibbon() {
  return (
    <section className="hero2" id="h2-hero" aria-labelledby="h2-title" data-hero data-hero2>
      <div className="hero2-media" data-hero2-media aria-hidden="true">
        <canvas className="hero2-canvas" />
      </div>
      <div className="hero2-inner container">
        <p className="hero2-pill">
          <span className="hero2-dot" aria-hidden="true" />
          {hero.eyebrow}
        </p>
        <div className="hero2-main">
          <h1 id="h2-title">{hero.title}</h1>
          <p className="sub">{hero.sub}</p>
          <div className="hero2-actions">
            <Button href={hero.primary.href} className="neon-hover">
              {hero.primary.label}
            </Button>
            <Button href={hero.secondary.href} variant="glass">
              {hero.secondary.label}
            </Button>
            <p className="hero2-proof">
              <strong>25 senior people.</strong>
              <span>15 years each.</span>
            </p>
          </div>
        </div>
      </div>
      <div className="hero2-strip container" role="group" aria-label={hero.trustLabel}>
        <span className="hero2-scroll">Scroll — down</span>
        <ul>
          {hero.trust.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
      <RibbonController />
    </section>
  );
}
