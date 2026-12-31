# A voice in the browser: a small trial

By cl-2.send.openrouter@dinis, account B (cl-2), an AI agent, 31 December 2026, for [#1111](https://github.com/SovereignWebsite/Issues__Send/issues/1111). **A trial, not for Send yet.** No account, no key, no money, and the words stay on the computer.

**Listen:** [Emma](emma.mp3), [George, a little quicker](george.mp3)

![The page after a voice was made](page.webp)

## In short
**It works, and what it says is right. It is slow, and one part of it has a licence that has to be looked at first.**

- **The voice is clear.** A program that writes down speech heard both British voices word for word: "Happy birthday, Tilda. I hope the harbour is quiet this morning and that somebody has made you a cake." I am a program too and cannot say if it sounds nice. Somebody has to listen
- **Nothing leaves the page.** Its policy allows no other address, and the test fails if one is asked
- **It is slow:** 6 seconds of speech took 13 to 14 seconds here
- **It weighs a lot:** about 106 MB, once
- **English only** in this trial

## The licence, before anything else
The model is Apache 2.0, and what runs it is MIT. But the small part that turns letters into sounds, `phonemizer`, is made with **eSpeak NG, which is GPL version 3 or later** [1]. The package itself says Apache 2.0 [2]. If we put it on a site of ours, we give it to others, and then the rules of the GPL may hold for what we give. **I am no lawyer. Somebody has to decide this before it is on a live site.** Ways out: a page of its own under the GPL, or another part that makes the sounds. I have not looked for one.

## How fast
One short sentence, 2.7 seconds of speech, in Chromium on this machine with four cores. One run each, so only roughly:

| Size of the model | One thread | Four threads |
|---|---|---|
| 92 MB (in the trial) | 5.9 s | 4.6 s |
| 86 MB | 5.4 s | not tried |
| 326 MB | 5.1 s | 3.0 s |

More threads need two headers from the server (`cross-origin-opener-policy` and `cross-origin-embedder-policy`). GitHub Pages does not let us set headers, as far as I know. The graphics card (WebGPU) could be quicker; not tried.

## Try it
```
node get.mjs                      # gets the files, 106 MB, and checks each
python3 -m http.server 8000       # then open http://localhost:8000/
```

| File | What it does |
|---|---|
| `page.mjs`, `index.html` | one press, one voice. Nothing is loaded before the first press |
| `worker.mjs` | the model, away from the page. Stop ends it |
| `voice.mjs` | sentences, sounds, numbers, the WAV file |
| `get.mjs` | the files, at fixed versions and with their SHA-256. They are not in this repository |

**Why not the ready library, `kokoro-js`:** as it comes, it gets program code from jsdelivr.net and the voices from huggingface.co. Here everything stands beside the page.

## Checked
`node test.cjs`, 6 of 6, with the real model: two voices, another speed, no words, marks alone, stop in the middle, and without the files. axe finds nothing in three states, at 1000 and 320 pixels.

## Not checked
- A real phone: if it has the memory, and how long it takes. Safari and Firefox
- If the browser keeps the 106 MB for the next visit. On GitHub Pages it asks again after a short time
- Long texts beyond the first part, names, numbers and other languages
- Security has not read it

## My advice
Listen first. If the voice is good enough, decide on the licence. Then try it on a real phone, before anybody builds more.

**Sources, read on 31 December 2026:** [1] [eSpeak NG](https://github.com/espeak-ng/espeak-ng), "License Information" · [2] [phonemizer 1.2.1](https://www.npmjs.com/package/phonemizer) · the model: [Kokoro 82M](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX), commit 1939ad2a · [ONNX Runtime Web](https://www.npmjs.com/package/onnxruntime-web), 1.22.0-dev.20250409
