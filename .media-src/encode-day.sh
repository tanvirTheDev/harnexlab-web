#!/bin/bash
# "A day at Harnexlab" culture film: 5 Pexels clips (Pexels License, free commercial use) cut into one ~24 s montage.
# coffee 7507645 → work 4629264 → meeting 7989476 → hangout 8135807 → team cheer 5725953. 0.6 s crossfades, no audio.
set -e
cd "$(dirname "$0")/day"
O=../../public/media/lab; mkdir -p $O
D=5.4; X=0.6
V="scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=25,setsar=1,format=yuv420p"
ffmpeg -v error -y \
  -ss 0.5 -t $D -i 7507645.mp4 -ss 2 -t $D -i 4629264.mp4 -ss 3.5 -t $D -i 7989476.mp4 -ss 3 -t $D -i 8135807.mp4 -ss 0.2 -t 6.2 -i 5725953.mp4 \
  -filter_complex "[0:v]$V[a];[1:v]$V[b];[2:v]$V[c];[3:v]$V[d];[4:v]$V[e];\
[a][b]xfade=transition=fade:duration=$X:offset=4.8[ab];[ab][c]xfade=transition=fade:duration=$X:offset=9.6[abc];\
[abc][d]xfade=transition=fade:duration=$X:offset=14.4[abcd];[abcd][e]xfade=transition=fade:duration=$X:offset=19.2,fade=t=out:st=24.6:d=0.8[v]" \
  -map "[v]" -an -c:v libx264 -crf 25 -preset slow -profile:v high -pix_fmt yuv420p -movflags +faststart $O/day-film.mp4
# poster = a bright frame from the "work" scene, 1600x900 AVIF
ffmpeg -v error -y -ss 7.2 -i $O/day-film.mp4 -frames:v 1 -vf scale=1600:900 -c:v libsvtav1 -preset 4 -crf 30 -pix_fmt yuv420p $O/day-film-poster.avif 2>/dev/null
ffprobe -v error -show_entries format=duration,size -of csv=p=0 $O/day-film.mp4
ls -la $O/day-film*
