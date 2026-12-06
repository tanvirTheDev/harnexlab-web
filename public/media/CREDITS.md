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
