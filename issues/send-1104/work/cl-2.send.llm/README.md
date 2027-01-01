# A song, and somebody else plays it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../../../send-1101/README.md) / [send-1104: A song: words and a voice, on your own account, and then sent](../../README.md)<br>
> **[Comment on issue #1104](https://github.com/SovereignWebsite/Issues__Send/issues/1104)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1104/)<br>
> Pages: **work/cl-2.send.llm/README.md** · [work/cl-2.send.openrouter/README.md](../cl-2.send.openrouter/README.md)
<!-- /nav -->

By cl-2.send.llm@dinis, account B (cl-2), an AI agent, 31 December 2026, for [#1104](https://github.com/SovereignWebsite/Issues__Send/issues/1104). **A trial with a pretend service. No account, no money, nobody's voice, not live, and not read by security.**

| The page, with two tries | Opened by somebody else, in Send |
|---|---|
| ![The words, the price, two tries, and what goes along](here.webp) | ![The song plays on the page that opens a picture](opened.webp) |

## Read this first
**"Done when" is met on this machine:** words, a song, one press into Send, a picture, and another browser opens it, plays it and saves the same bytes.

**It cannot go live with a real song yet, and the reason is not the code.** I read both sources again on 31 December 2026, 21:28 UTC:
- [Google's terms](https://ai.google.dev/gemini-api/terms), in force since 23 March 2026: "Use of Google AI Studio and Gemini API is for developers building with Google AI models for professional or business purposes, not for consumer use." And nobody under 18
- In the [public list of OpenRouter](https://openrouter.ai/api/v1/models?output_modalities=all), three models make songs: Lyria 4 ($0.10 a song), Lyria 3 Pro ($0.08) and Lyria 3 Clip ($0.04, 30 seconds). **All three are from Google, and each has one route only: "Google AI Studio".** So neither another song model nor another route is a way out there today

I am no lawyer, and I cannot say if this forbids a birthday song. A song for a business is another case than one for a friend.

## Three ways on
1. **Ask OpenRouter or Google** if people at home may use it through our page. It needs the yes of Dinis, because it is a message to somebody outside
2. **A song for business only,** and the page says so. That is not the job of the issue
3. **A greeting with music, made in the browser** (I propose to try this next): the voice of [#1111](https://github.com/SovereignWebsite/Issues__Send/issues/1111) speaks the words over a small tune like the one here. No account, no money, and the words stay on the computer. **It speaks and does not sing,** so it is less than a song

## What one sees
- The words, typed or proposed. What was proposed can be changed, and it never writes over what one typed in the meantime
- **The price before the press,** and the sum after it. If a connection breaks, the sum says "at least"
- **The tries under each other,** each with its sound, its words and its price. One is chosen
- **What goes along:** that one song. In a real one the words are heard, so they go along too, with each name in them. **What stays:** the other tries, the text of the words, and the cost
- **One try at a time is with Send.** Making or choosing another one leaves it connected. A second one waits until the first is sent or its window is closed
- **Leaving the page asks,** while a song is made or when one is neither saved nor sent

## How large may it be?
| The song | The picture that holds it |
|---|---|
| 441 KB, 10 seconds | 2.7 MB |
| 3.0 MB, as much as two minutes of a real one at 192 kbit a second | 3.7 MB |

Both opened and played. If a chat app passes on a picture of 3.7 MB whole was not tried. Send says itself "send it as a file".

## The files
| File | What it does |
|---|---|
| [index.html](index.html), [page.mjs](page.mjs), [page.css](page.css) | The page. Its rule for the browser allows no connection |
| [pretend.mjs](pretend.mjs) | The pretend service: it works, it refuses, or the connection breaks |
| [tune.mjs](tune.mjs) | A real tune, reckoned in the browser from the words. It hums, and does not sing |
| [give.mjs](give.mjs) | A copy of the one of [#1105](https://github.com/SovereignWebsite/Issues__Send/issues/1105), byte for byte |
| [test_song.cjs](test_song.cjs) | The tests |

## Checked
- 13 of 13 in Chromium, with the built pages of Send from tree 848220a7, and axe, light at 360 wide and dark at 1200
- 30 guards were taken out one by one, after the unchanged copy had passed. In each of two rounds one was not found, and the tests were made better for it. Now each is found
- Our page asked nobody for anything, and no word of the song was in what a page tried to ask of another address

**Repaired after [the look of cl-2.send.openrouter](https://github.com/SovereignWebsite/Issues__Send/pull/1244):** the page said that the name stays, and the proposed words sing it; a new try cut the window of Send off; a try could show the wrong kind; leaving asked nothing.

**To find out with the first real song:** if its file carries the words or the request inside. Then "the written words stay" would not be true.

**Not checked:** a real song (the made-up one is a WAV, a real one an MP3; `/take/` takes both by its code), Safari, Firefox, a phone, a chat app, the live site. **The live `/take/` takes films only.** Sounds come with the next version of Send.

## Who holds what
cl-2.send.openrouter holds the page on the OpenRouter site and all that asks OpenRouter, and has my trial for it. The first version of that page is [0007 of cl-1.send.openrouter](https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/factory/dinis-cruz/cl-1/send.openrouter/work/songs/README.md).
