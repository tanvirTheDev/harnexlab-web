#!/bin/bash
# Hero loop from Mixkit #23282 "Bluish data center hallway" (720p free file, 14.32 s, 25 fps).
# PLACEHOLDER: free file is personal-use only. For launch buy the Envato 4K version (or swap in a Pexels/Coverr clip) and re-run.
# Seamless loop (last 1.5 s crossfaded into first 1.5 s), slowed 1.3x for calm, darkened + desaturated for calm, graded to the logo palette (black + orange duotone), no audio.
set -e
cd "$(dirname "$0")"
D=1.5; T=14.28; M=$(python3 -c "print(${T}-${D})")
ffmpeg -v error -y -i hall-720.mp4 -an -filter_complex "[0:v]split=3[a][b][c];[a]trim=start=${D}:end=${M},setpts=PTS-STARTPTS[mid];[b]trim=start=${M}:end=${T},setpts=PTS-STARTPTS[tail];[c]trim=start=0:end=${D},setpts=PTS-STARTPTS[head];[tail][head]xfade=transition=fade:duration=${D}:offset=0[x];[mid][x]concat=n=2:v=1:a=0,setpts=1.3*PTS,minterpolate=fps=24:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1,format=gbrp,colorchannelmixer=rr=.30:rg=.59:rb=.11:gr=.30:gg=.59:gb=.11:br=.30:bg=.59:bb=.11,format=yuv420p,colorbalance=rs=.03:rm=.20:rh=.26:gs=-.02:gm=-.10:gh=-.07:bs=-.03:bm=-.30:bh=-.34,eq=contrast=1.05:brightness=-0.12[v]" -map "[v]" -c:v libx264 -crf 12 -preset fast -pix_fmt yuv420p loop-master.mp4
H=../public/media/hero
ffmpeg -v error -y -i loop-master.mp4 -an -c:v libvpx-vp9 -b:v 0 -crf 36 -row-mt 1 -cpu-used 2 -pix_fmt yuv420p $H/hero-1080.webm
ffmpeg -v error -y -i loop-master.mp4 -an -c:v libx264 -crf 27 -preset slow -profile:v high -pix_fmt yuv420p -movflags +faststart $H/hero-1080.mp4
ffmpeg -v error -y -i loop-master.mp4 -an -vf scale=1280:-2 -c:v libx264 -crf 29 -preset slow -profile:v main -pix_fmt yuv420p -movflags +faststart $H/hero-720.mp4
ffmpeg -v error -y -ss 5 -i loop-master.mp4 -frames:v 1 -vf scale=1920:-2:flags=lanczos -c:v libsvtav1 -crf ${P1:-24} -pix_fmt yuv420p $H/hero-poster-1920.avif
ffmpeg -v error -y -ss 5 -i loop-master.mp4 -frames:v 1 -vf scale=960:-2:flags=lanczos -c:v libsvtav1 -crf ${P2:-24} -pix_fmt yuv420p $H/hero-poster-960.avif
