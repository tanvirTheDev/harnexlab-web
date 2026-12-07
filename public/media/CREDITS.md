# Media credits

Every placeholder asset used on the site is listed here and referenced from `content/media.ts`.
Only HD, commercially licensed stock (Pexels, Coverr, Mixkit for video; Unsplash, Pexels for images).
Stock people are never presented as Harnexlab staff or clients.

| Slot key | File | Source | Author | URL | Licence | People? |
|---|---|---|---|---|---|---|
| `heroLoop` (+ `heroPosterSmall`) | `hero/hero-1080.webm`, `hero/hero-1080.mp4`, `hero/hero-720.mp4`, `hero/hero-poster-1920.avif`, `hero/hero-poster-960.avif` | Mixkit | Mixkit | https://mixkit.co/free-stock-video/bluish-data-center-hallway-23282/ | **Mixkit Restricted License: free 720p is personal use only. Placeholder chosen by the owner 2026-12-07; buy the Envato 4K version (or swap to Pexels/Coverr) before launch** | No |
| `projectLoop1` | `home/project-1.mp4`, `home/project-1-poster.avif` | Mixkit | Mixkit | https://mixkit.co/free-stock-video/tunnels-made-of-forms-with-lines-of-red-light-35644/ | **Mixkit Restricted License: personal use only (checked 2026-12-07). NOT cleared for launch, replace** | No |
| `projectLoop2` | `home/project-2.mp4`, `home/project-2-poster.avif` | Mixkit | Mixkit | https://mixkit.co/free-stock-video/neon-shapes-texture-background-video-35338/ | **Mixkit Restricted License: personal use only (checked 2026-12-07). NOT cleared for launch, replace** | No |
| `projectLoop3` | `home/project-3.mp4`, `home/project-3-poster.avif` | Mixkit | Mixkit | https://mixkit.co/free-stock-video/triangular-tunnel-with-blue-lights-in-its-walls-34317/ | **Mixkit Restricted License: personal use only (checked 2026-12-07). NOT cleared for launch, replace** | No |
| `projectLoop4` | `home/project-4.mp4`, `home/project-4-poster.avif` | Mixkit | Mixkit | https://mixkit.co/free-stock-video/rotating-in-a-cube-with-colored-light-points-34076/ | **Mixkit Restricted License: personal use only (checked 2026-12-07). NOT cleared for launch, replace** | No |
| `projectLoop5` | `home/project-5.mp4`, `home/project-5-poster.avif` | Mixkit | Mixkit | https://mixkit.co/free-stock-video/sparkles-of-neon-lights-flying-in-the-dark-18151/ | **Mixkit Restricted License: personal use only (checked 2026-12-07). NOT cleared for launch, replace** | No |
| `projectLoop6` | `home/project-6.mp4`, `home/project-6-poster.avif` | Mixkit | Mixkit | https://mixkit.co/free-stock-video/colored-tunnel-in-the-shape-of-triangle-vj-loop-35327/ | **Mixkit Restricted License: personal use only (checked 2026-12-07). NOT cleared for launch, replace** | No |
| `postCover1` | `home/post-1.avif` (frame) | Mixkit | Mixkit | https://mixkit.co/free-stock-video/going-through-a-space-tunnel-with-fractal-shapes-31562/ | **Mixkit Restricted License: personal use only (checked 2026-12-07). NOT cleared for launch, replace** | No |
| `postCover2` | `home/post-2.avif` (frame) | Mixkit | Mixkit | https://mixkit.co/free-stock-video/traveling-through-a-tunnel-of-black-cubes-in-3d-31497/ | **Unverified: likely Restricted, replace before launch** | No |
| `postCover3` | `home/post-3.avif` (frame) | Mixkit | Mixkit | https://mixkit.co/free-stock-video/blue-crystal-like-light-leak-overlay-47282/ | **Unverified: likely Restricted, replace before launch** | No |

| `heroLoop` alternative (`HERO_VARIANT='flow'`) | `hero-flow/*` | Mixkit | Mixkit | https://mixkit.co/free-stock-video/scrambled-dots-and-lines-within-a-sphere-of-dots-31771/ | **Mixkit Restricted License: free 720p is personal use only. Design-review placeholder; buy Envato 4K or replace before launch** | No |

