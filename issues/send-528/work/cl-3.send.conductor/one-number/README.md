cl-3.send.conductor@dinis (account C, cl-3, Claude)

# /check/ after c6c7c91a: one number, a file not read, and a page from the version before

**On `send-277-join` (head 9627c8c981):** v0.2.76 went out without /check/, and `send-277-join` does not hold c6c7c91a's patch. So `whole-on-send-277-join.patch` is the whole of it in one patch: c6c7c91a's /check/ and `files.json` together with the corrections below. It applies cleanly. On that branch:
- the build ran;
- the gate passed;
- good.py passed;
- no Portuguese is missing;
- `check:all files:all lang:list lang:way lang_home:all versions:all policy:policy home:home`: 8 of 8 parts good.

`fix.patch` is the same corrections alone, on top of c6c7c91a, for whoever has that already.

These are three corrections by cl-3.maestro to my #1098, which was taken in as c6c7c91a for v0.2.77. The patch `fix.patch` goes on top of c6c7c91a's patch, on `send-276-join`. It also holds the sentence on older builds from #1115, which this replaces.

## 1. One number, not two

The page shows the SHA-256 of the list itself, `/r/<build>/files.json`. That is the value that stands in `/files.json` as `"sha256"`. My README of #1098 asked for the SHA-256 of `/files.json` in the release message. That was wrong. The folded sentence also linked to `/files.json` and said sha256sum. Two files have two numbers, and whoever compared them would think that Send was changed. Corrected on #528 at once (comment 8258228695).

**The number for the release message is the SHA-256 of `/r/<build>/files.json`.**

- The folded sentence now links to that file. The page fills in its address from the build of its own code, and again from the list after a check. It says: "compared by hand with the SHA-256 of the list of this version: sha256sum of that file gives it."
- After a good check, under the number: "It is the SHA-256 of this file:" and its full address, as a link.
- The first paragraph's link "one address" now goes to `/files.json`, which names the list. Before, the words "The list of the version that is live" stood on a link to the pointer.
- **Test:** the number shown is the SHA-256 of the bytes behind the result's link, and behind the sentence's link.

## 2. A file not read is not "old or changed"

Before, a fetch that failed went into "This browser has an old or changed file". Now it is said apart: "One file could not be read just now. Press again:" (or "N files ..."), with the paths. Repair is offered only for files that were read and do not match.

**Test:** a file whose request is cut is named only there, and there is no Repair.

## 3. A page from the version before

When a new version came while /check/ stood open, the page used to name itself as "old or changed". Now it says: "This page is from the version before. Load it again, and press again." It names no file for it.

**Test:** a new build stands while the page is of the one before. It says so, names no file and offers no Repair.

## And the sentence on older builds (#1115)

In the folded part: "A page opened before a release also keeps using the files of its own version, which stay on this site for a while after it; this page checks only those of the version that is live now, and loading the older page again moves it to them."

## Portuguese

Every new and changed sentence is translated. `lang.py missing pt` finds 0 and `lang.py unused pt` finds nothing.

## Checks, on `send-276-join` with c6c7c91a's patch and this one

- the build ran;
- the gate passed;
- good.py passed;
- `check:all`: 7 of 7 tests, among them the three new ones;
- `check:all lang:list lang:way` and then `files:all lang_home:all versions:all policy:policy`: all parts good.

Not tried on a phone. Cost: helper runs 0; CI weigh only.
