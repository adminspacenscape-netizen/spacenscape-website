#!/usr/bin/env bash
# Encodes the portrait "reels" shown on the site.
# Usage: scripts/encode-reels.sh <folder with the original mp4s>
# Output: public/reels/<name>.webm (AV1), <name>.mp4 (H.264 fallback), <name>.webp (poster)
# Each clip is cropped to 4:5 (which also removes the Picsart watermark), scaled to 576x720
# (the cards are at most ~400 CSS px wide), trimmed to at most 15 s (they loop as previews),
# silenced (autoplaying muted loops don't need audio) and given +faststart so it streams
# progressively from the CDN. Budget: under ~600 kB per AV1 clip.
set -euo pipefail
SRC="${1:?pass the folder that holds the original mp4 files}"
cd "$(dirname "$0")/.."
OUT=public/reels
mkdir -p "$OUT"
grep -v '^#' scripts/reels.conf | while IFS='|' read -r name file crop secs title; do
  [ -z "$name" ] && continue
  in="$SRC/$file"
  secs=$(( secs < 15 ? secs : 15 ))
  vf="crop=$crop,scale=576:720:flags=lanczos,fps=30,format=yuv420p"
  echo "→ $name ($title)"
  ffmpeg -nostdin -v error -y -t "$secs" -i "$in" -vf "$vf" -an \
    -c:v libsvtav1 -crf 44 -preset 4 -g 150 "$OUT/$name.webm"
  ffmpeg -nostdin -v error -y -t "$secs" -i "$in" -vf "$vf" -an \
    -c:v libx264 -crf 30 -preset slow -profile:v high -g 60 -movflags +faststart "$OUT/$name.mp4"
  ffmpeg -nostdin -v error -y -ss 1 -i "$in" -frames:v 1 -vf "crop=$crop,scale=576:720:flags=lanczos" \
    -c:v libwebp -quality 72 "$OUT/$name.webp"
done
ls -la "$OUT"
