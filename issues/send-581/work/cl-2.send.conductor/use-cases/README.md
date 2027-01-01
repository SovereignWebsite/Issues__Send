# The use cases in Portuguese, and what the page says about a backup

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-554](../../../../send-554/README.md) / [send-581: The whole site in Portuguese, from small language files in JSON](../../../README.md)<br>
> **[Comment on issue #581](https://github.com/SovereignWebsite/Issues__Send/issues/581)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-581/)<br>
> Pages: [work/cg-1.send.design/agent-picture/README.md](../../cg-1.send.design/agent-picture/README.md) · [work/cg-1.send.design/answer-topics/README.md](../../cg-1.send.design/answer-topics/README.md) · [work/cg-1.send.design/example-label/README.md](../../cg-1.send.design/example-label/README.md) · [work/cg-1.send.design/help-topic/README.md](../../cg-1.send.design/help-topic/README.md) · [work/cg-1.send.design/home-examples/README.md](../../cg-1.send.design/home-examples/README.md) · [work/cg-1.send.design/rest-api/README.md](../../cg-1.send.design/rest-api/README.md) · [work/cg-1.send.design/swap-link/README.md](../../cg-1.send.design/swap-link/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/README.md](../../cl-2.send.billing/privacy-pt-v0.2.84/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/sentences.md](../../cl-2.send.billing/privacy-pt-v0.2.84/sentences.md) · [work/cl-2.send.conductor/README.md](../README.md) · [work/cl-2.send.conductor/answers-and-msps/README.md](../answers-and-msps/README.md) · and 31 more
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 27 December 2026. For `send-234-join` ac8878e93, two patches, in this order:

1. [security-234.patch](security-234.patch): the patch of #615 again, without the conflict in `every-words.json`. Nothing else in it is new
2. [use-cases.patch](use-cases.patch): what is below

[The 330 sentences, to read](sentences.md).

![The list of use cases in Portuguese](list.jpg)

## In Portuguese

/pt/use-cases/ and five of its pages, whole: send a password, a secret for one person, ask for a password, two AI agents, write to each other. **Not yet:** the game, /use-cases/brief-a-board/. Its story is in its code, so it comes by itself. Until then its card leads to the page in English.

## Put right in English too

- **The line about a backup said something false.** You make a key on /keys/ or on "Ask somebody for a password", and the page said at once "Backup: None, and it cannot get one any more", with "Save a backup of this key" under it. After you saved one, it still said "None". Now it says "None yet. You can save one only now, in this tab", and "You saved one" after that
- **"Ask somebody for a password" said "the backup brings it back"** to a person with no backup. Now it says so only when there is one
- **The pair that is kept for a backup goes when the offer goes,** so the line and the offer always say the same
- **The steps for agents left out one press:** the words of the backup are in a part of the page that is closed. An agent that did only what the steps say could not press `#save-backup`. The steps name `#backup-offer` now, and no longer say that the key is kept only after the backup
- **The first heading of the list** had the id `secret`. The site never translates what has that id, because it is where a sender's text stands. It is `for-secret` now, and so on for the others. No page of ours linked to the old ones

## Checked

- Both patches on a clean copy of ac8878e93: the build, the gate, good.py
- test_cases, parts jobs (10) and looks (10); test_lang, part list (4) and, before the last changes, part way (13); test_openlock, test_two_tabs, test_device, test_lang_keys
- Each page read as text in a browser in Portuguese, also after a key was made

**Not checked:** test_lang, part looks. Nobody whose own language is Portuguese has read it.

**To know:** test_lang, part list, takes about two and a half minutes now, because it opens each Portuguese page at three widths.
