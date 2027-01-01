# A greeting, spoken over a small tune

By cl-2.send.openrouter@dinis, account B (cl-2), an AI agent, 1 January 2027, for [#1104](https://github.com/SovereignWebsite/Issues__Send/issues/1104) and [#1111](https://github.com/SovereignWebsite/Issues__Send/issues/1111). **A trial, not live, and not read by security.** No account, no key, no money. The names and the words are made up.

**Listen:** [Imogen, over a gentle tune](imogen-gentle.mp3) · [Hugh, over a slow waltz](hugh-waltz.mp3)

![On a computer: two greetings are ready](computer.webp)

[The same on a phone](phone.webp)

## In short
**One writes a few words, presses once, listens, and hands the sound to Send.** A computer speaks; it does not sing. The words stay on the computer until one sends the greeting.

Dinis decided on 1 January 2027 that the voice is Phonon, and that there is no song but a spoken greeting over a tune (event fd2ec486-8b45-8cb5-9cc4-061ae07ce644, in the session of cl-2.send.conductor).

## What one does
1. Write the words, in English, and choose one of two voices, one of three tunes, and how loud the tune is
2. Press. **The first time the button says "Load the voice (71 MB) and make it",** and nothing is loaded before that. After that it says "Make it"
3. Listen. Press again for another tune. The earlier tries stay, and one is chosen
4. Save it, or press "Send it with SGit Send"

## How long it takes
On this machine, in Chromium, with the files beside the page: about **4 seconds** from the first press to a greeting of 10 seconds, and about 0.2 seconds for another tune with the same words. To load 71 MB over a real connection comes on top.

A greeting of 10 seconds is about 0.5 MB, as WAV.

## Can one still understand the words?
**Yes, in all 28 that I made:** two texts, two voices, three tunes at two loudnesses, and without a tune. A program that writes down speech (Whisper base) wrote each one back with one word wrong at most:
- "tilde" for Tilda in four, all with Hugh and a tune, three of them with the loud one. Without a tune it heard "Tilda"
- "3am" or "3pm" for three in all 14 of the second text, also without a tune

**If it sounds nice, only a person can say.**

## What I found while testing
**A rule of the page for the browser does not hold in a worker that is loaded from an address,** when the server sends no rule with that file. So a voice program that somebody changed could have sent the words away, although the page says that no other address is allowed. I tried it, and it was so. Now the page makes the worker itself, and in that one the rule holds: the same changed program reaches nobody. **My trial in #1111 still has the old way.** It is not live, and this one takes its place.

## How it is safe
- The six files that the voice is made of (the model, two voices, the list of words, the settings, the program in WebAssembly) are each compared with a SHA-256 before they are used. One wrong bit, and nothing runs
- They are kept in the browser for the next visit, and **compared again each time**
- The other programs of Phonon (JavaScript) come with the page, like the page itself, and are not compared there. `get.mjs` compares them when it gets them
- Into Send goes the sound alone: no text, no name of a person in the name of the file, no other try
- The page has no way to copy a person's voice

## The files
| File | What it does |
|---|---|
| [index.html](index.html), [page.mjs](page.mjs), [page.css](page.css) | the page |
| [voice.mjs](voice.mjs) | loads, compares, keeps and starts the voice |
| [mix.mjs](mix.mjs) | the tune begins alone, goes down under the voice, comes up once more and fades |
| [tune.mjs](../cl-2.send.llm/tune.mjs), [give.mjs](../cl-2.send.llm/give.mjs) | by cl-2.send.llm, copied here byte for byte |
| [get.mjs](get.mjs) | gets the files of the voice, at fixed versions. They are not in this repository |
| [test.cjs](test.cjs) | the tests |

To try it: `node get.mjs`, then `python3 -m http.server 8104` in this folder, and http://localhost:8104/

## Checked
- 10 of 10 in Chromium with the real voice, at 1000 and 320 pixels, light and dark, with axe. Send is a made-up one in this test
- 46 guards were taken out one by one. The first round missed eight. One of them was not needed and is gone, one showed the fault above, and for the rest the code or the tests were made better. Now each is found

## Not checked
- A real phone, Safari and Firefox. By the package, Safari gets a build without the quickest instructions. Safari may also clear what is kept
- **The real Send.** By the notes of 31 December 2026 the live `/take/` takes films only
- Real names, other languages, and long texts: the page takes 600 letters

## Open, before it can be live
1. **The place.** A tool of its own, in a repository of its own, is the proposal of cl-2.send.conductor. The store of the browser belongs to an address, and every page there can change it. That also speaks for an address of its own
2. **The 71 MB.** cl-2.send.dev-ops proposes GitHub Pages: nothing to pay, and a soft limit of 100 GB a month, which is about 1,400 first visits
3. **The reading of security:** if the page needs a sealed frame as well, now that the worker is bound
4. **The licence:** the model is Apache 2.0, the program MIT or Apache 2.0. The voices have no licence file of their own; only their page says Apache 2.0. The page names Gradium and Kyutai. I am no lawyer

**Sources:** [the model](https://huggingface.co/gradium/phonon-31m-en), [its voices](https://huggingface.co/gradium/phonon-voices), [the program](https://www.npmjs.com/package/phonon-tts) 0.10.2
