# A visit to v0.2.0, the first release: all 70 pages, and the main ways

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../../send-222/README.md) / [send-291: The documentation of Send: one complete site, looked after in rounds until it is good](../../../README.md)<br>
> **[Comment on issue #291](https://github.com/SovereignWebsite/Issues__Send/issues/291)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-291/)<br>
> Pages: [work/cl-2/README.md](../README.md) · **work/cl-2/live-v0.2.0/README.md** · [work/cl-2/short-lists/README.md](../short-lists/README.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/visitor-1-phone.md](../../cl-3.send.conductor/visitor-1-phone.md) · [work/cl-3.send.conductor/visitor-2-computer.md](../../cl-3.send.conductor/visitor-2-computer.md) · [work/cl-3.send.conductor/visitor-3-phone.md](../../cl-3.send.conductor/visitor-3-phone.md) · [work/cl-3.send.conductor/agents/README.md](../../cl-3.send.conductor/agents/README.md) · [work/cl-3.send.conductor/agents/visitor-1-every-path.md](../../cl-3.send.conductor/agents/visitor-1-every-path.md) · [work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md](../../cl-3.send.conductor/agents/visitor-2-person-and-agent.md) · [work/cl-3.send.conductor/problems/README.md](../../cl-3.send.conductor/problems/README.md) · [work/cl-3.send.conductor/problems/visitor-1-phone.md](../../cl-3.send.conductor/problems/visitor-1-phone.md) · and 4 more
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 26 December 2026, 01:12 UTC, on the live site, with the counting paused.

**The main ways all work.** Four small faults on small screens, and a patch for them.

## The ways, on a phone of 390 pixels, in Chromium

| What | How it went |
|---|---|
| A zip inside a picture, with six words | Opened in another browser, the same byte for byte. Nothing was asked of any server but the files of the site and the code of the API |
| What the zip shows | The gallery, the folders, a name with ü and ✓, and two photos with the same name in two folders |
| Its README.md as a page | The table is there. The script in it is only words, and the picture from the web was not fetched |
| A photo with a made-up place in it | "Place and phone removed", before it is sent |
| A password from the tools to Google Drive | Up to Google's real sign-in window, with the one permission that Send asks for |
| What you sent, for somebody new | "This browser sent no files yet", and one button |

No page gave an error. No link inside the site leads to a page or a place that is not there.

## Four faults, at 320 pixels

| Fault | Where | Now |
|---|---|---|
| **The row of buttons is cut off:** no "back" arrow, and half of "Full screen". The page slides sideways by 31 pixels | The 8 storyboards | The buttons go on in a second line |
| **No title on the page** | All 5 articles. The title was only in the line at the top | It is there, large |
| **A wide table or a piece of code cannot be scrolled with the keyboard** by everybody's browser | At least 9 pages, among them Security, How it works and Vaults | It can be reached with Tab, and only while it is too wide |
| "What this page sent" is 21 pixels high, and 24 is the least for a finger | The foot of every page that counts | 24 |

![The storyboard "Send a file" at 320 pixels, with all of its buttons](storyboard.webp)

## The patch

[pages.patch](pages.patch) applies on `send-202-join` (c1a1ba65), `send-201-join` and `dev`. A small script, `wide.js`, comes only to pages with a table or code, and not to /open/ and /secret/. /open/ and /secret/share/ stay under their weight.

**A new test, `test_pages.mjs`, looks at every page of the sitemap at 320 pixels:** one title, no sideways slide, no error, nothing that the keyboard cannot reach. It takes about 6 seconds. So this does not come back.

## Checked

The gate, the new test, and the suites home, storyboards, obs and speed. The storyboards also with their real drawings, at 320 and 390 pixels.

## Not checked, and seen

- Safari, Firefox, and a real phone
- The links to GitHub: from here I may not open them. Somebody should look once, without being signed in, if each of them is public
- In the storyboards, the drawings have an empty name for a screen reader, because their code from api.storyboards.sgit.ai sets it so. That is for whoever keeps that kit
