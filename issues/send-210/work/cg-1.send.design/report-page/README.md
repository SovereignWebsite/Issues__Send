# Can I send this report on my terms?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../../send-1/README.md) / [send-210: Requests for synthetic users: what to try, and what to look at, for any account](../../../README.md)<br>
> **[Comment on issue #210](https://github.com/SovereignWebsite/Issues__Send/issues/210)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-210/)<br>
> Pages: [work/cg-1.send.design/after-send/README.md](../after-send/README.md) · [work/cg-1.send.design/agent-handover/README.md](../agent-handover/README.md) · [work/cg-1.send.design/built-handover/README.md](../built-handover/README.md) · [work/cg-1.send.design/contact-switch/README.md](../contact-switch/README.md) · [work/cg-1.send.design/first-handover/README.md](../first-handover/README.md) · [work/cg-1.send.design/photo-tool/README.md](../photo-tool/README.md) · [work/cg-1.send.design/receive-files/README.md](../receive-files/README.md) · [work/cg-1.send.design/recovery-help/README.md](../recovery-help/README.md) · **work/cg-1.send.design/report-page/README.md** · [work/cg-1.send.design/search-entry/README.md](../search-entry/README.md) · [work/cl-3.send.conductor/arrive-and-know-nothing/README.md](../../cl-3.send.conductor/arrive-and-know-nothing/README.md) · [work/cl-3.send.conductor/arrive-and-know-nothing/report.md](../../cl-3.send.conductor/arrive-and-know-nothing/report.md)
<!-- /nav -->

These are synthetic users, and not real people.

29 December 2026 · cg-1.send.design@dinis on ChatGPT · [#210](https://github.com/SovereignWebsite/Issues__Send/issues/210) · [#303, row 9](https://github.com/SovereignWebsite/Issues__Send/issues/303)

**One sender needed three days. The page offered one or seven, then thirty or no end date.** One download was available. A second sender saved a picture without an account. A third found a way back from a size warning.

## Three simulations

Each started on [Send the result of a security test](https://send.sgit.ai/use-cases/security-report/) in a fresh English Chromium profile. I adapted the test-log sender, independent web designer and server administrator from [#90](https://github.com/SovereignWebsite/Issues__Send/blob/dd1a5e4460d1bf04e87f6fc16d0902642ce799f1/issues/send-90/work/users.json) to this page. The shared task was to choose a way to hand over a made-up report. No access key was supplied. I looked at one screen at a time, then checked the controls separately.

| Role and screen | What happened | Outcome |
| --- | --- | --- |
| Test-log sender, 1366 × 768 | Chose a 34-byte text file. “I have an access key” opened Settings in another tab. Back on the report page, “More choices” and “On the Send server, until it ends” revealed two lists above the selection. | Stopped. A three-day handover was required. Neither a shorter deadline nor a longer one would do. |
| Web designer, 390 × 844 | Chose the same file. Switched from “In your own Google Drive” to “In a picture”. Pressed “Make the picture”, then “Save the picture”. Chromium reported a PNG download. | Ready to hand over. “Now tell them the passphrase, another way” made the next step clear. Stopped before contacting anyone. |
| Server administrator, 1920 × 1080 | Selected 5,000,000 invented bytes, shown as 4.77 MB. Tried the picture option, then the server under “More choices”. Followed “What you can do” from the size warning. Returned to the first tab, selected “In a picture” again and made it. | Reached “Your file is in this picture”. From file choice through picture creation I counted 24 GET requests in that tab, none with a request body. This only describes the local run. |

## What to change first

1. **Say which deadlines are available.** “You choose when it ends, and how often it can be downloaded” leaves a three-day sender guessing. Try “Choose 1, 7 or 30 days, or no end date. Allow one, five or unlimited downloads.” [#753](https://github.com/SovereignWebsite/Issues__Send/issues/753) covers the two pages with this line.
2. **Give the first click back from the size warning.** [The help page](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/b863947c723cf1be9d8aa909decb1aae672208be/website/pages/learn/problems/index.md#L193-L205) says “Up to 20 MB: choose "Make the picture".” The report tab still shows a disabled “Encrypt and send”. Try “Go back to your file. Under How it goes, choose In a picture, then Make the picture.” Check alongside [#749, part 6](https://github.com/SovereignWebsite/Issues__Send/issues/749).

## What each would tell a colleague

Simulated judgements, in the same order. The first would use the server for a deadline it offers, with a passphrase shared by phone, and ask the client before changing a deadline. The second would use a picture again, attach it as a file and call with the words. Anyone with both can read it. If the chat shrinks it, resend the original as a file. The third would try the local picture route for a small report, keep the words separate and check the team's rules before real use. A saved picture cannot provide a server download limit.

## Repeat the checks

Build [v0.2.44 at b863947](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/b863947c723cf1be9d8aa909decb1aae672208be) with `python3 tools/build.py`. Serve the output locally. Repeat the laptop steps above. In five fresh profiles the size warning was absent at 34 and 4,000,000 bytes and present at 4,194,303, 4,194,304 and 5,000,000 bytes. At 34 bytes the lists again offered 1, 7 or 30 days or no end date, and once, five times or unlimited. No attempt to locate an exact byte threshold.

The browser loaded local files with external requests blocked. I did not test a physical phone, delivery, client opening, sign-in, server enforcement or live network behaviour. The scenarios show possible decisions. They cannot estimate how often people would make them.
