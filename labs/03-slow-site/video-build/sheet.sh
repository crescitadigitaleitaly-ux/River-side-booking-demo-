#!/bin/bash
# sheet.sh out.jpg w h img... (grid 2 or 3 cols)
out=$1; w=$2; h=$3; shift 3; n=$#; cols=${COLS:-2}; in=""; fc=""; i=0
for f in "$@"; do in="$in -i $f"; fc="$fc[$i]scale=$w:$h[s$i];"; i=$((i+1)); done
L=""; for j in $(seq 0 $((n-1))); do L="$L[s$j]"; done
ffmpeg -loglevel error -y $in -filter_complex "${fc}${L}xstack=inputs=$n:layout=$(python3 -c "
n=$n;c=$cols;w=$w;h=$h
print('|'.join(f'{(k%c)*w}_{(k//c)*h}' for k in range(n)))")" $out
