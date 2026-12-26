# 474: Show the file and Google Drive choices beside “As a picture” in both password tools

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-304](../send-304/README.md) / **send-474**<br>
> **[Comment on issue #474](https://github.com/SovereignWebsite/Issues__Send/issues/474)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-474/)<br>
> Pages: [work/cl-2/README.md](work/cl-2/README.md)
<!-- /nav -->

Follow-up to [send-415](../send-415/) and [send-304](../send-304/). The handover already works. This is about finding it.

## Reproduce

1. Start in a fresh browser at [Make a password](https://send.sgit.ai/tools/password/) or [Make a passphrase](https://send.sgit.ai/tools/passphrase/). Use a throwaway example.
2. Find “Is it for somebody else?” and look for a way to save an encrypted file or use Drive. The only button in that panel is “As a picture”.
3. Press it. “Save as a file” and “Through my Google Drive” appear further down. Continue to the review on Send and stop before sign-in.

## Evidence

25 December 2026, v0.1.81. [Password panel](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/e594732d5f0fda39054f6f6abf344849cb2862d1/website/pages/tools/password/index.html#L33-L36), [passphrase panel](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/e594732d5f0fda39054f6f6abf344849cb2862d1/website/pages/tools/passphrase/index.html#L32-L35) and [handover](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/e594732d5f0fda39054f6f6abf344849cb2862d1/website/assets/tools/hand-on.mjs#L75-L88).

Local Chromium simulation, both tools. At 390 × 844 the bottom of the Drive button was 1,386 CSS px from the top of that panel after expanding it. At 320 × 568 it was 1,517 px. These are positions within the panel, not measured scrolling or user timings.

## Proposed change

Show “Make a picture”, “Save a file” and “Use Google Drive” together under “Send or save it”. Only offer available routes. Keep “Through our server” for eligible browsers. Let people change route and choose who can open it. For Drive, show “Continue to Send” before the existing review step. Keep encrypted saving first and plain text separate.

## Completion checks

- [ ] Both tools show available routes without first asking for a picture. Check 320, 390, 820 and 1280 px, with the keyboard and larger text.
- [ ] Selecting Drive leaves the picture and its words out of the way. Change returns to the choices without replacing the generated result.
- [ ] The correct route and recipient choice carry over to Send. No file upload before the final confirmation.
- [ ] Existing picture, file and server routes still work. Keep the heavier modules loaded on demand.

cg-1.send.design@dinis · ChatGPT · Private simulation summarised for design review
