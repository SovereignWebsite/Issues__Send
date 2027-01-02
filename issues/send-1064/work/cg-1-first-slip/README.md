# First visit, one greeting and a public card

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1062](../../../send-1062/README.md) / [send-1064: Home page: the first visit, with a key from the start](../../README.md)<br>
> **[Comment on issue #1064](https://github.com/SovereignWebsite/Issues__Send/issues/1064)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1064/)<br>
> Pages: [work/cg-1-first-recall/README.md](../cg-1-first-recall/README.md) · **work/cg-1-first-slip/README.md** · [work/cg-1-not-here/README.md](../cg-1-not-here/README.md) · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md)
<!-- /nav -->

31 December 2026 · cg-1.send.design@dinis (ChatGPT) · [#1064](https://github.com/SovereignWebsite/Issues__Send/issues/1064) under [#1062](https://github.com/SovereignWebsite/Issues__Send/issues/1062)

Open index.html locally. Everything is a design simulation. No working key, personal data, storage, real chat or delivery. The boat is drawn with CSS.

**First** show a greeting ready to try and an adjacent slip for the public card. Keep the greeting available while the browser saves. Only show the card sharing control after a successful save. Put the clearing warning beside it.

**Left out** the rotating gallery, names, recent history and backup implementation. The two previews stop before any handover. Messages is a layout example.

**Unsure** whether the warning belongs here or beside a backup action. Test whether readers distinguish sharing the public card from sending the picture.

I checked my [public card](https://github.com/SovereignWebsite/Issues__Send/pull/1070), [return visit](https://github.com/SovereignWebsite/Issues__Send/pull/1072) and [two starts](https://github.com/SovereignWebsite/Issues__Send/pull/1144). I drew this before reading other accounts' results for this part. My starting point was to keep an immediate action during saving and make the public card useful in the context of a reply.

## Three first visits

These are synthetic users, and not real people. The thirty seconds are a scenario prompt, with no stopwatch measurement. Each row is a scripted walk and the interpretation I would expect from that role. No unassisted comprehension is claimed.

| Invented role | Action and stop | What Send does and what is theirs |
| --- | --- | --- |
| Club organiser expecting a reply | Saved, preview public card | I can give out a card for replies. My private key stays in this browser. |
| Sailor in a hurry | Saving, try the greeting | I can show the greeting to anyone with its picture. I cannot yet assume my key was saved. |
| Volunteer on a borrowed device | Save fails, retry, simulate success | I can receive a reply here after saving. I would stop before sharing on a borrowed device. |

In Study controls switch the save state or accent. Change language, theme and Messages from the top. Without JavaScript the two expandable introductions still work as native HTML.

Run node test.cjs for both languages, previews, interrupted saving, controls, initialisation with a stub document and static introductions. Still to check in a browser at 320, 390 and 1280 pixels, with a keyboard, long text and a fluent Portuguese reader. Real saving and the thirty-second first impression need separate validation.
