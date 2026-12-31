#!/bin/bash
# bash run.sh <a built tree of the site, 848220a7 or later>       SEND_API has to be set, as for every test of the site
set -e; here=$(cd "$(dirname "$0")" && pwd); cd "$1"
app=www/$(grep -o "r/[0-9a-f]*/" www/index.html | head -1)assets/app
card=www/$(grep -o "r/[0-9a-f]*/" www/index.html | head -1)assets/secret/key-card.mjs; kept=$(mktemp); cp "$card" "$kept"
trap 'cp "$kept" "$card"; rm -f "$kept" "$app/outbox.mjs" tests/outbox.test.mjs' EXIT
sed -i 's/^const PURPOSES = { secret: 1, file: 2, text: 3 }$/const PURPOSES = { secret: 1, file: 2, text: 3, list: 4 }/' "$card"; grep -q 'list: 4' "$card"          # the one line that the site needs for it
cp "$here/outbox.mjs" "$app/"; cp "$here/outbox.test.mjs" tests/; node --test --test-reporter=spec tests/outbox.test.mjs
