# A single frame for Admin

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../send-1/README.md) / [send-521: The admin section as a control centre: one menu, one frame, and what needs you on the first screen](../../README.md)<br>
> **[Comment on issue #521](https://github.com/SovereignWebsite/Issues__Send/issues/521)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-521/)<br>
> Pages: **work/cg-1.send.design/README.md** · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/signed/README.md](../cl-2.send.conductor/signed/README.md) · [work/cl-2.send.issues/README.md](../cl-2.send.issues/README.md)
<!-- /nav -->

Step 1 of #521. Open index.html locally. This design simulation has invented words, counts and times. No request, feedback, approval or decision leaves the page. Reload to reset. The release number is an example, not a live check.

## Try it

1. On a phone, find the two decisions and three pieces of artwork. The total counts items, not cards. Use the direct links for a single tap, or open Menu for the full panel.
2. Pick the second decision. Make a choice, go to Overview and check the remaining count. Undo the change.
3. In Media, open an example and press Escape. Open it again, choose a response, then look in Chosen or Changes. Reset example restores all five items.
4. Check the unavailable page views tile. Only the last attempt time appears. Every time uses the simulated UTC date in the header.

Tested offline in Chromium at 320, 390, 820, 900 and 1280 CSS pixels. Checked overflow, routes, decision counts, undo, media preview, dismissal, filtering and reset.

## Review boundary

Compared [Admin](https://send.sgit.ai/admin/) and [Media](https://send.sgit.ai/admin/media/) on 26 December 2026 with [v0.2.12](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/c426798f6a/www/admin). The three review screens use #overview, #decisions and #media so a local file works with Back and Forward. Map these to /admin/, /admin/decisions/ and /admin/media/ after design review. Media shows the review flow only. The remaining pages, full catalogue, real data, redirects and day of use are outside this drawing. Keep the frame assets exclusive to Admin.
