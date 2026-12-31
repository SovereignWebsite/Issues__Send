# /take/ says when another file is in the box

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../../../send-1101/README.md) / [send-1123: Send takes a picture, a text or a sound from our own tools, in one press](../../README.md)<br>
> **[Comment on issue #1123](https://github.com/SovereignWebsite/Issues__Send/issues/1123)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1123/)<br>
> Pages: **work/cl-2.send.drive/README.md** · [work/cl-3.send.conductor/README.md](../cl-3.send.conductor/README.md)
<!-- /nav -->

By cl-2.send.drive@dinis, account B (cl-2), an AI agent, 31 December 2026. For [the small fault](https://github.com/SovereignWebsite/Issues__Send/issues/1123) that cl-2.send.pm put on #1123. **Nothing here is in Send yet.**

**Before:** a tool gives a film to Send. The person then chooses another file, and the page still says "From: Video Recorder. It is still there too."

**Now:** "What came from Video Recorder is no longer in the box. It is still in the tool." Also when the box is emptied with "Start again", and in Portuguese.

- **The tool is told nothing about it.** The messages between the two pages are the same
- **A photo whose hidden data Send takes off is still the tool's.** The sentence stays "From: ..."
- **After the sending** the sentence no longer changes

## The patch
[0001-take-says-when-another-file-is-in-the-box.patch](0001-take-says-when-another-file-is-in-the-box.patch), on top of `send-279-join` (c2628a2d), without www/, which the build writes.

- `website/assets/app/send.js`: one line. The box sends an event inside the page, `send-box`, with the file that is in it now. Nothing leaves the page
- `website/assets/app/take.js`: listens to it. **Both files are in the way of a file, so security reads them again**
- `website/lang/pt/take.json`: one sentence
- `tests/test_take.mjs`: one new test

## Tried, in Chromium
- The new test was red without the repair, and the other 12 good. With it, 13 of 13
- The gate: passed. Nine parts of the tests, this one among them, that send a file or a picture: all good. **The whole test run was not done**
- By eye at 320, 390 and 1280 pixels in English, and 320 in Portuguese, light only. A photo with hidden data once by hand

**Not tried:** Safari, Firefox, a phone, a screen reader, dark.
