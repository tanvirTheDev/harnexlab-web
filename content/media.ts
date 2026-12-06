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
  /** Home H4 project card 1: people-free abstract loop (placeholder for a real case-study loop). */
  projectLoop1: {
    kind: 'video',
    sources: [{ src: '/media/home/project-1.mp4', type: 'video/mp4' }],
    poster: { kind: 'image', src: '/media/home/project-1-poster.avif', alt: '', width: 960, height: 540, placeholder: true, hasPeople: false },
    durationSec: 6,
    placeholder: true,
    hasPeople: false,
    credit: { source: 'mixkit', author: 'Mixkit', url: 'https://mixkit.co/free-stock-video/tunnels-made-of-forms-with-lines-of-red-light-35644/', license: 'Mixkit Free License (commercial use, no attribution required)' },
  },
  /** Home H4 project card 2: people-free abstract loop (placeholder for a real case-study loop). */
  projectLoop2: {
    kind: 'video',
    sources: [{ src: '/media/home/project-2.mp4', type: 'video/mp4' }],
    poster: { kind: 'image', src: '/media/home/project-2-poster.avif', alt: '', width: 960, height: 540, placeholder: true, hasPeople: false },
    durationSec: 6,
    placeholder: true,
    hasPeople: false,
    credit: { source: 'mixkit', author: 'Mixkit', url: 'https://mixkit.co/free-stock-video/neon-shapes-texture-background-video-35338/', license: 'Mixkit Free License (commercial use, no attribution required)' },
  },
  /** Home H4 project card 3: people-free abstract loop (placeholder for a real case-study loop). */
  projectLoop3: {
    kind: 'video',
    sources: [{ src: '/media/home/project-3.mp4', type: 'video/mp4' }],
    poster: { kind: 'image', src: '/media/home/project-3-poster.avif', alt: '', width: 960, height: 540, placeholder: true, hasPeople: false },
    durationSec: 6,
    placeholder: true,
    hasPeople: false,
    credit: { source: 'mixkit', author: 'Mixkit', url: 'https://mixkit.co/free-stock-video/triangular-tunnel-with-blue-lights-in-its-walls-34317/', license: 'Mixkit Free License (commercial use, no attribution required)' },
  },
  /** Home H4 project card 4: people-free abstract loop (placeholder for a real case-study loop). */
  projectLoop4: {
    kind: 'video',
    sources: [{ src: '/media/home/project-4.mp4', type: 'video/mp4' }],
    poster: { kind: 'image', src: '/media/home/project-4-poster.avif', alt: '', width: 960, height: 540, placeholder: true, hasPeople: false },
    durationSec: 6,
    placeholder: true,
    hasPeople: false,
    credit: { source: 'mixkit', author: 'Mixkit', url: 'https://mixkit.co/free-stock-video/rotating-in-a-cube-with-colored-light-points-34076/', license: 'Mixkit Free License (commercial use, no attribution required)' },
  },
  /** Home H4 project card 5: people-free abstract loop (placeholder for a real case-study loop). */
  projectLoop5: {
    kind: 'video',
    sources: [{ src: '/media/home/project-5.mp4', type: 'video/mp4' }],
    poster: { kind: 'image', src: '/media/home/project-5-poster.avif', alt: '', width: 960, height: 540, placeholder: true, hasPeople: false },
    durationSec: 6,
    placeholder: true,
    hasPeople: false,
    credit: { source: 'mixkit', author: 'Mixkit', url: 'https://mixkit.co/free-stock-video/sparkles-of-neon-lights-flying-in-the-dark-18151/', license: 'Mixkit Free License (commercial use, no attribution required)' },
  },
  /** Home H4 project card 6: people-free abstract loop (placeholder for a real case-study loop). */
  projectLoop6: {
    kind: 'video',
    sources: [{ src: '/media/home/project-6.mp4', type: 'video/mp4' }],
    poster: { kind: 'image', src: '/media/home/project-6-poster.avif', alt: '', width: 960, height: 540, placeholder: true, hasPeople: false },
    durationSec: 6,
    placeholder: true,
    hasPeople: false,
    credit: { source: 'mixkit', author: 'Mixkit', url: 'https://mixkit.co/free-stock-video/colored-tunnel-in-the-shape-of-triangle-vj-loop-35327/', license: 'Mixkit Free License (commercial use, no attribution required)' },
  },
  /** Home H12 insight cover 1: people-free frame (placeholder). */
  postCover1: { kind: 'image', src: '/media/home/post-1.avif', alt: '', width: 800, height: 450, placeholder: true, hasPeople: false, credit: { source: 'mixkit', author: 'Mixkit', url: 'https://mixkit.co/free-stock-video/going-through-a-space-tunnel-with-fractal-shapes-31562/', license: 'Mixkit Free License (commercial use, no attribution required)' } },
  /** Home H12 insight cover 2: people-free frame (placeholder). */
  postCover2: { kind: 'image', src: '/media/home/post-2.avif', alt: '', width: 800, height: 450, placeholder: true, hasPeople: false, credit: { source: 'mixkit', author: 'Mixkit', url: 'https://mixkit.co/free-stock-video/traveling-through-a-tunnel-of-black-cubes-in-3d-31497/', license: 'Mixkit Free License (commercial use, no attribution required)' } },
  /** Home H12 insight cover 3: people-free frame (placeholder). */
  postCover3: { kind: 'image', src: '/media/home/post-3.avif', alt: '', width: 800, height: 450, placeholder: true, hasPeople: false, credit: { source: 'mixkit', author: 'Mixkit', url: 'https://mixkit.co/free-stock-video/blue-crystal-like-light-leak-overlay-47282/', license: 'Mixkit Free License (commercial use, no attribution required)' } },
} as const satisfies Record<string, MediaAsset>;

export type MediaKey = keyof typeof media;
