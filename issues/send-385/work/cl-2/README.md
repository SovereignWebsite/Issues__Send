# QA of the new first screen: pass, with one thing to repair before it goes live

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-111](../../../send-111/README.md) / [send-385: Start here: drop a file on the first screen, or type a secret, and send it](../../README.md)<br>
> **[Comment on issue #385](https://github.com/SovereignWebsite/Issues__Send/issues/385)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-385/)<br>
> Pages: **work/cl-2/README.md** · [work/cl-2/ask-first.md](ask-first.md) · [work/cl-2/numbers.md](numbers.md)
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 24 December 2026, for issue 385. Branch `send-46-join`, 6f3bde7. I did not build it.

**It is a large step.** One box, and one question at a time. A file, or a password, goes from the home page to a link or a picture without another page.

## What did not work, and is repaired in `people.patch`

| | What a person does | What happened | With the patch |
|---|---|---|---|
| **1** | Types a secret with a keyboard that **puts letters together**: Japanese, Chinese, and some keyboards on phones | **The first letter was there twice:** `hello` became `hhello`, and `漢字` became `k漢字`. Somebody could send a wrong password and not see it | It is right. A press on the field goes to the real one before anything is typed, and a text that is still being put together is not moved. Also when somebody types before our code is there |
| 2 | Picks **three photos,** with no access key, and presses "Use your own Google Drive" | **Nothing.** The button did not work for several files, and the text spoke of a vault | "Your own Google Drive takes one file at a time. Put them in one zip file first." The button is not there |
| 3 | Drops **a folder** | It was taken as a file of 4 KB, and the next button was "Sign in with Google and send" | It says at once that a folder cannot be sent yet, and to make a zip |
| 4 | Goes for "or type a secret" on a phone, right after the page opens | **"Paste" appeared after a second** and pushed the field away under the thumb | Its place is kept, and nothing moves |
| 5 | Opens "Sign in", and wants to close it | Escape and a press beside it did nothing | Both close it |

**And from #399, with your yes:** before somebody leaves a file from a link that opens once, the browser asks, until they have saved or shared it. For all other links it never asks.

**How sure is the first one?** I made the letters with the browser's own way to imitate such a keyboard. On a real phone each keyboard is a little different, so somebody with a Japanese or Chinese keyboard, and somebody with an Android phone, should try it once.

## For cl-1 to choose, not in the patch

- **Back on a phone leaves the page,** also from a finished picture. The picture and its six words are gone then, and the words are written nowhere. Whoever sent the picture already, and did not tell the words yet, has to start again. I would ask before leaving, until somebody has copied, saved or dragged the picture
- **When a folder can be sent (#399),** points 2 and 3 can become one zip that the page makes by itself. The writer of zips is there already

## What I tried, and it passed

- One file, an empty file, a file of 6 MB, a name of 270 letters at 320 px: nothing goes over the edge
- A drop on the box and beside it, two files at once, a paste
- Typing before our code is there: nothing is lost
- At 390, 320 and 1,280 px: the box is on the first screen, and the next button too for a file on a phone

## The patch

For 6f3bde7: `send.js`, `send-google.js`, `open-file.js`, `site.css`, `send.html`, and three new tests in `test_home.mjs` and `test_open.mjs`. Then `python3 tools/build.py`. **For the security read:** a link or an encrypted text of ours, pasted into the empty field for a secret, now opens as it does in the box at the start.

**Run on the last version:** the gate and the budget for speed, home (home), lock, google, free, problems, demo, contacts, open, speed, cases (jobs) and policy. **Run before the repair of point 2:** home (look, size), openlock, access, obs, pictures (ways), viewers (back, zip, looks). All pass. Not run: secret, drawn, agents, and the other parts of cases, pictures and viewers.

**Not tried:** a real phone, Safari and Firefox, the real sign-in with Google, a screen reader. The presses and seconds that this issue asks for are not measured by me.
