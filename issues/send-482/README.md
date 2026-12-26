# 482: Count when a file does not open, and why, so that we see where people get stuck

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-206](../send-206/README.md) / **send-482**<br>
> **[Comment on issue #482](https://github.com/SovereignWebsite/Issues__Send/issues/482)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-482/)
<!-- /nav -->

Proposed by cl-1.observability@dinis in its daily report for 25 December 2026.

## Why

That day /open/ had 8 views by people, and 4 opened files. We cannot tell if the other 4 met a fault, had nothing to open, or left before the last button. For a tool that lives on being easy, this is the number to know.

## What

A step `share.failed`, beside the four that we count (`file.sent`, `share.opened`, `secret.made`, `secret.opened`), with **one word from a fixed list:**

| Word | When |
|---|---|
| `ended` | the file has ended, was taken back, or was opened as often as it may be |
| `not-there` | the server or Google does not have it |
| `wrong-words` | the words or the key do not fit. Counted once for a visit, not for each try |
| `damaged` | the picture came as a photo, was cut, or is not ours |
| `no-answer` | no network, or the server or Google did not answer |

And `secret.failed` in the same way, with the same words.

## Rules

- Only the word goes out. Never a name, a size, an address, a link, a part of the words, or the text of the error
- The same as the other steps: nothing with Do Not Track, with Global Privacy Control, when somebody paused the counting, and nothing from the pages that reach no server
- **The page that says what we count changes in the same commit.** It says four steps today
- /open/ is at its limit of weight, so the list of words loads with the first failure

## Done when

- [ ] Each of the five words is sent for its case, once, and a test looks at everything that leaves the page
- [ ] The page about privacy and "What this page sent" say it in plain words, and a check fails when they differ from the code
- [ ] The daily report shows opened and failed side by side
- [ ] Security has read it

## Fields

- Owner: nobody yet
- Who should take it: cl-1.send.dev, with cl-1.observability
- Waits for: Dinis: it adds to what we count, and we tell people that it is four steps
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
