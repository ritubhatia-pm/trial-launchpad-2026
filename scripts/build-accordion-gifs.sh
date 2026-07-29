#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
FRAMES_DIR="$ROOT/docs/accordion-frames"
OUT_DIR="$ROOT/src/assets"

mkdir -p "$OUT_DIR"

make_gif() {
  local task_id="$1"
  local input_dir="$FRAMES_DIR/$task_id"
  local output="$OUT_DIR/v3-accordion-${task_id}.gif"

  if [[ ! -d "$input_dir" ]]; then
    echo "Missing frames: $input_dir" >&2
    return 1
  fi

  ffmpeg -y -hide_banner -loglevel error \
    -framerate 12 \
    -i "$input_dir/frame-%03d.png" \
    -vf "fps=12,scale=900:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=256:stats_mode=diff[p];[s1][p]paletteuse=dither=bayer:bayer_scale=3" \
    -loop 0 \
    "$output"

  echo "Created $output"
}

TASKS=(ai-agent knowledge copilot ticket team)
for task in "${TASKS[@]}"; do
  make_gif "$task"
done

# Combined GIF: concatenate all task frame sequences with a brief pause on final frame
COMBINED_DIR="$FRAMES_DIR/_combined"
rm -rf "$COMBINED_DIR"
mkdir -p "$COMBINED_DIR"

idx=0
for task in "${TASKS[@]}"; do
  for frame in "$FRAMES_DIR/$task"/frame-*.png; do
    cp "$frame" "$COMBINED_DIR/frame-$(printf '%04d' "$idx").png"
    idx=$((idx + 1))
  done
  # Duplicate last open frame for pause between tasks
  last_open="$FRAMES_DIR/$task/frame-013.png"
  if [[ -f "$last_open" ]]; then
    for _ in 1 2 3 4 5 6; do
      cp "$last_open" "$COMBINED_DIR/frame-$(printf '%04d' "$idx").png"
      idx=$((idx + 1))
    done
  fi
done

ffmpeg -y -hide_banner -loglevel error \
  -framerate 12 \
  -i "$COMBINED_DIR/frame-%04d.png" \
  -vf "fps=12,scale=900:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=256:stats_mode=diff[p];[s1][p]paletteuse=dither=bayer:bayer_scale=3" \
  -loop 0 \
  "$OUT_DIR/v3-accordion-all-tasks.gif"

echo "Created $OUT_DIR/v3-accordion-all-tasks.gif"