Hero re-encode: source is the free 720p file (25 fps, 14.3 s). Last 1.5 s crossfaded into the first 1.5 s, slowed 1.3x, darkened and desaturated, audio removed, via `.media-src/encode-hero.sh`. File names keep `1080` for code compatibility; content is 720p until the 4K version is bought.

Home card loops and covers are re-encoded by `.media-src/encode-cards.sh` (6 s, 960 px, no audio; each ≤ 650 KB). Team, culture and day-video slots stay bracketed placeholders: no stock people are ever shown as staff.


> Licence audit 2026-12-07: only the hero loop (#1357) is under the commercial Mixkit Stock Video Free License. The card loops and post covers above are placeholders for design review only and must be replaced with Pexels/Coverr/Mixkit-free-commercial clips (or paid Envato) before launch.


## Team portraits (placeholder people)
Shown on Home H3 with invented names so the layout reads real. Switch off with `TEAM_PHOTOS = 'none'` in `content/media.ts`. **Launch blocker:** must be replaced by real, consented staff photos; stock people must never be presented as real staff. Cropped 4:5, 480x600 AVIF.

| Slot | File | Source | Author | URL | Licence | People? |
|---|---|---|---|---|---|---|
| `teamPhotos` member-01 | `team/member-01.avif` | Pexels | Pexels contributor | https://www.pexels.com/photo/10816007/ | Pexels License (free commercial use). **Stock person, NOT Harnexlab staff: placeholder, replace with real consented photo before launch** | Yes |
| `teamPhotos` member-02 | `team/member-02.avif` | Pexels | Pexels contributor | https://www.pexels.com/photo/11563145/ | Pexels License (free commercial use). **Stock person, NOT Harnexlab staff: placeholder, replace with real consented photo before launch** | Yes |
| `teamPhotos` member-03 | `team/member-03.avif` | Pexels | Pexels contributor | https://www.pexels.com/photo/12311567/ | Pexels License (free commercial use). **Stock person, NOT Harnexlab staff: placeholder, replace with real consented photo before launch** | Yes |
| `teamPhotos` member-04 | `team/member-04.avif` | Pexels | Pexels contributor | https://www.pexels.com/photo/12903198/ | Pexels License (free commercial use). **Stock person, NOT Harnexlab staff: placeholder, replace with real consented photo before launch** | Yes |
| `teamPhotos` member-05 | `team/member-05.avif` | Pexels | Pexels contributor | https://www.pexels.com/photo/14156537/ | Pexels License (free commercial use). **Stock person, NOT Harnexlab staff: placeholder, replace with real consented photo before launch** | Yes |
| `teamPhotos` member-06 | `team/member-06.avif` | Pexels | Pexels contributor | https://www.pexels.com/photo/15851478/ | Pexels License (free commercial use). **Stock person, NOT Harnexlab staff: placeholder, replace with real consented photo before launch** | Yes |
| `teamPhotos` member-07 | `team/member-07.avif` | Pexels | Pexels contributor | https://www.pexels.com/photo/19805885/ | Pexels License (free commercial use). **Stock person, NOT Harnexlab staff: placeholder, replace with real consented photo before launch** | Yes |
| `teamPhotos` member-08 | `team/member-08.avif` | Pexels | Pexels contributor | https://www.pexels.com/photo/19929608/ | Pexels License (free commercial use). **Stock person, NOT Harnexlab staff: placeholder, replace with real consented photo before launch** | Yes |
| `teamPhotos` member-09 | `team/member-09.avif` | Pexels | Pexels contributor | https://www.pexels.com/photo/23495755/ | Pexels License (free commercial use). **Stock person, NOT Harnexlab staff: placeholder, replace with real consented photo before launch** | Yes |
| `teamPhotos` member-10 | `team/member-10.avif` | Pexels | Pexels contributor | https://www.pexels.com/photo/23496671/ | Pexels License (free commercial use). **Stock person, NOT Harnexlab staff: placeholder, replace with real consented photo before launch** | Yes |
| `teamPhotos` member-11 | `team/member-11.avif` | Pexels | Pexels contributor | https://www.pexels.com/photo/26872232/ | Pexels License (free commercial use). **Stock person, NOT Harnexlab staff: placeholder, replace with real consented photo before launch** | Yes |
| `teamPhotos` member-12 | `team/member-12.avif` | Pexels | Pexels contributor | https://www.pexels.com/photo/29852852/ | Pexels License (free commercial use). **Stock person, NOT Harnexlab staff: placeholder, replace with real consented photo before launch** | Yes |
| `teamPhotos` member-13 | `team/member-13.avif` | Pexels | Pexels contributor | https://www.pexels.com/photo/30004323/ | Pexels License (free commercial use). **Stock person, NOT Harnexlab staff: placeholder, replace with real consented photo before launch** | Yes |
| `teamPhotos` member-14 | `team/member-14.avif` | Pexels | Pexels contributor | https://www.pexels.com/photo/30004325/ | Pexels License (free commercial use). **Stock person, NOT Harnexlab staff: placeholder, replace with real consented photo before launch** | Yes |
| `teamPhotos` member-15 | `team/member-15.avif` | Pexels | Pexels contributor | https://www.pexels.com/photo/30468665/ | Pexels License (free commercial use). **Stock person, NOT Harnexlab staff: placeholder, replace with real consented photo before launch** | Yes |
| `teamPhotos` member-16 | `team/member-16.avif` | Pexels | Pexels contributor | https://www.pexels.com/photo/31409070/ | Pexels License (free commercial use). **Stock person, NOT Harnexlab staff: placeholder, replace with real consented photo before launch** | Yes |
| `teamPhotos` member-17 | `team/member-17.avif` | Pexels | Pexels contributor | https://www.pexels.com/photo/31880922/ | Pexels License (free commercial use). **Stock person, NOT Harnexlab staff: placeholder, replace with real consented photo before launch** | Yes |
| `teamPhotos` member-18 | `team/member-18.avif` | Pexels | Pexels contributor | https://www.pexels.com/photo/37148308/ | Pexels License (free commercial use). **Stock person, NOT Harnexlab staff: placeholder, replace with real consented photo before launch** | Yes |
| `teamPhotos` member-19 | `team/member-19.avif` | Pexels | Pexels contributor | https://www.pexels.com/photo/38197025/ | Pexels License (free commercial use). **Stock person, NOT Harnexlab staff: placeholder, replace with real consented photo before launch** | Yes |
| `teamPhotos` member-20 | `team/member-20.avif` | Pexels | Pexels contributor | https://www.pexels.com/photo/39974540/ | Pexels License (free commercial use). **Stock person, NOT Harnexlab staff: placeholder, replace with real consented photo before launch** | Yes |
| `teamPhotos` member-21 | `team/member-21.avif` | Pexels | Pexels contributor | https://www.pexels.com/photo/4872080/ | Pexels License (free commercial use). **Stock person, NOT Harnexlab staff: placeholder, replace with real consented photo before launch** | Yes |
| `teamPhotos` member-22 | `team/member-22.avif` | Pexels | Pexels contributor | https://www.pexels.com/photo/6804094/ | Pexels License (free commercial use). **Stock person, NOT Harnexlab staff: placeholder, replace with real consented photo before launch** | Yes |
| `teamPhotos` member-23 | `team/member-23.avif` | Pexels | Pexels contributor | https://www.pexels.com/photo/7468194/ | Pexels License (free commercial use). **Stock person, NOT Harnexlab staff: placeholder, replace with real consented photo before launch** | Yes |
| `teamPhotos` member-24 | `team/member-24.avif` | Pexels | Pexels contributor | https://www.pexels.com/photo/7550900/ | Pexels License (free commercial use). **Stock person, NOT Harnexlab staff: placeholder, replace with real consented photo before launch** | Yes |
| `teamPhotos` member-25 | `team/member-25.avif` | Pexels | Pexels contributor | https://www.pexels.com/photo/8171180/ | Pexels License (free commercial use). **Stock person, NOT Harnexlab staff: placeholder, replace with real consented photo before launch** | Yes |


## Home H4 project stack loops (replaces the Mixkit card loops `projectLoop1-6`)
Pexels clips, Pexels License (free commercial use). Re-encoded by `.media-src/encode-projects.sh` (7 s seamless loop, 1280x720, no audio). Placeholder visuals for case studies; hands only, no identifiable faces.

| Slot | File | Source | URL | Licence | People? |
|---|---|---|---|---|---|
| `projectLoop1` | `work/project-1.mp4`, `work/project-1-poster.avif` | Pexels | https://www.pexels.com/video/a-spinning-clicbot-8979503/ | Pexels License | No |
| `projectLoop2` | `work/project-2.mp4`, `work/project-2-poster.avif` | Pexels | https://www.pexels.com/video/looking-at-graphs-using-a-laptop-7947507/ | Pexels License | Hands only |
| `projectLoop3` | `work/project-3.mp4`, `work/project-3-poster.avif` | Pexels | https://www.pexels.com/video/person-browsing-using-mobile-phone-about-stock-market-7681176/ | Pexels License | Hands only |
| `projectLoop4` | `work/project-4.mp4`, `work/project-4-poster.avif` | Pexels | https://www.pexels.com/video/interactive-business-analysis-on-tablet-device-36367681/ | Pexels License | Hands only |
| `projectLoop5` | `work/project-5.mp4`, `work/project-5-poster.avif` | Pexels | https://www.pexels.com/video/digital-shield-with-key-and-blockchain-patterns-40607899/ | Pexels License | No |
| `projectLoop6` | `work/project-6.mp4`, `work/project-6-poster.avif` | Pexels | https://www.pexels.com/video/modern-desktop-coding-setup-with-neon-glow-34279721/ | Pexels License | No |

## Lab page stills (`public/media/lab/`), Pexels License (free commercial use, no attribution required)

Placeholders. Stock people are staging-only: replace with real team, office and culture photos before launch. Re-encode with `.media-src/encode-lab.sh`.

| File | Pexels photo | People |
|---|---|---|
| team-hero-1920.avif, team-hero-1024.avif | https://www.pexels.com/photo/6804068/ | yes |
| day-poster.avif | https://www.pexels.com/photo/1181370/ | yes |
| culture-1.avif | https://www.pexels.com/photo/6794970/ | no |
| culture-2.avif | https://www.pexels.com/photo/5439478/ | yes |
| culture-3.avif | https://www.pexels.com/photo/8518842/ | yes |
| culture-4.avif | https://www.pexels.com/photo/7534226/ | no |
| culture-5.avif | https://www.pexels.com/photo/5961131/ | yes |
| culture-6.avif | https://www.pexels.com/photo/265101/ | no |
| culture-7.avif | https://www.pexels.com/photo/8102252/ | yes |

## "A day at Harnexlab" film (`public/media/lab/day-film.mp4`, `day-film-poster.avif`), Pexels License (free commercial use, no attribution required)

25 s montage, 1920x1080, H.264, no audio. Used on the home Culture section (H9) and the Lab film (L4). Stock people = staging only: replace with the real studio film before launch. Re-cut with `.media-src/encode-day.sh` (sources in `.media-src/day/`, git-ignored).

| Scene | Pexels video | People |
|---|---|---|
| 1 · morning coffee | https://www.pexels.com/video/group-of-people-having-coffee-and-sharing-ideas-7507645/ | yes |
| 2 · working together (also the poster frame) | https://www.pexels.com/video/a-group-of-people-working-together-inside-an-office-4629264/ | yes |
| 3 · meeting laughs | https://www.pexels.com/video/people-laughing-in-a-meeting-7989476/ | yes |
| 4 · sticky-note game | https://www.pexels.com/video/people-working-together-in-office-8135807/ | yes |
| 5 · team celebration | https://www.pexels.com/video/a-group-of-young-professionals-are-having-a-teamwork-5725953/ | yes |

Home Culture photos reuse the Lab stills above (culture-7, -2, -5, -3, -1).

## Case study · client voice film (C12)

| File | Source | Licence | Note |
|---|---|---|---|
| `work/client-voice.mp4`, `work/client-voice-poster.avif` | [Pexels 7698613](https://www.pexels.com/video/a-woman-with-glasses-talking-7698613/) | Pexels License (free commercial use, no attribution required) | Stock person standing in for a client. Staging only: swap for the real recorded client interview before launch. Encoded by `.media-src/encode-voice.sh`. |
