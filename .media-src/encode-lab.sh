#!/bin/sh
# Lab page stills (Pexels, free commercial use). Sources in .media-src/lab/ (git-ignored).
set -e
cd "$(dirname "$0")/lab"; O=../../public/media/lab
enc() { ffmpeg -v error -nostats -y -i "$1" -frames:v 1 -vf "$2" -c:v libsvtav1 -preset 4 -crf ${3:-30} -pix_fmt yuv420p -svtav1-params log-level=0 "$O/$4" 2>/dev/null; }
# L1 hero: 21:9 desktop + 16:9 mobile
enc 6804068.jpg "crop=iw:iw*9/21:0:ih*0.28,scale=1920:-2:flags=lanczos" 28 team-hero-1920.avif
enc 6804068.jpg "crop=iw:iw*9/16:0:ih*0.2,scale=1024:-2:flags=lanczos" 30 team-hero-1024.avif
# L4 film poster
enc 1181370.jpg "crop=iw:iw*9/16:0:ih*0.1,scale=1600:-2:flags=lanczos" 30 day-poster.avif
# L3 culture: tall 4:5 crops + 3:2 landscapes
enc 6794970.jpg "crop=ih*4/5:ih:(iw-ih*4/5)*0.5:0,scale=960:-2:flags=lanczos" 30 culture-1.avif
enc 5439478.jpg "scale=1200:-2:flags=lanczos" 30 culture-2.avif
enc 8518842.jpg "crop=ih*3/2:ih:(iw-ih*3/2)/2:0,scale=1200:-2:flags=lanczos" 30 culture-3.avif
enc 7534226.jpg "scale=1200:-2:flags=lanczos" 30 culture-4.avif
enc 5961131.jpg "scale=1200:-2:flags=lanczos" 30 culture-5.avif
enc 265101.jpg "scale=1200:-2:flags=lanczos" 30 culture-6.avif
enc 8102252.jpg "crop=ih*4/5:ih:(iw-ih*4/5)*0.55:0,scale=960:-2:flags=lanczos" 30 culture-7.avif
