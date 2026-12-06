#!/bin/bash
# Rebuilds the hero loop + encodes from the raw Mixkit 1357 1080p source (kept out of git: .media-src/).
set -e
cd "$(dirname "$0")"
D=1.5; T=12.458333; M=$(python3 -c "print(${T}-${D})")
ffmpeg -v error -y -i 1357.mp4 -an -filter_complex "[0:v]split=3[a][b][c];[a]trim=start=${D}:end=${M},setpts=PTS-STARTPTS[mid];[b]trim=start=${M}:end=${T},setpts=PTS-STARTPTS[tail];[c]trim=start=0:end=${D},setpts=PTS-STARTPTS[head];[tail][head]xfade=transition=fade:duration=${D}:offset=0[x];[mid][x]concat=n=2:v=1:a=0,fps=24[v]" -map "[v]" -c:v libx264 -crf 12 -preset fast -pix_fmt yuv420p loop-master.mp4
H=../public/media/hero
ffmpeg -v error -y -i loop-master.mp4 -an -c:v libvpx-vp9 -b:v 0 -crf 38 -row-mt 1 -cpu-used 2 -pix_fmt yuv420p $H/hero-1080.webm
ffmpeg -v error -y -i loop-master.mp4 -an -c:v libx264 -crf 29 -preset slow -profile:v high -pix_fmt yuv420p -movflags +faststart $H/hero-1080.mp4
ffmpeg -v error -y -i loop-master.mp4 -an -vf scale=1280:-2 -c:v libx264 -crf 30 -preset slow -profile:v main -pix_fmt yuv420p -movflags +faststart $H/hero-720.mp4
ffmpeg -v error -y -ss 4 -i loop-master.mp4 -frames:v 1 -vf scale=1920:-2 -c:v libsvtav1 -crf ${P1:-26} -pix_fmt yuv420p $H/hero-poster-1920.avif
ffmpeg -v error -y -ss 4 -i loop-master.mp4 -frames:v 1 -vf scale=960:-2 -c:v libsvtav1 -crf ${P2:-26} -pix_fmt yuv420p $H/hero-poster-960.avif
