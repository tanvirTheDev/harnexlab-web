import { Button, TrustBar, TrustChip } from '@/components/ds';
import { hero } from '@/content/home';
import { media } from '@/content/media';
import { HeroController } from './HeroController';
import { HeroMark } from './HeroMark';

/**
 * H2 hero. Server-rendered: the poster <img> is the LCP element, all text is real HTML.
 * Layers (bottom→top): poster · video · WebGL canvas · overlay · content.
 * Video and canvas are attached only after load, on capable devices (see HeroController).
 */
export function Hero() {
  const { heroLoop, heroPosterSmall } = media;
  return (
    <section className="hero" id="h2-hero" aria-labelledby="h2-title" data-hero>
      <div className="hero-media" data-hero-media data-tier="1" aria-hidden="true">
        <picture>
          <source media="(max-width: 767px)" srcSet={heroPosterSmall.src} type="image/avif" />
          <img
            className="hero-poster"
            src={heroLoop.poster.src}
            alt=""
            width={heroLoop.poster.width}
            height={heroLoop.poster.height}
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        {/* N8: the <video poster> slot stays in the DOM on mobile too. Sources are attached by HeroController. */}
        <video className="hero-video" muted loop playsInline preload="none" poster={heroPosterSmall.src} tabIndex={-1} />
        <canvas className="hero-canvas" />
      </div>
      <div className="hero-overlay" aria-hidden="true" />
      <HeroMark />
      <div className="hero-inner container">
        <h1 id="h2-title">{hero.title}</h1>
        <p className="sub">{hero.sub}</p>
        <div className="hero-actions">
          <Button href={hero.primary.href} className="neon-hover">
            {hero.primary.label}
          </Button>
          <Button href={hero.secondary.href} variant="glass">
            {hero.secondary.label}
          </Button>
        </div>
        <TrustBar label={hero.trustLabel} className="hero-trust">
          {hero.trust.map((t) => (
            <TrustChip key={t}>{t}</TrustChip>
          ))}
        </TrustBar>
      </div>
      <HeroController sources={media.heroLoop.sources} />
    </section>
  );
}
