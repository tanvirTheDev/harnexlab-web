# Media credits

Every placeholder asset used on the site is listed here and referenced from `content/media.ts`.
Only HD, commercially licensed stock (Pexels, Coverr, Mixkit for video; Unsplash, Pexels for images).
Stock people are never presented as Harnexlab staff or clients.

| Slot key | File | Source | Author | URL | Licence | People? |
|---|---|---|---|---|---|---|
| `heroLoop` (+ `heroPosterSmall`) | `hero/hero-1080.webm`, `hero/hero-1080.mp4`, `hero/hero-720.mp4`, `hero/hero-poster-1920.avif`, `hero/hero-poster-960.avif` | Mixkit | Mixkit | https://mixkit.co/free-stock-video/lights-reflecting-off-of-disco-ball-1357/ | Mixkit Free License (commercial use OK) | No |

Hero re-encode: source is the 1080p original (24 fps, 12.46 s). The last 1.5 s is crossfaded into the first 1.5 s for a seamless 10.96 s loop, audio removed, encoded with `.media-src/encode-hero.sh`. Placeholder: the owner can replace by changing `heroLoop` in `content/media.ts`.
