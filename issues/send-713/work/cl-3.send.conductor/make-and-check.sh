#!/usr/bin/env bash
# Makes the pictures with gomake, and runs both checkers on each.
# Run from anywhere: bash make-and-check.sh
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
S=/tmp/claude-0/s/520486712221/scratchpad
GOREAD="$S/goread-bin"
AGENT="$S/live/www/test-agents/agent.mjs"
export SEND_SITE="$S/live"
cd "$HERE"
go test ./... || exit 1
go build -o gomake . || exit 1
mkdir -p out && rm -f out/*
M=./gomake

LONG="A long made-up note, to fill more than one block of the strip. The garden gate is green, the shed is blue, and the path between them has forty-two flat stones. Nobody lives here: this is a test. "
LONG="$LONG$LONG$LONG"

$M open   -form strip   -text "The fox is in the garden. Made up."  -out out/open-strip.png
$M open   -form strip   -text "$LONG"                               -out out/open-strip-long.png
# 400 characters: 3 blocks of 224, and 2 coded bytes left over after B x L
ODD="$(printf 'Made-up words. %.0s' $(seq 1 30) | cut -c1-400)"
$M open   -form strip   -text "$ODD"                                -out out/open-strip-leftover.png
$M halves -form strip   -text "Two made-up halves, for a test."      -out out/half-data-strip.png -out2 out/half-key-strip.png -joined out/half-joined-strip.png
$M open   -form drawing -drawing saturn -text "A made-up line, drawn on Saturn." -out out/open-drawing.png
$M halves -form drawing -drawing liftoff -drawing2 blossom -text "Two drawn halves, made up." -out out/half-data-drawing.png -out2 out/half-key-drawing.png -joined out/half-joined-drawing.png
for f in out/*.png; do $M copy "$f" "${f%.png}-800.jpg"; done

cd out
check() { # check LABEL FILE [FILE2]
  echo "=== $*"
  echo "--- Go reader:"; "$GOREAD" "$@" 2>&1 | sed -n '1,6p'
  echo "--- agent.mjs:"; node "$AGENT" open "$@" 2>&1 | sed -n '1,4p'
}
for f in open-strip open-strip-long open-strip-leftover half-joined-strip open-drawing half-joined-drawing; do
  check "$f.png"; check "$f-800.jpg"
done
check half-data-strip.png half-key-strip.png
check half-data-strip-800.jpg half-key-strip-800.jpg
check half-data-drawing.png half-key-drawing.png
check half-data-drawing-800.jpg half-key-drawing-800.jpg
