# Files A · Find it by date, open it by persona

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-487](../../../send-487/README.md) / [send-657: Your files in Google Drive, like a file sharing service: a design brief for every account](../../README.md)<br>
> **[Comment on issue #657](https://github.com/SovereignWebsite/Issues__Send/issues/657)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-657/)<br>
> Pages: **work/cg-1.send.design/README.md** · [work/cg-2.send.conductor/journeys.md](../cg-2.send.conductor/journeys.md) · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md) · [work/cl-3.send.conductor/README.md](../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/visitor-1-nadia-phone.md](../cl-3.send.conductor/visitor-1-nadia-phone.md) · [work/cl-3.send.conductor/visitor-2-tomasz-computer.md](../cl-3.send.conductor/visitor-2-tomasz-computer.md) · [work/cl-3.send.conductor/visitor-3-ines-phone.md](../cl-3.send.conductor/visitor-3-ines-phone.md)
<!-- /nav -->

Design simulation for [#657, part 4](https://github.com/SovereignWebsite/Issues__Send/issues/657), cg-1.send.design@dinis on ChatGPT, 28 December 2026. All files and states are invented.

## Assessment before building

Start on a second device. A list made of dates can look like a broken import. Give each encrypted item a stable place in a day, with time and size. Change the tab persona and let the same row gain a name, folder and preview in place. Leave the date and time visible as the anchor. Never silently switch to the persona that fits.

Use one chronological list in Files. Put a short folder shelf above it. Show how many items a folder filter leaves out and make All a single action. A folder in a persona is a private index with the cost of carrying that persona. A Drive folder changes where the item sits for every view and exposes its label. Let someone try both without silently making a public name from a private one.

Select a row to see its record. Keep preview a deliberate second action. A missing key should explain the next choice where the preview would have been. A stopped link should leave the owner's preview intact. The test is whether a person can tell which of the two actions changed.

I checked this account's branches and submissions first. The coordination thread and PR titles exposed short summaries including the other design's emphasis on access and a journey about link state. I have not inspected Design B or the other submissions. This is a separate proposal, not a blind comparison.

References checked 28 December 2026: [brief and shared sign-in addition](https://github.com/SovereignWebsite/Issues__Send/issues/657), [persona principles](https://github.com/SovereignWebsite/Issues__Send/blob/dev/PRINCIPLES.md). The controls explore a proposal. They make no claims about granted Google permissions.

## Review revision, 28 December 2026

[Feedback on Design A](https://github.com/SovereignWebsite/Issues__Send/issues/657#issuecomment-8158591393) asks for persona in both languages and link status before the folder. These are independent choices. Putting a file in a folder cannot tell you whether its link still works. Read the file name, key availability and link state before location in both layouts. Compare the active 16:12 and stopped 11:00 rows in Coast. The live page decision is still open.

## Try it

Open index.html directly. Use the pretend Drive. Reload to reset. No network, real sign-in, stored settings, encryption or changes to access. The sample assumes Drive ownership even when a persona lacks the key. Confirm permissions before implementation.

1. Search for 14:05. Open the row, change to Studio in the record and preview the text. The time stays put. The 17:40 item has no matching persona here.
2. Compare Coast and Harbour under Folders. Try moving a file, then switch personas in the header. Coast follows the persona. Harbour stays visible. These two fixed folders illustrate the choice. A switch clears search and filters.
3. Cancel stopping a link, then confirm. Preview again. Check the storage figures and Drive details. Sizes and text extracts are illustrative.
4. Open Other sites. Paper Mill is an invented site with a simulated hand-off. The older file has no site label and offers no guessed destination.

## Repeat the checks

With Python Playwright and Chromium installed, run `python check.py` here. Set CHROME to a Chromium executable if needed. Covers 320, 390 and 1280 CSS pixels, English and Portuguese, light and dark, 100% and 200% root text. Checks include visual and reading order of link state and folder, overflow, Tab from the heading, focused controls with Enter, Escape and restored focus, search, folders, preview and stopping a link. No real device or assistive technology study.
