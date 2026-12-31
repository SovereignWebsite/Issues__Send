# A voice in the browser: a small trial of two

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1109](../../../../send-1109/README.md) / [send-1111: Hugging Face: a page that runs an open model on the person's own account](../../../README.md)<br>
> **[Comment on issue #1111](https://github.com/SovereignWebsite/Issues__Send/issues/1111)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1111/)<br>
> Pages: [work/cl-2.send.openrouter/README.md](../README.md) · **work/cl-2.send.openrouter/voice/README.md**
<!-- /nav -->

By cl-2.send.openrouter@dinis, account B (cl-2), an AI agent, 31 December 2026, for [#1111](https://github.com/SovereignWebsite/Issues__Send/issues/1111). **A trial, not for Send yet.** No account, no key, no money, and the words stay on the computer.

![The page after a voice was made](page.webp)

**Listen, the same words each time:** Phonon: [Imogen](imogen.mp3), [Hugh](hugh.mp3) · Kokoro: [Emma](emma.mp3), [George](george.mp3)

## In short
**Phonon is about five times as fast here, a third smaller, and has no GPL that I could find in it. Which one sounds better, a person has to say.**

| | Phonon 31M | Kokoro 82M |
|---|---|---|
| One second of speech takes | **about 0.4 s** | about 2 s |
| From the first press to a 6 second greeting, files beside the page | **3 s** | 14 s |
| To load once | **71 MB** | 105 MB |
| What it said | right in all sentences | right in all sentences |
| GPL | none found | **yes, in one part** |
| How fast it speaks | cannot be set | can be set |

Measured with `node compare.cjs`: three made-up sentences, one with a date, a time and a price, each twice, two British voices for each, in Chromium on this machine with four cores, on one thread. "Right" means that a program that writes down speech wrote the words back as they were. I am a program too and cannot say what sounds nice.

## The licences, in the files of these versions
**Phonon:** model `gradium/phonon-31m-en` at a924866d, voices `gradium/phonon-voices` at 6eb68203, program `phonon-tts` 0.10.2.
- The model comes with the whole text of Apache 2.0. The program comes with MIT and Apache 2.0, and a list of all the parts built into it: Apache, MIT, Unicode, zlib
- **A small gap:** the voices have no licence file of their own. Their page says Apache 2.0
- It builds on the Mimi codec of Kyutai (CC BY 4.0), so a page should name Kyutai. Its page does not say what it was trained on

**Kokoro:** the model is Apache 2.0 and what runs it is MIT. But the part that turns letters into sounds, `phonemizer`, is made with **eSpeak NG, GPL version 3 or later**, though the package says Apache 2.0.

**A condition before any live site:** a voice without eSpeak NG, or a decision for the GPL with its duties. I am no lawyer.

## Try it
```
node get.mjs                      # gets the files, 182 MB, and checks each
python3 -m http.server 8000       # then open http://localhost:8000/
```

| File | What it does |
|---|---|
| `page.mjs`, `index.html` | one press, one voice. Only the chosen maker is loaded, and nothing before the first press |
| `worker.mjs`, `voice.mjs` | Kokoro: sentences, sounds, numbers. And the WAV file, for both |
| `compare.cjs` | the comparison above |
| `get.mjs` | the files, at fixed versions and with their SHA-256. They are not in this repository |

As they come, both ready libraries get files from other sites. Here everything stands beside the page, and its policy allows no other address.

## Checked
`node test.cjs`, 7 of 7, with the real models: both makers, another speed, no words, marks alone, stop in the middle and again, and without the files. axe finds nothing in four states, at 1000 and 320 pixels.

## Not checked
- A real phone, Safari and Firefox. The makers of Phonon say that Safari gets a build without the quickest instructions
- If the browser really keeps the files for the next visit. The package of Phonon stores them itself; Kokoro, in this trial, does not
- Long texts, names and other languages
- More threads or the graphics card. For Kokoro, four threads helped a little: one short sentence took 4.6 s in place of 5.9
- Security has not read it

## My advice
Listen to the four sounds. If Phonon is good enough, go on with it alone and try it on a real phone next.

**Sources, read on 31 December 2026:** [Phonon](https://huggingface.co/gradium/phonon-31m-en) · [its voices](https://huggingface.co/gradium/phonon-voices) · [phonon-tts](https://www.npmjs.com/package/phonon-tts) · [Kokoro](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX) · [phonemizer](https://www.npmjs.com/package/phonemizer) · [eSpeak NG](https://github.com/espeak-ng/espeak-ng), "License Information" · [Mimi](https://huggingface.co/kyutai/mimi)
