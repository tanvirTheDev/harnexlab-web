#!/bin/bash
# Project-card loops (home H4) + insight covers (H12) from Mixkit 720p sources (people-free). See public/media/CREDITS.md.
set -e
cd "$(dirname "$0")"
O=../public/media/home; mkdir -p $O
fetch(){ [ -f "$1.mp4" ] || curl -s -A "Mozilla/5.0" -o "$1.mp4" "https://assets.mixkit.co/videos/$1/$1-720.mp4"; }
n=0
for id in 35644 35338 34317 34076 18151 35327; do
  n=$((n+1)); fetch $id
  # 6 s, 960 px wide, 24 fps, no audio, faststart; ≤ 800 KB budget
  ffmpeg -v error -y -ss 0.5 -t 6 -i $id.mp4 -an -vf "scale=960:-2,fps=24" -c:v libx264 -crf 33 -preset slow -profile:v main -pix_fmt yuv420p -movflags +faststart $O/project-$n.mp4
  ffmpeg -v error -y -ss 2 -i $id.mp4 -frames:v 1 -vf scale=960:-2 -c:v libsvtav1 -preset 4 -crf 30 -pix_fmt yuv420p $O/project-$n-poster.avif 2>/dev/null
done
n=0
for id in 31562 31497 47282; do
  n=$((n+1)); fetch $id
  ffmpeg -v error -y -ss 2 -i $id.mp4 -frames:v 1 -vf scale=800:-2 -c:v libsvtav1 -preset 4 -crf 30 -pix_fmt yuv420p $O/post-$n.avif 2>/dev/null
done
