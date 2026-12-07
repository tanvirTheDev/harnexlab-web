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

/**
 * Hero look. 'hallway' = blue data-center corridor (Mixkit 23282); 'flow' = abstract dots-and-lines network (Mixkit 31771).
 * Both are personal-use-only placeholders: replace/purchase before launch (see public/media/CREDITS.md).
 * Switch back and forth by changing this one value.
 */
const HERO_VARIANT: 'hallway' | 'flow' = 'flow';
const hallLoop: VideoAsset = {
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
  durationSec: 16.5,
  placeholder: true,
  hasPeople: false,
  credit: {
    source: 'mixkit',
    author: 'Mixkit',
    url: 'https://mixkit.co/free-stock-video/bluish-data-center-hallway-23282/',
    license: 'Mixkit Restricted License (personal use only). Placeholder: buy Envato 4K or replace before launch',
  },
};
const hallPosterSmall: ImageAsset = {
  kind: 'image',
  src: '/media/hero/hero-poster-960.avif',
  alt: '',
  width: 960,
  height: 540,
  placeholder: true,
  hasPeople: false,
};
const flowLoop: VideoAsset = {
  kind: 'video',
  sources: [
    { src: '/media/hero-flow/hero-720.mp4', type: 'video/mp4', media: '(max-width: 767px)' },
    { src: '/media/hero-flow/hero-1080.webm', type: 'video/webm' },
    { src: '/media/hero-flow/hero-1080.mp4', type: 'video/mp4' },
  ],
  poster: {
    kind: 'image',
    src: '/media/hero-flow/hero-poster-1920.avif',
    alt: '',
    width: 1920,
    height: 1080,
    placeholder: true,
    hasPeople: false,
  },
  durationSec: 18.6,
  placeholder: true,
  hasPeople: false,
  credit: {
    source: 'mixkit',
    author: 'Mixkit',
    url: 'https://mixkit.co/free-stock-video/scrambled-dots-and-lines-within-a-sphere-of-dots-31771/',
    license: 'Mixkit Restricted License (personal use only). Placeholder: buy Envato 4K or replace before launch',
  },
};
const flowPosterSmall: ImageAsset = {
  kind: 'image',
  src: '/media/hero-flow/hero-poster-960.avif',
  alt: '',
  width: 960,
  height: 540,
  placeholder: true,
  hasPeople: false,
};
const heroHallway = { loop: hallLoop, posterSmall: hallPosterSmall };
const heroFlow = { loop: flowLoop, posterSmall: flowPosterSmall };

