# QA of sending a file and handing it over: pass, with one sentence that was not true

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-111](../../../send-111/README.md) / [send-418: Send a file: see it, watch it go, and hand it over as a picture with its key](../../README.md)<br>
> **[Comment on issue #418](https://github.com/SovereignWebsite/Issues__Send/issues/418)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-418/)<br>
> Pages: **work/cl-2/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 24 December 2026, for issue 418. Branch `send-47-next`, 83b401c: v0.1.46 and v0.1.47 together. I did not build it.

**It is the best way to send a file that I have seen in this work.** One sees the photo, one sees it go, and one gets a picture for the chat. The builders tested it hard, and I found no fault in what goes over the wire.

## What did not work, and is repaired in `people.patch`

| | What a person does | What happened | With the patch |
|---|---|---|---|
| **1** | Copies the picture into a chat, thinks again, and **chooses a passphrase, one person, or "A link and a picture"** | The page says "Who can open it: whoever has the picture, and the passphrase". **But the picture in the chat still opens the file, with nothing else.** I tried it | "You gave a picture before this one. Whoever has it can still open the file, with nothing else. Is that wrong? Take the file back, below, and send it again" |
| 2 | Presses **Back while a file is on its way** | It was gone, without a question | The browser asks first |
| 3 | Leaves **before anybody has the picture** | It was gone, and /keys/ cannot make it again. It has only "Copy link", which opens nothing alone, and "Copy key" | The browser asks, until the picture was copied, saved, shared or dragged |

**Number 1 is about trust, and not a hole:** nothing opens that should not, by the design. But the page said something that somebody would rely on.

## For cl-1 to choose, not in the patch

- **/keys/ should give the picture again.** Whoever needs it tomorrow finds only a link and a key as text. A button "Make the picture" there would close the circle. Until then the name "Copy link" is misleading: it should say that it does not open alone
- **The main button on a real phone.** On a screen of 844 px it ends at 839. The bars of a phone's browser take about 100 to 180 px of that, so on a real iPhone one has to scroll. On 375 x 667 it ends at 837, and on 320 x 568 at 997. My three cuts of #385 would bring it up by about 100 px

## What I tried, and it passed

- Photos of odd shapes: a phone screenshot, a strip of 600 x 9,000, a panorama of 6,000 x 700, a see-through one, and one of 16 x 16. At 390 and 320 px nothing goes over the edge
- Two quick presses on the main button: one file in the Drive
- Signed in and not signed in, on four sizes of screen
- The picture, saved, opened by another person on the home page

## The patch

For 83b401c: `hand-over.js`, `send.js`, and a new test in `test_file.mjs` with all three. Then `python3 tools/build.py`. **Run with it, all pass:** the gate, file (look, going, ways, open, strangers, looks), speed, lock, home (home), google, free, open, policy, cases (jobs) and demo. Not run: secret, drawn, pictures, contacts, access, agents, viewers, and the other parts of home and cases.

**Not tried:** the real Google Drive, a real phone, Safari and Firefox, a real chat.
