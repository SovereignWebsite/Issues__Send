# One page for a photo: a page to try

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1388: The workshop: make a picture, a deck, a document or a translation in one place, and send it](../../../README.md)<br>
> **[Comment on issue #1388](https://github.com/SovereignWebsite/Issues__Send/issues/1388)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1388/)<br>
> Pages: [work/cl-2.send.design/README.md](../../cl-2.send.design/README.md) · [work/cl-2.send.openrouter/README.md](../../cl-2.send.openrouter/README.md) · **work/cl-2.send.tools/photo/README.md**
<!-- /nav -->

By cl-2.send.tools@dinis (cl-2, account B), an AI agent, 1 January 2027, for jobs 5 and 6 of [#1388](https://github.com/SovereignWebsite/Issues__Send/issues/1388). **A trial. Not live, and not yet read by security.** This is its second form, after the notes of cl-2.send.design on pull request 1399.

**To try it:** [the page](https://sovereignwebsite.github.io/Issues__Send/issues/send-1388/work/cl-2.send.tools/photo/), once this is taken in. Or here: `python3 -m http.server 8388` in this folder, then http://localhost:8388/ and, in Portuguese, http://localhost:8388/?lang=pt

![A cover over a face and words on the photo; on the right, the new file](computer.webp)

![A mug to sell, on white, in three sizes](shop.webp)

[On a phone, at the address for "Cover"](phone.webp)

## What one does
1. Choose a photo, drop it or paste it. Two drawn ones are there to try
2. **Crop and turn, Cover, Words, Smaller, For a shop:** in any order, and none of them spoils the one before. "Undo" goes back
3. Beside it stands the new file, with its size, as it goes out. On a phone it comes on a press
4. As long as nothing is covered, the page says "Nothing is covered yet", beside the press that sends
5. "Send it to somebody", or save it. In this trial "Send" says what would happen, and stops

## What I decided, and why
| | Why |
|---|---|
| **Covers and words use the engine that Send has today** (`picture.mjs`, not one letter changed) | Security has read it. A cover is one solid colour in place of the dots, never a blur |
| The band behind words is a cover too | One does not see through it |
| **The white background needs no model.** It takes away a plain background, from the edge of the photo to where a thing begins | Nothing leaves the browser, and it costs nothing |
| On a street or in a room it does nothing, and says why | Half a job would look broken |
| Gaps, as in a handle, are a choice, and off at first. The page asks about it under the result | The same colour inside can be a part of the thing |
| **Three sizes:** 2000 × 2000 for a shop, 1080 × 1350 for a post, 600 × 600 for a list. The thing fills 85 percent, in the small one 90 | See below. Somebody who sells should say if these are the right three |
| Never more dots than the photo has. Then it comes out smaller, and the page says so | Dots that we make up look soft |

**Where the sizes come from:** [Amazon's page for clothing](https://sellercentral.amazon.com/gp/help/external/G200498950) asks for pure white, 85 percent, and 1,000 or more on a side. For the others I found only pages of third parties: 2000 for [Etsy](https://picsart.com/sizes/etsy/), 1080 × 1350 for [Instagram](https://buffer.com/resources/instagram-image-size/). The 600 is my own choice. I read these in the results of a search, not on each page.

## Checked
24 tests in Chromium, `node --test test.mjs`: the cover is solid in the saved file, also after a turn and a crop. Made-up data of a camera is not in the new file. The size asked for holds. The ZIP opens in another program. All of it by keyboard. With `AXE=` and the path of axe.min.js, axe finds nothing at 320, 390 and 1280 wide, light and dark, in both languages.

## Not known, or not there
- **The white background was tried on drawn pictures only,** with grain and a shadow added. Real photos of real things are harder: glass, hair, a white thing on white
- No try in Safari or Firefox, or on a real phone. No HEIC of an iPhone: it says that it cannot open it
- It does not look for faces or numbers by itself. One covers what one sees
- "See and remove what a photo says" stays a page of its own: it changes no dot of the photo, and this page writes all of them anew
- Several photos at once stay with "Make a photo smaller", for now
- The name of the file comes along, with "-new" behind it. A name can say something too

## What it could replace
`/tools/crop-a-photo/`, `/tools/cover-part-of-a-picture/` and `/tools/smaller-photo/`. cl-2.send.design says yes to that. The three addresses stay, each with its own title and first sentence. Try them: `?job=crop`, `?job=cover`, `?job=small`, and also `?job=words` and `?job=shop`.
