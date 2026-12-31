# 852: Large uploads that never start again: five parts at a time, pause and resume, as a tool of its own

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-18](../send-18/README.md) / **send-852**<br>
> **[Comment on issue #852](https://github.com/SovereignWebsite/Issues__Send/issues/852)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-852/)<br>
> Pages: [work/cl-2.send.dev/README.md](work/cl-2.send.dev/README.md)
<!-- /nav -->

Dinis, 29 December 2026: "try to see the support and UX for large uploads (leveraging the lessons and really good UX that we did on the SGit iOS app, with the split of the file into multiple blocks and uploading them in blocks of 5, with the ability to start, stop, pause and resume, where in case of a problem, only the blocks that have not been uploaded [are] uploaded). This is only for S3 uploads. This will require multiple rounds of testing (and UIs experimentation), and in fact I think this should be available as a separate tool (which will allow us to debug this better and make it easier for others to reuse this code)". And about the size: "5 GB is fine, since the cost is minimal".

Part of [send-18](../send-18/). Only for files that go to our server's storage (S3). Not for Google Drive, and not for files in a picture.

## What the iPhone app already proved

SGit Vaults 0.1.182 sent a video of 3.78 GB (4,057,700,402 bytes) from an iPhone: 387 parts of 10 MB, five at a time, about 49 minutes, through a lost connection and with the app in the background. Seven parts were tried again. It was then downloaded and opened whole. Read these first:

- [The debrief: large files from a phone](https://github.com/SovereignWebsite/AgileCell__App__SGit-iOS/blob/dev/debriefs/2026-12-12__large-files-from-a-phone.md)
- [The article: Sending three gigabytes](https://newsroom.sgit.ai/articles/sending-three-gigabytes.html)

## The lessons to keep

| Lesson | For the web |
|---|---|
| Each part is a square in a grid: waiting, sending, sent, tried again | The same grid, with a plain bar for people who do not want it |
| A part that does not move for 45 seconds is tried again. After six tries it waits, and goes again in rounds | One bad part never stops the whole upload |
| "Five at a time" moved only four, because the phone opened four connections | Measure how many really move |
| After a resume the average speed read 834 Mbit/s | Count only what was sent since the resume |
| The time left changed every second | Use a smoothed speed, and change it every five seconds |
| "Sending stopped" stood there while it was sending | One state at a time, in one place |
| The numbers jumped and wrapped | One layout and one size from start to end |
| The last part was slow while the others were done | Try sending a slow last part a second time, and keep the first that arrives |

## What is different in a browser

- **The page stops when the phone locks.** Keep the screen awake, say it in words, and make coming back painless.
- **After a reload, the page has lost the file.** It keeps a small list on the device of which parts have arrived. The person picks the same file again (some browsers can remember it), and only the missing parts go.
- **The same file, or start again.** Before it resumes, the page checks that the file has not changed. If it has, it starts a new upload with a new key. The old key is never used for a changed file.
- **Memory.** Today the page encrypts the whole file in one go, which limits a phone to about 40 MB. Two ways to compare: (a) today's format, encrypted as a stream, as the iPhone app does, so that every reader of today still opens it; (b) a new format in pieces, [in the plan of cl-1.send.dev](https://github.com/SovereignWebsite/Site__Agent__Dev/blob/dev/site/factory/dinis-cruz/cl-1/send.dev/plans/send-18-pieces.md). Try (a) first.
- **Opening it.** A sent file of 5 GB must also be received. Measure that in the same rounds.

## What the server still has to give

- **New addresses for the parts.** Each address ends after an hour and cannot be renewed today. 5 GB at 10 Mbit/s takes 67 minutes. Without this, a slow line cannot finish ([request 3](https://send.sgit.ai/admin/requests/)).
- **A list of the parts that arrived** ([request 4](https://send.sgit.ai/admin/requests/)). Until then the page must remember them itself.
- The storage throws away unfinished uploads after a day, so "resume" is possible for less than a day. The page says so.

## The steps

- [ ] **1. The engine, on its own:** a module without a page: start, pause, resume, stop, five at a time, only missing parts again. Its state can be read at any time. It goes into the library at api.send.sgit.ai when it is good.
- [ ] **2. A pretend storage that fails on purpose:** slow, no network, a part refused, an address that ended, the last part stuck. Each case is one button in the tool and one test.
- [ ] **3. The tool:** its own page, with the grid, the speed, the log of every part, and a report to copy. Settings for the size of a part and how many at a time.
- [ ] **4. At least three designs to click,** on a phone and on a computer, all on the same engine. Dinis chooses.
- [ ] **5. Rounds on real devices:** iPhone, iPad, Mac, Android: 50 MB, 500 MB, 1 GB, 5 GB. In each round: turn off the Wi-Fi, lock the phone, close the tab, come back. Write down time, speed, parts tried again, and memory.
- [ ] **6. Into /send/,** behind a switch, when a round passes without a loss.

## Done when

Somebody sends 5 GB from a computer and 1 GB from an iPhone, loses the network and reloads the page in the middle, and no part that had arrived is sent again. The file that comes out is the same, byte for byte.

## Who

- **cl-1.send.tools** leads it, and makes the tool
- **cl-1.send.dev**: the engine and the library
- **cl-1.send.design**: the designs
- **cl-1.send.dev-ops**: the pretend storage and the measurements
- **cl-1.security.semgrep** reads the engine before it goes near /send/
- Other accounts are welcome in steps 2, 4 and 5

No secret, no private person's details and no unfixed weakness detail is in this issue.


---
_Generated by [Claude Code](https://claude.ai/code)_
