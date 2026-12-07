#!/bin/bash
# Home H4 project stack loops from Pexels (Pexels License: free commercial use). Sources in .media-src/pv/ (git-ignored).
# 7 s seamless loop (last 0.8 s crossfaded into the first), 1280x720, 24 fps, no audio, faststart; AVIF poster.
set -e
cd "$(dirname "$0")"
O=../public/media/work; mkdir -p $O
n=0
for spec in 8979503:1 7947507:0.1 7681176:6 36367681:2 40607899:4 34279721:0.5; do
  n=$((n+1)); id=${spec%%:*}; ss=${spec##*:}; D=7; X=0.8
  ffmpeg -v error -y -ss $ss -t $(python3 -c "print($D+$X)") -i pv/$id.mp4 -an -filter_complex \
    "[0:v]scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,fps=24,setsar=1,eq=saturation=0.92:brightness=-0.02,split=3[a][b][c];[a]trim=start=$X:end=$D,setpts=PTS-STARTPTS[mid];[b]trim=start=$D,setpts=PTS-STARTPTS[tail];[c]trim=start=0:end=$X,setpts=PTS-STARTPTS[head];[tail][head]xfade=transition=fade:duration=$X:offset=0[x];[mid][x]concat=n=2:v=1:a=0[v]" \
    -map "[v]" -c:v libx264 -crf $([ $n = 5 ] && echo 34 || echo 29) -preset slow -profile:v high -pix_fmt yuv420p -movflags +faststart $O/project-$n.mp4
  ffmpeg -v error -y -ss 1 -i $O/project-$n.mp4 -frames:v 1 -c:v libsvtav1 -preset 4 -crf 32 -pix_fmt yuv420p $O/project-$n-poster.avif 2>/dev/null
done
ls -la $O
