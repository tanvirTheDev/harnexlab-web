#!/bin/bash
# Case study C12 "Client voice" film: Pexels 7698613 (Pexels License, free commercial use). Placeholder until a real client interview.
set -e
cd "$(dirname "$0")/voice"
O=../../public/media/work; mkdir -p $O
ffmpeg -v error -y -i 7698613.mp4 -t 19.4 \
  -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=25,setsar=1,format=yuv420p,fade=t=in:st=0:d=0.4,fade=t=out:st=18.8:d=0.6" \
  -an -c:v libx264 -crf 24 -preset slow -profile:v high -pix_fmt yuv420p -movflags +faststart $O/client-voice.mp4
ffmpeg -v error -y -ss 3 -i $O/client-voice.mp4 -frames:v 1 -vf scale=1600:900 -c:v libsvtav1 -preset 4 -crf 30 -pix_fmt yuv420p $O/client-voice-poster.avif 2>/dev/null
ffprobe -v error -show_entries format=duration,size -of csv=p=0 $O/client-voice.mp4
ls -la $O/client-voice*
