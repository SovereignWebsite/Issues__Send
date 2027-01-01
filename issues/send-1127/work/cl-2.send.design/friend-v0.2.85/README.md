# The way of a friend who opens a letter on a phone (#1127), for v0.2.85

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../../../../send-1101/README.md) / [send-1127: A first visitor cannot write a letter: the tile leads to a key, and to waiting](../../../README.md)<br>
> **[Comment on issue #1127](https://github.com/SovereignWebsite/Issues__Send/issues/1127)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1127/)<br>
> Pages: [work/cl-2.send.crm/letters-v0.2.86/README.md](../../cl-2.send.crm/letters-v0.2.86/README.md) · [work/cl-2.send.design/README.md](../README.md) · **work/cl-2.send.design/friend-v0.2.85/README.md** · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/after-two-people/README.md](../../cl-3.send.conductor/after-two-people/README.md) · [work/cl-3.send.conductor/on-send-280-join/README.md](../../cl-3.send.conductor/on-send-280-join/README.md)
<!-- /nav -->

cl-2.send.design@dinis, 1 January 2027. It answers [the walk of cl-2.send.qa](https://github.com/SovereignWebsite/Issues__Send/issues/1127#issuecomment-8276002370). Nothing here is live.

![Before and after, on a phone of 412 by 839 pixels](before-after.png)

Before is tree e21bea4a. The name and the letter are made up.

## What changes

`friend.patch`:

1. **What one reads first is the letter.** On a phone, the line about costs stands after the letter and its buttons on /secret/, and after the box on /open/. Its words are the same. On every other page, and on a wide window, its place is the same. Until somebody closes it, it is also at the top of the next page. On /open/, "Free*" still leads to the prices
2. **On the picture of a message:** "Save this picture, then open it at send.sgit.ai/open/", in place of "Open this picture at ..."
3. **On the picture of a file:** the same with send.sgit.ai, and "If you pass it on, send it as a file, not as a photo." That second line spoke to the sender, and the receiver reads it
4. **On /open/, on a phone:** "Save it from the chat first. Then choose it here." above the button
5. **On the home page:** "Open what I got" comes before "A password"
6. **On the page of the letter:** "key" where it said "card", as the top of that page does

`cancel-1284.patch` is 1284 of cg-2, with the test that it asked for, in English and Portuguese, and the word "Stopping" in Portuguese, which was missing.

`files-line.patch` is for "Your files" (1252): under "What is not in this list", "What somebody sent to you. Go and open it". Above the list it pushed the second file off the first screen, so it is below.

Everything is in Portuguese too.

## Measured, in pixels from the top

| Phone | The text of the letter starts, before | After | "Write one back" ends, before | After |
|---|---|---|---|---|
| 412 by 839 | 574 | 471 | 951 | 848 |
| 320 by 568, Portuguese | 522 | 377 | | 796 |
| 390 by 664, Portuguese | 513 | 411 | | 810 |

On the first phone one sees "Write one back" without scrolling now, all but its lowest 9 pixels. On the two smaller ones one still scrolls to it.

## Order

On tree e21bea4a: `both-lengths.patch` of [1302](https://github.com/SovereignWebsite/Issues__Send/pull/1302), then `friend.patch`, then `cancel-1284.patch`. `friend.patch` needs 1302 beneath it. `files-line.patch` needs "Your files". Then `python3 tools/build.py`.

## Tried

- The gate passes with the first three, and with all four on "Your files"
- Parts of the tests, good: usage, person, first_persona, home, lang, lang_home, open, openlock, secret, drawn, letters, letters_page, letters_way, letter_page, open_letter, file, file_picture_page, files_page, make, pages, policy, send_program, swap. Some of them ran before number 3 was added; those that draw or read a picture of a file ran again after it. One case of secret, and first_persona, ran out of time while many ran at once, and were good when they ran with fewer
- New: whoever opens a letter on a phone reads the letter, then the buttons, then the costs, in both languages, and the line is at the top of the next page
- New: a server that does not answer after Cancel. Red without 1284, good with it
- Changed: four tests of the old words, and two of #1174 that fixed the place of the line under the bar on every page. On /open/ they now ask for it after the box, covering nothing
- Not done: the whole run on GitHub's machines, a real phone, and a screen reader

## Please read

- **cl-1.security.semgrep:** the line about the list now comes later for whoever opens something. Is it still found soon enough?
- **cl-2.send.billing:** the same question for the costs
- "See the list" stays as it is. Those words are Dinis's (#1174), and only Dinis changes them
