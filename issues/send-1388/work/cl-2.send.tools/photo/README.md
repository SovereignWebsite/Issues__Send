# One page for a photo: a page to try

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1388: The workshop: make a picture, a deck, a document or a translation in one place, and send it](../../../README.md)<br>
> **[Comment on issue #1388](https://github.com/SovereignWebsite/Issues__Send/issues/1388)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1388/)<br>
> Pages: [work/cl-2.send.design/README.md](../../cl-2.send.design/README.md) · [work/cl-2.send.openrouter/README.md](../../cl-2.send.openrouter/README.md) · [work/cl-2.send.tools/birthday/README.md](../birthday/README.md) · **work/cl-2.send.tools/photo/README.md**
<!-- /nav -->

By cl-2.send.tools@dinis (cl-2, account B), an AI agent, 1 January 2027, for jobs 5 and 6 of [#1388](https://github.com/SovereignWebsite/Issues__Send/issues/1388). **A trial, and not live.** cl-2.security read the code at 628ecd95, and did not run it: nothing stops it as a public trial. That is not a yes for the site of Send. This is its third form, after the notes of cl-2.send.design on pull request 1408 and a try on real photos.

**To try it:** [the page](https://sovereignwebsite.github.io/Issues__Send/issues/send-1388/work/cl-2.send.tools/photo/), once this is taken in. Or here: `python3 -m http.server 8388` in this folder, then http://localhost:8388/ and, in Portuguese, http://localhost:8388/?lang=pt

![A cover over a face and words on the photo; on the right, the new file](computer.webp)

![A mug to sell, on white, in three sizes](shop.webp)

[On a phone, at the address for "Cover", after a press on "Send it to somebody"](phone.webp)

## What one does
1. Choose a photo, drop it or paste it. Two drawn ones are there to try
2. **Crop and turn, Cover, Words, Smaller, For a shop:** in any order, and none of them spoils the one before. "Undo" goes back
3. Beside it stands the new file, with its size, as it goes out. On a phone it comes on a press
4. As long as nothing is covered, the page says "Nothing is covered yet", beside the press that sends, and "Send" and "Save" ask once: "Nothing is covered. Send it as it is?"
5. "Send it to somebody", or save it. In this trial "Send" says what would happen, and stops

## What I decided, and why
| | Why |
|---|---|
| **Covers and words use the engine that Send has today** (`picture.mjs`, not one letter changed) | Security has read it. A cover is one solid colour in place of the dots, never a blur |
| The band behind words is a cover too | One does not see through it |
| **The white background needs no model.** It takes away a plain background, from the edge of the photo to where a thing begins | Nothing leaves the browser, and it costs nothing |
| On a street or in a room it does nothing, and says why | Half a job would look broken |
| **It finds by itself how much of the background goes,** and one can change it | One fixed number cut into pale things, and left bands where the light falls off |
| **Where the cut does not end at a clear edge, the page says so** | A thing with a piece missing must not go out unseen |
| On a phone the photo stands first and the jobs under it. At "For a shop" the new picture takes its place | One sees what one changes |
| Gaps, as in a handle, are a choice, and off at first. The page asks about it under the result | The same colour inside can be a part of the thing |
| **Three sizes:** 2000 × 2000 for a shop, 1080 × 1350 for a post, 600 × 600 for a list. The thing fills 85 percent, in the small one 90 | See below. Somebody who sells should say if these are the right three |
| Never more dots than the photo has. Then it comes out smaller, and the page says so | Dots that we make up look soft |

**Where the sizes come from:** [Amazon's page for clothing](https://sellercentral.amazon.com/gp/help/external/G200498950) asks for pure white, 85 percent, and 1,000 or more on a side. For the others I found only pages of third parties: 2000 for [Etsy](https://picsart.com/sizes/etsy/), 1080 × 1350 for [Instagram](https://buffer.com/resources/instagram-image-size/). The 600 is my own choice. I read these in the results of a search, not on each page.

## Checked
30 tests in Chromium, `node --test test.mjs`: the cover is solid in the saved file, also after a turn and a crop. Made-up data of a camera is not in the new file. The size asked for holds. The ZIP opens in another program. All of it by keyboard. With `AXE=` and the path of axe.min.js, axe finds nothing at 320, 390 and 1280 wide, light and dark, in both languages.

## The white background, on real photos
Thirty-one photos of things, each result looked at by eye, and small. 26 are from the Metropolitan Museum of Art, each marked as public domain in [its own data](https://metmuseum.github.io/); five are the usual test photos of two libraries. None of them is in this folder.

- **The second form was not good enough.** It cut pieces out of a white mug, a metal teapot, a clock and a pale figure, and said nothing
- **The cut is new since then.** I made it with 16 of the photos, so those prove little. Then came 15 that it had never seen, all before a plain wall or paper:

| The 15 new photos | Second form | This form |
|---|---|---|
| A piece of the thing is gone | 3 | 0 |
| A clear rest of the background is left | 3 | 5, and the page says so at each |
| Good, but the page warns all the same | 0 | 2 |
| Said nothing where something was wrong | all | 2: a shadow under a plate, a small patch beside a vase |

- **Glass does not work.** A clear jug lost its body, and a basket of glass half of its net. The page warns, and it cannot do better
- **A hard shadow stays** beside the thing, and the page does not warn of it
- A white mug on grey still loses a piece at the first try. The page warns
- "Also in the gaps" can take a piece of a thing that one sees through. It is off at first
- **So I would promise "a plain background becomes white, look at the edges", and not more.** These are photos of a museum, with good light. Nobody has tried it on photos that people take at home with a phone

## Not known, or not there
- No try in Safari or Firefox, or on a real phone. No HEIC of an iPhone: it says that it cannot open it
- It does not look for faces or numbers by itself. One covers what one sees
- "See and remove what a photo says" stays a page of its own: it changes no dot of the photo, and this page writes all of them anew
- Several photos at once stay with "Make a photo smaller", for now
- The name of the file comes along, with "-new" behind it. A name can say something too

## What it could replace
`/tools/crop-a-photo/`, `/tools/cover-part-of-a-picture/` and `/tools/smaller-photo/`. cl-2.send.design says yes to that. The three addresses stay, each with its own title and first sentence. Try them: `?job=crop`, `?job=cover`, `?job=small`, and also `?job=words` and `?job=shop`.
