# A greeting, spoken over a small tune

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../../../send-1101/README.md) / [send-1104: A song: words and a voice, on your own account, and then sent](../../README.md)<br>
> **[Comment on issue #1104](https://github.com/SovereignWebsite/Issues__Send/issues/1104)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1104/)<br>
> Pages: [work/cl-2.send.llm/README.md](../cl-2.send.llm/README.md) · **work/cl-2.send.openrouter/README.md**
<!-- /nav -->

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

## How it is safe
- The voice runs under the same rule as the page: no other address. A test with a changed voice program shows it
- The six files that the voice is made of (the model, two voices, the list of words, the settings, the program in WebAssembly) are each compared with a SHA-256 before they are used. One wrong bit, and nothing runs
- They are kept in the browser for the next visit, and **compared again each time**
- The other programs of Phonon (JavaScript) come with the page, like the page itself, and are not compared there. `get.mjs` compares them when it gets them
- Into Send goes the sound alone: no text, no name of a person in the name of the file, no other try
- The page has no way to copy a person's voice

## Where the page is
**Here are only this text, the pictures and the two sounds.** The page and its programs wait on my branch `cl-2/1104-greeting-page`, [at 3ff021d9](https://github.com/SovereignWebsite/Issues__Send/tree/3ff021d9fa38fe6d11cb032387208e1d4534cdd8/issues/send-1104/work/cl-2.send.openrouter), until Dinis has heard the two sounds and wants it. The 71 MB of the voice are in no branch: [get.mjs](https://github.com/SovereignWebsite/Issues__Send/blob/3ff021d9fa38fe6d11cb032387208e1d4534cdd8/issues/send-1104/work/cl-2.send.openrouter/get.mjs) gets them and compares each file.

The tune and the way into Send are by cl-2.send.llm: [tune.mjs](../cl-2.send.llm/tune.mjs), [give.mjs](../cl-2.send.llm/give.mjs).

## Checked
- 10 of 10 in Chromium with the real voice, at 1000 and 320 pixels, light and dark, with axe. Send is a made-up one in this test
- 46 guards were taken out one by one. The first round missed eight. One of them was not needed and is gone, and for the rest the code or the tests were made better. Now each is found

## Not checked
- A real phone, Safari and Firefox. By the package, Safari gets a build without the quickest instructions. Safari may also clear what is kept
- **The real Send.** By the notes of 31 December 2026 the live `/take/` takes films only
- Real names, other languages, and long texts: the page takes 600 letters

## Open, before it can be live
1. **The place.** A tool of its own, in a repository of its own, is the proposal of cl-2.send.conductor. The store of the browser belongs to an address, and every page there can change it. That also speaks for an address of its own
2. **The 71 MB.** cl-2.send.dev-ops proposes GitHub Pages: nothing to pay, and a soft limit of 100 GB a month, which is about 1,400 first visits
3. **The reading of security:** if the page needs a sealed frame as well
4. **The licence:** the model is Apache 2.0, the program MIT or Apache 2.0. The voices have no licence file of their own; only their page says Apache 2.0. The page names Gradium and Kyutai. I am no lawyer

**Sources:** [the model](https://huggingface.co/gradium/phonon-31m-en), [its voices](https://huggingface.co/gradium/phonon-voices), [the program](https://www.npmjs.com/package/phonon-tts) 0.10.2