/** Filled in from Step 4 onward. Keys are stable slots, not file names. */
export const media = {
  /** Home H2 hero loop + small poster: pick the look with HERO_VARIANT above. */
  heroLoop: HERO_VARIANT === 'flow' ? heroFlow.loop : heroHallway.loop,
  heroPosterSmall: HERO_VARIANT === 'flow' ? heroFlow.posterSmall : heroHallway.posterSmall,
  /** Home H4 project card 1: Pexels stock loop (placeholder for a real case-study loop). */
  projectLoop1: {
    kind: 'video',
    sources: [{ src: '/media/work/project-1.mp4', type: 'video/mp4' }],
    poster: { kind: 'image', src: '/media/work/project-1-poster.avif', alt: '', width: 1280, height: 720, placeholder: true, hasPeople: false },
    durationSec: 7,
    placeholder: true,
    hasPeople: false,
    credit: { source: 'pexels', author: 'Pexels contributor', url: 'https://www.pexels.com/video/a-spinning-clicbot-8979503/', license: 'Pexels License (free commercial use, no attribution required)' },
  },
  /** Home H4 project card 2: Pexels stock loop (placeholder for a real case-study loop). */
  projectLoop2: {
    kind: 'video',
    sources: [{ src: '/media/work/project-2.mp4', type: 'video/mp4' }],
    poster: { kind: 'image', src: '/media/work/project-2-poster.avif', alt: '', width: 1280, height: 720, placeholder: true, hasPeople: false },
    durationSec: 7,
    placeholder: true,
    hasPeople: false,
    credit: { source: 'pexels', author: 'Pexels contributor', url: 'https://www.pexels.com/video/looking-at-graphs-using-a-laptop-7947507/', license: 'Pexels License (free commercial use, no attribution required)' },
  },
  /** Home H4 project card 3: Pexels stock loop (placeholder for a real case-study loop). */
  projectLoop3: {
    kind: 'video',
    sources: [{ src: '/media/work/project-3.mp4', type: 'video/mp4' }],
    poster: { kind: 'image', src: '/media/work/project-3-poster.avif', alt: '', width: 1280, height: 720, placeholder: true, hasPeople: false },
    durationSec: 7,
    placeholder: true,
    hasPeople: false,
    credit: { source: 'pexels', author: 'Pexels contributor', url: 'https://www.pexels.com/video/person-browsing-using-mobile-phone-about-stock-market-7681176/', license: 'Pexels License (free commercial use, no attribution required)' },
  },
  /** Home H4 project card 4: Pexels stock loop (placeholder for a real case-study loop). */
  projectLoop4: {
    kind: 'video',
    sources: [{ src: '/media/work/project-4.mp4', type: 'video/mp4' }],
    poster: { kind: 'image', src: '/media/work/project-4-poster.avif', alt: '', width: 1280, height: 720, placeholder: true, hasPeople: false },
    durationSec: 7,
    placeholder: true,
    hasPeople: false,
    credit: { source: 'pexels', author: 'Pexels contributor', url: 'https://www.pexels.com/video/interactive-business-analysis-on-tablet-device-36367681/', license: 'Pexels License (free commercial use, no attribution required)' },
  },
  /** Home H4 project card 5: Pexels stock loop (placeholder for a real case-study loop). */
  projectLoop5: {
    kind: 'video',
    sources: [{ src: '/media/work/project-5.mp4', type: 'video/mp4' }],
    poster: { kind: 'image', src: '/media/work/project-5-poster.avif', alt: '', width: 1280, height: 720, placeholder: true, hasPeople: false },
    durationSec: 7,
    placeholder: true,
    hasPeople: false,
    credit: { source: 'pexels', author: 'Pexels contributor', url: 'https://www.pexels.com/video/digital-shield-with-key-and-blockchain-patterns-40607899/', license: 'Pexels License (free commercial use, no attribution required)' },
  },
  /** Home H4 project card 6: Pexels stock loop (placeholder for a real case-study loop). */
  projectLoop6: {
    kind: 'video',
    sources: [{ src: '/media/work/project-6.mp4', type: 'video/mp4' }],
    poster: { kind: 'image', src: '/media/work/project-6-poster.avif', alt: '', width: 1280, height: 720, placeholder: true, hasPeople: false },
    durationSec: 7,
    placeholder: true,
    hasPeople: false,
    credit: { source: 'pexels', author: 'Pexels contributor', url: 'https://www.pexels.com/video/modern-desktop-coding-setup-with-neon-glow-34279721/', license: 'Pexels License (free commercial use, no attribution required)' },
  },
  /** Home H12 insight cover 1: people-free frame (placeholder). */
  postCover1: { kind: 'image', src: '/media/home/post-1.avif', alt: '', width: 800, height: 450, placeholder: true, hasPeople: false, credit: { source: 'mixkit', author: 'Mixkit', url: 'https://mixkit.co/free-stock-video/going-through-a-space-tunnel-with-fractal-shapes-31562/', license: 'Mixkit Free License (commercial use, no attribution required)' } },
  /** Home H12 insight cover 2: people-free frame (placeholder). */
  postCover2: { kind: 'image', src: '/media/home/post-2.avif', alt: '', width: 800, height: 450, placeholder: true, hasPeople: false, credit: { source: 'mixkit', author: 'Mixkit', url: 'https://mixkit.co/free-stock-video/traveling-through-a-tunnel-of-black-cubes-in-3d-31497/', license: 'Mixkit Free License (commercial use, no attribution required)' } },
  /** Home H12 insight cover 3: people-free frame (placeholder). */
  postCover3: { kind: 'image', src: '/media/home/post-3.avif', alt: '', width: 800, height: 450, placeholder: true, hasPeople: false, credit: { source: 'mixkit', author: 'Mixkit', url: 'https://mixkit.co/free-stock-video/blue-crystal-like-light-leak-overlay-47282/', license: 'Mixkit Free License (commercial use, no attribution required)' } },
} as const satisfies Record<string, MediaAsset>;

export type MediaKey = keyof typeof media;

/**
 * Team portraits. PLACEHOLDER: free Pexels stock photos of people who are NOT Harnexlab staff, shown with invented names so the
 * design reads real. 'stock' = show them; 'none' = branded bracketed slots. Replace with real, consented photos (one entry each)
 * and set hasPeople-checks accordingly BEFORE launch; never publish stock faces as staff. See public/media/CREDITS.md.
 */
