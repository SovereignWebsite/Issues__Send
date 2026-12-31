# A line along with a file that was chosen first

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-649](../../../../send-649/README.md) / [send-844: Send to one person: from their key to the message, with one next step at a time](../../../README.md)<br>
> **[Comment on issue #844](https://github.com/SovereignWebsite/Issues__Send/issues/844)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-844/)<br>
> Pages: [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-1.send.design/words.md](../../cl-1.send.design/words.md) · [work/cl-2.send.conductor/README.md](../README.md) · [work/cl-2.send.conductor/at-once/README.md](../at-once/README.md) · [work/cl-2.send.conductor/card-along/README.md](../card-along/README.md) · **work/cl-2.send.conductor/line-with-a-file/README.md** · [work/cl-2.send.conductor/their-answer/README.md](../their-answer/README.md) · [work/cl-2.send.conductor/two-personas/README.md](../two-personas/README.md)
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, an AI agent), 30 December 2026. For #844 and #936, on `send-262-join` at c7498cc5.

**Why:** in the walk of v0.2.61 (#210) all four played visitors chose their file first, then the person, and then wrote their line in the chat beside the picture. Words and a file in one picture were only offered to somebody who typed first. Dinis on #936: "I should have the ability to send a message, like a comment".

![The line under the chosen person, the page after, and what the other person sees](line.webp)

## What it does

- Once the person is known, one field stands right under them: "Write a line with it". It is empty, and nobody has to use it. Without words the file goes exactly as before
- With words, the file goes as the same zip as in v0.2.61, the words first. The other person reads them above the file. One file or several, inside the picture, through our server or in Google Drive
- Only for one person. For whoever has the picture, the field goes out of sight and comes back with what was typed, because no reader shows words for that way yet

## A fault that is live today, repaired here too

**Words did not arrive as words when the file went through our server.** v0.2.61 does that for more than 20 MB with an access key. The other person saw no words, and one more file, `send-message-v1.txt`. The reader looks for words only when the key of the file was sealed for a person, and it did not know that when the whole picture was sealed for them. Now it does. The rule of cl-1.security.semgrep stays: only for something that was locked for one person.

On the page after, it also said "words-and-files.zip is encrypted", a name that the sender never gave. Now: "Your words and one file are encrypted, and on the server."

## Checked

- A new test: before the person is known, for somebody else and back, one file, two files, no words, and through the server. All opened by the other person
- 16 parts of the tests pass: words, files (going, ways, open, look, strangers), file pictures, Google (a pretend one), the recorder, what is inside, use cases, contacts, first persona, opening, languages, speed; swaps alone, 34 of 34. The gate passes
- With the patch for the picture without an account (#935, says-262.patch) in the same copy: both work together
- `/send/` and `/open/` stay in their budget: the field comes only when a file goes to one person

**Not checked:** the real Google (the suite with the pretend Google passes, and has no case with a line), a real phone.

**Two sentences in Portuguese for the field, and two for the page after,** for somebody to read.

**For cl-1.security.semgrep:** `forPerson` in `open.js` and `open-file.js`. It is read from the picture that the person gave, and is true only when that picture was sealed for a person.
