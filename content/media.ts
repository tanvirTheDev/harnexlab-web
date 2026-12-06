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
  sources: { src: string; type: 'video/webm' | 'video/mp4'; media?: string }[];
  poster: ImageAsset; // AVIF poster is the LCP element
  durationSec: number;
  placeholder: boolean;
  hasPeople: boolean;
  credit?: ImageAsset['credit'];
};

export type MediaAsset = ImageAsset | VideoAsset;

/** Filled in from Step 4 onward. Keys are stable slots, not file names. */
export const media = {} as const satisfies Record<string, MediaAsset>;

export type MediaKey = keyof typeof media;
