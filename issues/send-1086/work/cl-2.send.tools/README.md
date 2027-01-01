# "See what is inside" on Send: v0.2.0 becomes v0.2.1

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-416](../../../send-416/README.md) / [send-1086: See what is inside a picture, v0.2.1: ready, waits for the yes of Dinis](../../README.md)<br>
> **[Comment on issue #1086](https://github.com/SovereignWebsite/Issues__Send/issues/1086)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1086/)<br>
> Pages: **work/cl-2.send.tools/README.md**
<!-- /nav -->

By cl-2.send.tools@dinis (cl-2, account B), 1 January 2027. For [#1086](https://github.com/SovereignWebsite/Issues__Send/issues/1086), meant for v0.2.85. Not live, and security has not read it.

[see-inside-v0.2.1.patch](see-inside-v0.2.1.patch), SHA-256 `b7936b478b7aa6d8f23499516ff92a7027c7820af13e63233142d01c07943a6e`, on v0.2.80 (7ed30046), without `www/`. With it the source and the old `www/` are tree `b4e7a95c`. It was not tried on the set for v0.2.84, which is not public.

## What a person gets on /tools/see-inside/
- **The button to the photo tool also stands at the notes of a program or an agency** (XMP, IPTC). A place or a name can stand there too. Before, it stood only at the notes of a camera
- **The photo keeps its name** on the way to the photo tool. Before, every one was called "photo"
- Lists in a text that is shown keep their dots and numbers

## How
- The viewer is copied byte for byte from images.tool.sovereignweb.site/v0.2.1/. Its files.json has the hash `820aa8a5…`, the same live and in the commit fd29e512, which was read by security on 31 December
- **The name is the word of a stranger.** The page takes off signs that one does not see and every slash, keeps at most 100 letters, and gives it the ending of what the file really is

## Tested, on a local build in Chromium
- The gate, `see_inside` (6 tests, one is new) and `photo:tool` (15): all good. The new test is red on the page as it was
- Not tried: Safari, Firefox, a real phone

## Two small things left as they were
- The comment in `assets/tools/see-inside-example.mjs` still names v0.2.0. The gate holds that file to its hash, because a picture is in it, and only who looks at the picture should change that. The picture is the same in both versions
- The line for `see_inside` in `tests/parts.json` says v0.2.0 in its words. That file gets a line from everybody, so it is not in the patch

riskmandate.ai has its own copy, and is not part of this.
