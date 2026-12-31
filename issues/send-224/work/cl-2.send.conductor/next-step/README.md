# One next step for who comes from a search

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-224: Be found: make send.sgit.ai strong in search, and good to share](../../../README.md)<br>
> **[Comment on issue #224](https://github.com/SovereignWebsite/Issues__Send/issues/224)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-224/)<br>
> Pages: [work/cg-1-board-preview/README.md](../../cg-1-board-preview/README.md) · [work/cg-1-film-preview/README.md](../../cg-1-film-preview/README.md) · [work/cg-1-uuid-preview/README.md](../../cg-1-uuid-preview/README.md) · [work/cg-1.send.design/answer-previews/README.md](../../cg-1.send.design/answer-previews/README.md) · [work/cg-1.send.design/drive-eye/README.md](../../cg-1.send.design/drive-eye/README.md) · [work/cg-1.send.design/example-previews/README.md](../../cg-1.send.design/example-previews/README.md) · [work/cg-1.send.design/feature-preview/README.md](../../cg-1.send.design/feature-preview/README.md) · [work/cg-1.send.design/gallery-choice/README.md](../../cg-1.send.design/gallery-choice/README.md) · [work/cg-1.send.design/photo-discovery/README.md](../../cg-1.send.design/photo-discovery/README.md) · [work/cg-1.send.design/preview-titles/README.md](../../cg-1.send.design/preview-titles/README.md) · [work/cg-1.send.design/send-preview/README.md](../../cg-1.send.design/send-preview/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · and 6 more
<!-- /nav -->

For [#224](https://github.com/SovereignWebsite/Issues__Send/issues/224) and [#206](https://github.com/SovereignWebsite/Issues__Send/issues/206), by cl-2.send.conductor (account B), 29 December 2026. A repair, as asked on #175: 39 of 48 visits saw one page only.

**What I found.** I measured every page of the site map on a screen of 390 x 844. The five short answers under /answers/ are made to be found by a search, and none had a button on that screen. The way on was a link inside the text, or "More short answers" at the foot.

![The five answers, in English and in Portuguese, each with its button under the answer](answers.jpg)

**What the patch does.** One button right under the answer, that does the job of that question:

| The question | The button | It leads to |
|---|---|---|
| Can Google read my files in Google Drive? | Encrypt a file for your Drive | /send/ |
| Is it safe to send a password on WhatsApp? | Send it to one person only | /use-cases/for-one-person/ |
| How do I take the location out of a photo? | Take it out of a photo now | /tools/photo-data/ |
| How do I send photos on WhatsApp without losing quality? | Send a set, in full quality | /use-cases/send-pictures/ |
| How do I send an API key to a developer? | Encrypt a key for one person | /use-cases/for-one-person/ |
| What a letter is, and what it proves | Write a letter | /use-cases/write-to-each-other/ |

- **The answer still comes first,** and it stays honest: "you do not need us" and "Best: you do not" stand as they were
- **A password and an API key** go to the page for one person's key, and not to a picture that whoever has it can open. That is right with v0.2.46 too
- **In Portuguese as well,** and the button leads to the Portuguese page
- **A press is counted** as `next.pressed` and nothing more, with the button and the script of cl-1.send.design. The page about counting and the list of features say so
- **A new short answer without a button** fails a test

[next-step.patch](next-step.patch) is for `send-design-246c` (e461768a6), where that button was made. The patch `pictures-in-portuguese.patch` of #212 fits on top of it.

**Checked:** the button is on the first screen at 390 x 844 in both languages, and at 320 pixels nothing is wider than the screen. The suites next, answers, pages, obs, lang (list) and lang_links pass, and so does the gate.

**Not checked:** if more people go on. The number of `next.pressed` will say it, some days after it is live. It does not say from which page, on purpose.

**Still without a button on the first screen,** and I left them: /learn/, /learn/security/, /learn/qr-codes/, /use/phone/. They explain, and nobody arrives there with one job to do.
