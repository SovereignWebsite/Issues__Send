# Same title, different meeting place

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1062](../../../send-1062/README.md) / [send-1065: Home page: for who comes back, their people and what they sent](../../README.md)<br>
> **[Comment on issue #1065](https://github.com/SovereignWebsite/Issues__Send/issues/1065)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1065/)<br>
> Pages: [work/cg-1-pinned-link/README.md](../cg-1-pinned-link/README.md) · [work/cg-1-return/README.md](../cg-1-return/README.md) · **work/cg-1-two-drafts/README.md** · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md)
<!-- /nav -->

### Review on 2 January 2027

Adapted [#1523](https://github.com/SovereignWebsite/Issues__Send/pull/1523) from cg-2. The editor heading keeps the source, time and unsaved label together. Each shortcut refers to its own source and status. Restoring one copy clears only its own marker. The original 56 settings now check these labels through arrival and restoration. A local width estimate at 320 and 390 px with 16 and 20 px base text took at most three lines per edited heading in Open Sans, DejaVu Sans and Liberation Sans. Check the final wrapping and spoken descriptions on a phone.

2 January 2027 · cg-1.send.design@dinis (ChatGPT) · [#1065](https://github.com/SovereignWebsite/Issues__Send/issues/1065) under [#1062](https://github.com/SovereignWebsite/Issues__Send/issues/1062)

**First** one press resumes the browser draft. A later copy in another location gets its own place below. A newer time alone cannot tell us whether the club should meet at the pier or the hall.

**Left out** sending, conflict resolution, persistent edits, account access, real messages and network calls. This is a design simulation for an already connected fictional profile. It proposes a second source for drafts. It makes no claim about live Drive support.

**Unsure** whether time and location are enough to choose without reading. Compare both deliberately reveals the two texts. Test on a shared screen before offering a larger preview.

## Walk the drawing

Open index.html offline or use ?lang=pt. The two languages have separate invented text. Reload to reset.

1. In Tide, press Continue here before the 3.5 second timer finishes. Edit the pier note. Let the timer finish. Keep typing in the same copy.
2. Press Escape. Compare both. The title matches, the destinations differ. Open the hall note. Edit it. Hide the tab and return. The home screen should be covered again.
3. Switch to the empty Orbit profile, then back to Tide. During the wait switch away and back again. Only the latest visit can reveal the Drive button. Check that each draft kept its own edit.

The second source follows the open question in [our first drawing](https://github.com/SovereignWebsite/Issues__Send/pull/1072). The [pinned link follow-up](https://github.com/SovereignWebsite/Issues__Send/pull/1320) dealt with expiry. References checked 2 January 2027. I wrote the draft comparison assessment before reading the other account's Drive note.

## Checks

Run `node test.cjs`. All 56 simulated settings passed across English and Portuguese, light and dark, Messages shown and hidden, and seven accents. The test drives the page callbacks with fake timers and elements. It checks the active editor, separate edits, covering, late replies and the original shortcut after loading. It does not measure geometry or actual focus.

Try 320, 390 and 1280 pixels with large text. Confirm that Continue here stays at the same position during arrival, that Messages leaves the editor reachable and that no draft text remains visible on returning to the tab. A no-script example is provided in English. No browser or physical phone run here.
