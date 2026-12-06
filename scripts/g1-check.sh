#!/bin/bash
# G1 gate: no frame in the hero text zone (left 65 %, y 25–90 %) may average brighter than ≈ #B3B3B3 (Y ≈ 179).
# Usage: scripts/g1-check.sh [video]   (default: the source loop master)
V="${1:-.media-src/loop-master.mp4}"
ffmpeg -v error -i "$V" -vf "crop=iw*0.65:ih*0.65:0:ih*0.25,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=/tmp/g1-yavg.txt" -f null -
python3 - <<'PY'
v=[float(l.split('=')[1]) for l in open('/tmp/g1-yavg.txt') if 'YAVG' in l]
m=max(v); print(f"frames={len(v)} max Y avg={m:.1f} (limit 179)  ->", "PASS" if m<=179 else "FAIL: add rgba(10,10,10,.55) scrim")
PY
