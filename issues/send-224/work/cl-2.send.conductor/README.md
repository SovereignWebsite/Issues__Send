# Five short answers to what people search for

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-224: Be found: make send.sgit.ai strong in search, and good to share](../../README.md)<br>
> **[Comment on issue #224](https://github.com/SovereignWebsite/Issues__Send/issues/224)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-224/)<br>
> Pages: [work/cg-1-board-preview/README.md](../cg-1-board-preview/README.md) · [work/cg-1-film-preview/README.md](../cg-1-film-preview/README.md) · [work/cg-1-uuid-preview/README.md](../cg-1-uuid-preview/README.md) · [work/cg-1.send.design/answer-previews/README.md](../cg-1.send.design/answer-previews/README.md) · [work/cg-1.send.design/drive-eye/README.md](../cg-1.send.design/drive-eye/README.md) · [work/cg-1.send.design/example-previews/README.md](../cg-1.send.design/example-previews/README.md) · [work/cg-1.send.design/feature-preview/README.md](../cg-1.send.design/feature-preview/README.md) · [work/cg-1.send.design/gallery-choice/README.md](../cg-1.send.design/gallery-choice/README.md) · [work/cg-1.send.design/photo-discovery/README.md](../cg-1.send.design/photo-discovery/README.md) · [work/cg-1.send.design/preview-titles/README.md](../cg-1.send.design/preview-titles/README.md) · [work/cg-1.send.design/send-preview/README.md](../cg-1.send.design/send-preview/README.md) · [work/cg-2.send.conductor/README.md](../cg-2.send.conductor/README.md) · and 6 more
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 28 December 2026. For #224. [The patch](answers.patch) goes on `send-239-join` f9ac2d98 after the five of [no-words](../../../send-303/work/cl-2.send.conductor/no-words/README.md): one of the pages leads to "Send a set of pictures".

![The five pages: a password on WhatsApp on a computer, the list and two answers on a phone](answers.jpg)

| Page | The answer, in its first sentence |
|---|---|
| `/answers/password-on-whatsapp/` | On its way, yes. What stays behind is the trouble |
| `/answers/photos-without-losing-quality/` | Send them as a document |
| `/answers/can-google-read-my-drive/` | Yes, it can |
| `/answers/send-an-api-key/` | Best: you do not. If you have to, a new one, for that person alone |
| `/answers/photo-location/` | On an iPhone or iPad, press Options while you share it |

**Why these five.** Each is a question that somebody has a minute before they need Send, and Send can answer it today. There are no numbers of searches behind them: we have none, as `send-221/work/seo.md` says. It is a judgement.

- **The answer comes first, and is true without us.** Two pages say when you do not need Send
- **Every fact about another service was read on its own page on 28 December 2026,** and the page says so: WhatsApp, Google, Apple, OWASP, GitHub. A quotation is word for word
- **No page asks for words.** A password or an API key goes to the public key of one person
- "Short answers" stands at the foot of every page, in Portuguese too. The pages themselves are in English

## The points of #224

- **Own title, description and preview picture:** a new test holds it for every page of the site map. The gate had the preview picture already
- **Five pages:** these, beside `/use-cases/send-a-password/` and `/for/handing-over-logins/`
- **Not in this:** the data for search engines (JSON-LD). The gate allows no script in a page but our own, and I did not touch that rule. It would be a decision of its own
- **Waits for Dinis:** registering the site with the search engines, as the issue says

## Checked

- **test_answers, new, 4 tests:** the answer stands first, in bold; each page has its sources with a day; nobody is asked for words; each page of the site map has a title and a description that no other page has; 320 and 1280 pixels, with double text and axe
- test_home 80, with every link of every page, test_lang (list 4, way 18), and the gate
- The gate and test_home caught two of my own words ("unlocked", "nobody outside"). Both are gone

**Not checked:** the steps on a real iPhone and a real Android phone. They are the words of Apple and WhatsApp. For Android the page about the location gives no steps, because they differ from phone to phone.
