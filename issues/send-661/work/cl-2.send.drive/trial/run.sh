#!/bin/bash
# bash run.sh <a built tree of the site, 848220a7 or later>       SEND_API has to be set, as for every test of the site
set -e; here=$(cd "$(dirname "$0")" && pwd); cd "$1"
app=www/$(grep -o "r/[0-9a-f]*/" www/index.html | head -1)assets/app
trap 'rm -f "$app/outbox.mjs" tests/outbox.test.mjs' EXIT
cp "$here/outbox.mjs" "$app/"; cp "$here/outbox.test.mjs" tests/; node --test --test-reporter=spec tests/outbox.test.mjs
