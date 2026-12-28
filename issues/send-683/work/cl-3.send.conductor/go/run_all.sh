#!/usr/bin/env bash
# Runs the reader on every pNN.png and pNN.jpg and prints what it says.
# The judging against answers.json is in the Go test: go test -run TestPictures -v
set -u
cd "$(dirname "$0")"
P="${PICTURES:-/home/user/Site__Agent__Dev/site/factory/dinis-cruz/cl-1/send.skill/work/read-our-pictures/pictures}"
go build -o goread . || exit 2
for ext in png jpg; do
  for f in "$P"/p??."$ext"; do
    echo "=== $(basename "$f")"
    start=$(date +%s.%N)
    ./goread "$f"
    end=$(date +%s.%N)
    printf '(%.2f s)\n' "$(echo "$end - $start" | bc)"
  done
done
