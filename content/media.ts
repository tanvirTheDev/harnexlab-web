/**
 * THE single media manifest. Every image and video on the site is referenced
 * from here. To swap a placeholder for a real asset, change one entry.
 * Record every stock file in public/media/CREDITS.md.
 */
export type ImageAsset = {
  kind: 'image';
  src: string; // path under /public or absolute URL
  alt: string; // meaningful alt; '' only for decorative
  width: number;
  height: number;
  blurDataURL?: string;
  placeholder: boolean; // true = stock stand-in, owner replaces later
  hasPeople: boolean; // true blocks the pre-publish check on live site
  credit?: { source: 'pexels' | 'coverr' | 'mixkit' | 'unsplash' | 'own'; author: string; url: string; license: string };
};

export type VideoAsset = {
  kind: 'video';
  /** Ordered best-first: AV1/VP9 WebM, then H.264 MP4. No audio track. */
  sources: readonly { src: string; type: 'video/webm' | 'video/mp4'; media?: string }[];
  poster: ImageAsset; // AVIF poster is the LCP element
  durationSec: number;
  placeholder: boolean;
  hasPeople: boolean;
  credit?: ImageAsset['credit'];
};

export type MediaAsset = ImageAsset | VideoAsset;

/** Filled in from Step 4 onward. Keys are stable slots, not file names. */
export const media = {
  /** Home H2 hero loop. People-free abstract light bokeh; loop is crossfaded to be seamless (see .media-src/encode-hero.sh). */
  heroLoop: {
    kind: 'video',
    sources: [
      { src: '/media/hero/hero-720.mp4', type: 'video/mp4', media: '(max-width: 767px)' },
      { src: '/media/hero/hero-1080.webm', type: 'video/webm' },
      { src: '/media/hero/hero-1080.mp4', type: 'video/mp4' },
    ],
    poster: {
      kind: 'image',
      src: '/media/hero/hero-poster-1920.avif',
      alt: '',
      width: 1920,
      height: 1080,
      placeholder: true,
      hasPeople: false,
    },
    durationSec: 10.96,
    placeholder: true,
    hasPeople: false,
    credit: {
      source: 'mixkit',
      author: 'Mixkit',
      url: 'https://mixkit.co/free-stock-video/lights-reflecting-off-of-disco-ball-1357/',
      license: 'Mixkit Free License (commercial use, no attribution required)',
    },
  },
  /** Smaller AVIF poster for ≤767px (same frame). */
  heroPosterSmall: {
    kind: 'image',
    src: '/media/hero/hero-poster-960.avif',
    alt: '',
    width: 960,
    height: 540,
    placeholder: true,
    hasPeople: false,
  },
} as const satisfies Record<string, MediaAsset>;

export type MediaKey = keyof typeof media;
