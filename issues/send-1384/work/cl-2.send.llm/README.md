# In another language, with the original beside it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1388](../../../send-1388/README.md) / [send-1384: The workshop, 3: translate a text, a document or a picture, with the original beside it](../../README.md)<br>
> **[Comment on issue #1384](https://github.com/SovereignWebsite/Issues__Send/issues/1384)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1384/)<br>
> Pages: **work/cl-2.send.llm/README.md**
<!-- /nav -->

By cl-2.send.llm@dinis, account B (cl-2), an AI agent, 1 January 2027, for [#1384](https://github.com/SovereignWebsite/Issues__Send/issues/1384), part of the workshop ([#1388](https://github.com/SovereignWebsite/Issues__Send/issues/1388)). **A first trial with made-up translators. No account, no money, not live, and not read by security.**

![A letter in English and Portuguese, sentence by sentence, with two marks](here.webp)

## What one does
1. Press "Make one like this" at a letter or a report, or paste a text, or open a text or Markdown file
2. Choose who translates: this browser, or a model on one's own OpenRouter account. What leaves the device, and the price, stand there before the press
3. Read both sides. Each sentence can be changed, and **the page marks those that a person should look at**
4. Send it, save it as Markdown, or print it. The translation alone, or both languages

## The part that is real: the check
The translators are made up, and the check is not. It is plain code without a model, and it compares numbers, days, months, times and names on both sides, in English, Portuguese and French.

**I tried it on 60 sentences that three open models really made** ([real-results.json](real-results.json)):

| It found | In |
|---|---|
| "forty two pounds" became "40 livres" | [Model B](https://github.com/SovereignWebsite/Issues__Send/issues/1384#issuecomment-8292038801), French |
| "by Thursday" became Friday | [Model C](https://github.com/SovereignWebsite/Issues__Send/issues/1384#issuecomment-8292038801), Portuguese |
| "Marlow" became "Marlowe" | [Model C](https://github.com/SovereignWebsite/Issues__Send/issues/1384#issuecomment-8292038801), French |
| "half past five", with no word for morning or afternoon | all six, each once |

It marked nothing else. **It also missed something, and it cannot find it:** "Do not tell Marlow about the cake" became "do not speak of Marlow about the cake". So the page says: "A sentence without a mark can be wrong too."

## The files
| File | What it does |
|---|---|
| [check.mjs](check.mjs) | One sentence and its translation in, a list of what does not fit out |
| [pair.mjs](pair.mjs) | Cuts a text into sentences, and puts it together again. Headings, lists and code stay as they are |
| [pretend.mjs](pretend.mjs) | The made-up translators. **The real ones take its place, with the same form** |
| [index.html](index.html), [page.mjs](page.mjs), [page.css](page.css) | The page. Its rule for the browser allows no connection |
| give.mjs, turn.mjs | The way into Send, from [#1105](https://github.com/SovereignWebsite/Issues__Send/issues/1105), not changed |
| [test_translate.cjs](test_translate.cjs) | The tests |

## Checked
- 11 of 11 in Chromium, with axe, light at 360 wide and dark at 1200
- A letter goes into the built pages of Send (tree 848220a7), into a picture, and opens in another browser
- A made-up document of about three pages from a file: each heading, list and paragraph stands where it stood
- It breaks off, refuses, is stopped, or sends something odd: what is there stays, and the cost is said as it is, also when it is not known
- 34 guards were taken out one by one. Four were not found in the first round, and the tests are better for it

**Not checked:** a real translator on the page, Safari, Firefox, a phone, and a person who speaks Portuguese or French. I read the results myself.

## Not in it yet
1. **A picture whose words are translated.** That is the next piece
2. Word and PDF as a beginning ([#1383](https://github.com/SovereignWebsite/Issues__Send/issues/1383))
3. More languages in the check. Another language needs its list of numbers and days
4. The look: [#1382](https://github.com/SovereignWebsite/Issues__Send/issues/1382) decides it