export const TEAM_PHOTOS: 'stock' | 'none' = 'stock';
const teamPexelsIds = ['10816007', '11563145', '12311567', '12903198', '14156537', '15851478', '19805885', '19929608', '23495755', '23496671', '26872232', '29852852', '30004323', '30004325', '30468665', '31409070', '31880922', '37148308', '38197025', '39974540', '4872080', '6804094', '7468194', '7550900', '8171180'];
export const teamPhotos: Record<string, ImageAsset> = Object.fromEntries(
  teamPexelsIds.map((pid, i) => {
    const slug = `member-${String(i + 1).padStart(2, '0')}`;
    return [
      slug,
      {
        kind: 'image',
        src: `/media/team/${slug}.avif`,
        alt: '',
        width: 480,
        height: 600,
        placeholder: true,
        hasPeople: true,
        credit: { source: 'pexels', author: 'Pexels contributor', url: `https://www.pexels.com/photo/${pid}/`, license: 'Pexels License (free commercial use; people are not Harnexlab staff, placeholder only)' },
      } satisfies ImageAsset,
    ];
  }),
);

/* ---------- Lab page stills (Pexels stock, placeholders: real team + office photos before launch) ---------- */
const px = (id: number) => ({ source: 'pexels' as const, author: 'Pexels contributor', url: `https://www.pexels.com/photo/${id}/`, license: 'Pexels License (free commercial use, no attribution required)' });
const lab = (src: string, alt: string, width: number, height: number, hasPeople: boolean, credit: ImageAsset['credit']): ImageAsset => ({ kind: 'image', src: `/media/lab/${src}`, alt, width, height, placeholder: true, hasPeople, credit });

export const labMedia = {
  /** L1 hero: 21:9 desktop, 16:9 mobile (same Pexels frame). Stock people = staging only; real whole-team photo before launch. */
  hero: lab('team-hero-1920.avif', 'The Harnexlab team at work in the studio', 1920, 822, true, px(6804068)),
  heroMobile: lab('team-hero-1024.avif', 'The Harnexlab team at work in the studio', 1024, 576, true, px(6804068)),
  /** L4 film poster. */
  dayPoster: lab('day-poster.avif', '', 1600, 900, true, px(1181370)),
  /** L4 + home H9 "A day at Harnexlab": 25 s montage of 5 Pexels clips (.media-src/encode-day.sh). No audio. Stock people = staging only. */
  dayFilm: {
    kind: 'video',
    sources: [{ src: '/media/lab/day-film.mp4', type: 'video/mp4' }],
    poster: lab('day-film-poster.avif', 'Colleagues talking around laptops in a bright studio', 1600, 900, true, { source: 'pexels', author: 'Pexels contributor', url: 'https://www.pexels.com/video/a-group-of-people-working-together-inside-an-office-4629264/', license: 'Pexels License (free commercial use, no attribution required)' }),
    durationSec: 25,
    placeholder: true,
    hasPeople: true,
    credit: { source: 'pexels', author: 'Pexels contributors (5 clips, see CREDITS.md)', url: 'https://www.pexels.com/video/group-of-people-having-coffee-and-sharing-ideas-7507645/', license: 'Pexels License (free commercial use, no attribution required)' },
  } satisfies VideoAsset,
  /** L3 culture gallery, in masonry order. */
  culture: [
    lab('culture-1.avif', 'Open studio with rows of desks and blue chairs', 960, 1200, false, px(6794970)),
    lab('culture-2.avif', 'Strategy session at the whiteboard', 1200, 800, true, px(5439478)),
    lab('culture-3.avif', 'Team lunch around the big wooden table', 1200, 800, true, px(8518842)),
    lab('culture-4.avif', 'Quiet meeting room with warm walls', 1200, 802, false, px(7534226)),
    lab('culture-5.avif', 'Pizza and planning in front of the goals board', 1200, 800, true, px(5961131)),
    lab('culture-6.avif', 'A desk set up for focused work', 1200, 798, false, px(265101)),
    lab('culture-7.avif', 'Celebrating a release with takeout', 960, 1200, true, px(8102252)),
  ],
};

/** Case study C12 "Client voice" film. Pexels 7698613, 19 s, no audio (.media-src/encode-voice.sh).
 *  Stock person = staging only: replace with the real client's recorded interview (and captions) before launch. */
const voiceCredit = { source: 'pexels' as const, author: 'Pexels contributor', url: 'https://www.pexels.com/video/a-woman-with-glasses-talking-7698613/', license: 'Pexels License (free commercial use, no attribution required)' };
export const caseMedia = {
  clientVoice: {
    kind: 'video',
    sources: [{ src: '/media/work/client-voice.mp4', type: 'video/mp4' }],
    poster: { kind: 'image', src: '/media/work/client-voice-poster.avif', alt: 'Client speaking on camera in a bright office', width: 1600, height: 900, placeholder: true, hasPeople: true, credit: voiceCredit },
    durationSec: 19,
    placeholder: true,
    hasPeople: true,
    credit: voiceCredit,
  } satisfies VideoAsset,
};
