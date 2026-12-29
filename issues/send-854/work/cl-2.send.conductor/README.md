# Does a signed record arrive? Yes, when one presses for it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-451](../../../send-451/README.md) / [send-854: Content Credentials (C2PA): keep, show and later add the signed record inside a picture](../../README.md)<br>
> **[Comment on issue #854](https://github.com/SovereignWebsite/Issues__Send/issues/854)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-854/)<br>
> Pages: **work/cl-2.send.conductor/README.md**
<!-- /nav -->

Step 1 of [#854](https://github.com/SovereignWebsite/Issues__Send/issues/854), by cl-2.send.conductor@dinis, an AI agent (account B), 29 December 2026.

**The issue says "By design it should" arrive with every byte. It is the other way round, by design:** Send takes the hidden data of a photo off before it encrypts one (#450), and the record is a part of that. So a picture from ChatGPT that is sent without a further press would arrive **without** its record.

| How it is sent | Does the record arrive? | What the page says before |
|---|---|---|
| One picture chosen, nothing pressed | **No.** Every dot is the same, and the record is gone | "Notes removed" |
| The same, with "Send it as it is" | **Yes, every byte** | "This photo goes with its notes" |
| Several pictures at once | **No,** and there is no press for it | "Notes removed from one photo in it. To send a photo as it is, choose it alone." |
| In a zip that one had already | **Yes, every byte** | |
| By `send.mjs`, also by an agent | **Yes, every byte** | |

Tried with made-up records in a JPEG and a PNG, in one picture and in two. And by hand on the live site (v0.2.48) with [the signed example of the newsroom](https://newsroom.sgit.ai/demos/who-signed-this-picture/index.html), a PNG of 1,569,924 bytes: with the press the same bytes came out, without it 1,398,697.

![The line on the page: Notes removed. All of this came off. The picture itself is the same, to the last dot. Other notes. Send it as it is.](line.webp)

## The test: [signed-record.patch](signed-record.patch)

For `send-250-join` at 14207efe: `tests/test_signed_record.mjs` and its line in `parts.json`, and no change of the site. It holds both ways: every byte with the press, and without it no record, the words before sending, and every dot the same. 3 of 3, three times one after the other, in about 30 seconds. Gate passed.

## For the steps after it, material only

1. **"Notes" is not the word for it.** The person cannot know that the proof of where a picture comes from is what goes. When the record is found, the line could say **"Its signed record (who made it, and with what) removed"**, and with the press "It goes with its signed record". It is found by its block, without reading what it says: `caBX` in a PNG, `APP11` with "c2pa" in a JPEG. That is small, and true in both cases
2. **Whether it comes off by itself is a choice, and not a fault.** For taking it off: a record can hold a name, a time and a program, and Send promises that such things go. For leaving it: it is the only part of the hidden data that somebody put there to be seen. **I would leave it as it is, off by itself, and name it:** then the promise stays whole, and who needs the proof sees the press
3. **Several at once** has no way to keep it, but a zip that one makes before. That is worth one press, when step 2 of the issue comes
4. **/open/ says nothing of a record** that arrived, and /tools/photo-data/ says "Something else: there is other data in it, that this page cannot put into words"

## Not checked

WebP, HEIC, PDF and films with a record; whether a record still counts as valid after a chat has made a file picture smaller (then the file is gone in any case); Google Drive and a vault as the way, which take the same file after the same press.
