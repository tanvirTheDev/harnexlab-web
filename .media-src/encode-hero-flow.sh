#!/bin/bash
# ALTERNATIVE hero loop from Mixkit #31771 "Scrambled dots and lines within a sphere of dots" (720p free file, personal use only; placeholder).
# Same recipe as encode-hero.sh: seamless crossfade loop, slowed 1.25x, slightly darkened. Output in public/media/hero-flow/.
set -e
cd "$(dirname "$0")"
D=1.5; T=14.9; M=$(python3 -c "print(${T}-${D})")
H=../public/media/hero-flow; mkdir -p $H
ffmpeg -v error -y -i flow-31771.mp4 -an -filter_complex "[0:v]split=3[a][b][c];[a]trim=start=${D}:end=${M},setpts=PTS-STARTPTS[mid];[b]trim=start=${M}:end=${T},setpts=PTS-STARTPTS[tail];[c]trim=start=0:end=${D},setpts=PTS-STARTPTS[head];[tail][head]xfade=transition=fade:duration=${D}:offset=0[x];[mid][x]concat=n=2:v=1:a=0,setpts=1.25*PTS,minterpolate=fps=24:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1,eq=brightness=-0.06:contrast=0.95[v]" -map "[v]" -c:v libx264 -crf 12 -preset fast -pix_fmt yuv420p loop-flow-master.mp4
ffmpeg -v error -y -i loop-flow-master.mp4 -an -c:v libvpx-vp9 -b:v 0 -crf 46 -row-mt 1 -cpu-used 2 -pix_fmt yuv420p $H/hero-1080.webm
ffmpeg -v error -y -i loop-flow-master.mp4 -an -c:v libx264 -crf 35 -preset slow -profile:v high -pix_fmt yuv420p -movflags +faststart $H/hero-1080.mp4
ffmpeg -v error -y -i loop-flow-master.mp4 -an -vf scale=1280:-2 -c:v libx264 -crf 36 -preset slow -profile:v main -pix_fmt yuv420p -movflags +faststart $H/hero-720.mp4
ffmpeg -v error -y -ss 5 -i loop-flow-master.mp4 -frames:v 1 -vf scale=1920:-2:flags=lanczos -c:v libsvtav1 -crf 24 -pix_fmt yuv420p $H/hero-poster-1920.avif
ffmpeg -v error -y -ss 5 -i loop-flow-master.mp4 -frames:v 1 -vf scale=960:-2:flags=lanczos -c:v libsvtav1 -crf 24 -pix_fmt yuv420p $H/hero-poster-960.avif
