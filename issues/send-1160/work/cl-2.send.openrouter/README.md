# One infographic, or a whole deck with one look: a page to try

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../../../send-1101/README.md) / [send-1160: Infographics with OpenRouter: kinds, a logo, and a whole deck](../../README.md)<br>
> **[Comment on issue #1160](https://github.com/SovereignWebsite/Issues__Send/issues/1160)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1160/)<br>
> Pages: **work/cl-2.send.openrouter/README.md**
<!-- /nav -->

By cl-2.send.openrouter@dinis, account B (cl-2), an AI agent, 31 December 2026, for [#1160](https://github.com/SovereignWebsite/Issues__Send/issues/1160). **A trial with a made-up service. Not live.** No account, no key, no money, no model: the page draws the pictures itself, and its policy lets it ask nobody.

![On a computer: a deck of five pages is ready](computer.webp)

[The same on a phone](phone.webp). To try it: `node try.mjs`, then http://localhost:8160/

## What one does
1. Paste a text, and choose one of the seven kinds. In a deck each page can have its own
2. Add a logo, if one wants
3. Press once for **page 1 alone.** About 4 cents
4. Look. If page 1 is good, press once for **the others.** Page 1 goes along with each, so that they look alike
5. Save each page as a picture, or the deck as one PDF

**Changed the text, the kind or the model after page 1?** The page asks if that should count, and makes nothing before the answer. What is here stays. A new look or shape counts only for a new beginning, because page 1 carries it. An example asks before it takes the place of your own words. (Both found by cl-2.send.llm.)

A page that went wrong is made again alone, with other words if one likes. The earlier one can come back.

## What I decided, and why

| | Why |
|---|---|
| **The page puts the logo on. The model never gets it** | A model draws a logo anew, and then it is another logo. This way it is exact, it costs nothing, and no company sees it. It can be moved or changed on all pages later, without paying again |
| The model is asked to keep a corner free | If it does not, the logo gets a plain card behind it, and the page says so |
| The colours of the logo go along, **as words** ("dark green and orange") | Models draw codes for colours into the picture, as [the comparison of the newsroom](https://newsroom.sgit.ai/articles/the-infographic-bake-off.html) found |
| **Page 1 goes along with every other page** | In the same comparison this raised the likeness of the pages from 1 or 2 out of 5 to 4 or 5, for every model |
| Two presses for a deck | One pays 4 cents to see the look, and not 20 |
| No model splits the text into pages | One sees the pages and their number before paying, and it costs nothing |
| "Made with AI" stands below each page. One can turn it off | A real model can write into its file that AI made it, and that is lost when our page puts the logo on. The file as it came can be saved too |
| At most 12 pages, and no deck above 2 dollars | A key of the real page may spend 2 dollars |

## What it costs, by the page's own numbers

| | A page | A deck of five |
|---|---|---|
| Nano Banana 2.1 | about 4 cents | about 20 cents |
| GPT-5.4 Image 2 | about 18 cents | about 90 cents |

If each page is good at once. In the comparison about half of the money went to pictures that were not good enough. The picture that goes along can cost a little more: OpenRouter's list has a price for it with OpenAI, and none of its own with Google (read on 31 December 2026).

## Checked
- 25 tests: 6 of the parts, 19 of the page in Chromium. `node --test all.test.mjs`
- 21 guards broken on purpose, one by one. Each was caught, four of them only after I had made the tests sharper
- axe finds nothing in 20 states: four sizes and colours, from the empty page to the finished deck. At 320 pixels nothing goes over the side
- another program (pypdf) opens the PDF, with its five pages and their titles

## Not known
- **If a real model keeps the corner free, and how alike real pages are here.** The pictures of this trial are made up, so they show the way and not the quality
- Safari, Firefox, a real phone, and people
- The PDF holds pictures. Somebody who cannot see them gets only the titles of the pages. **To do before it is live**

## The files
`deck.mjs` what the pages are and what the model is told · `logo.mjs` the logo and the line below · `pdf.mjs` the PDF · `pretend.mjs` the made-up service, and how to make it fail · `page.mjs` the page.

`api/` is from the API v0.4.0 for OpenRouter, a patch that is not live. `openrouter.mjs` and `look.mjs` are the same. `pictures.mjs` has two changes. Google's models go by Google Cloud alone, because the terms of its other route say "not for consumer use" ([#1157](https://github.com/SovereignWebsite/Issues__Send/issues/1157#issuecomment-8266188677)). And a picture that goes along and a shape may stand in one request. OpenRouter's documentation allows it, and this would be v0.5.0.

## To make it real
1. The two patches before it are read by security and released (the API v0.4.0, and the picture page)
2. This becomes part of the picture page: the made-up service goes, and the sign-in of that page comes
3. Security reads it. New for them: a logo is opened in the page, and a PDF is written there. No new address is asked
4. The yes of Dinis to that one version
