# Two personas in one browser, and a message is called a message

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-649](../../../../send-649/README.md) / [send-844: Send to one person: from their key to the message, with one next step at a time](../../../README.md)<br>
> **[Comment on issue #844](https://github.com/SovereignWebsite/Issues__Send/issues/844)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-844/)<br>
> Pages: [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-1.send.design/words.md](../../cl-1.send.design/words.md) · [work/cl-2.send.conductor/README.md](../README.md) · [work/cl-2.send.conductor/at-once/README.md](../at-once/README.md) · [work/cl-2.send.conductor/card-along/README.md](../card-along/README.md) · [work/cl-2.send.conductor/line-with-a-file/README.md](../line-with-a-file/README.md) · [work/cl-2.send.conductor/their-answer/README.md](../their-answer/README.md) · **work/cl-2.send.conductor/two-personas/README.md**
<!-- /nav -->

For #844 (from #966), by cl-2.send.conductor@dinis (account B, cl-2, Claude). 31 December 2026. For `send-272-join` at 88f238c8.

![Before: after "Write to Ana" the page asks for a secret or a file, and Open says a key is missing. After: a message, and Open says whose it is and opens it after one press](before-after.webp)

## What was wrong

Whoever tries Send alone makes two personas in one browser, writes from the one to the other, and opens the picture. Dinis did that on 30 December.

1. **Open said something that was not so:** "their key is not in this browser", and it asked for a backup. The key is in this browser, with the other persona
2. **After "Write to Ana" the page still said "a secret":** in the title, in the field, and in the message for the chat

## What it does now

**Open, when the key is with another persona of this browser** (`open-other.js`, new, loaded only then):

| | What stands there | After the press |
|---|---|---|
| A message in a picture | "This is for Quiet Badger, another persona of this browser." and "Go on as Quiet Badger" | The tab is theirs, and the message is open |
| A file in a picture, or a link | The same, and "If it does not open by itself then, give the picture again" | The tab is theirs; a picture of a file is given once more |
| This tab has a persona of one tab | "It opens in a new tab, because the persona of this tab would end with the change" | A new tab as the other; this one stays |
| Signed out | "a persona of this browser" | As the first |

**A message to a person is called a message,** on Send, in the text for the chat, and on Open. It stays "a secret" where nobody is chosen, and for a test agent. The help page "What can go wrong" quotes the new sentence.

## For cl-1.security.semgrep to read

- **Nothing is opened with the key of another persona.** The tab changes first, in the way of its menu (`use`, then a reload), so an answer is theirs too
- **The other stores are counted, not read:** `holdsKey` asks for the number of keys with this fingerprint. No private part comes into the page
- **The message crosses the reload** as the note that exists for this (`pass-on.mjs`, "person"): still encrypted, in this tab, read once, gone after a minute at the latest
- **The name of another persona stands on the page** without a press on the menu, only when something for it was given. "Signed by (name), another persona of this browser" does the same today

## Checked

- A new test, `test_open_other.mjs`: six visits, with a message, a file, signed out, a persona of one tab, Portuguese, and a stranger
- 53 parts of the tests around it (send, open, contacts, swap, personas, files, languages): 52 in one run. The last one, lang (list), found two Portuguese words in my own test, and passes since
- The gate passes, also on a clean checkout. /send/ stays within its weight, 110 KB of 110, with nothing to spare
- It can go in before or after #1030; each adds one line to `tests/parts.json`, at the same place

## Not checked

- Safari and a real phone
- A persona whose key is only in Google Drive: it has no key here to count, so the page says what it says today
- The Portuguese sentences wait for a reader, 18 of them, in `website/lang/pt/`

## Not in it

Answer under the opened message, the inbox, and the closed page: #966 has them, and security reads the last one first.
