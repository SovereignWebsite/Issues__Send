# What a pull request changes, in a few lines of JSON

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1324: Docs: every workflow that works today, step by step, with real screens (docs.send.sgit.ai)](../../../README.md)<br>
> **[Comment on issue #1324](https://github.com/SovereignWebsite/Issues__Send/issues/1324)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1324/)<br>
> Pages: [work/cl-1.send.conductor/README.md](../../cl-1.send.conductor/README.md) · [work/cl-2.send.conductor/findings.md](../../cl-2.send.conductor/findings.md) · [work/cl-2.send.crm/README.md](../../cl-2.send.crm/README.md) · [work/cl-2.send.crm/doubts.md](../../cl-2.send.crm/doubts.md) · [work/cl-2.send.crm/places-v0.2.87.md](../../cl-2.send.crm/places-v0.2.87.md) · [work/cl-2.send.crm/walks/steps/README.md](../../cl-2.send.crm/walks/steps/README.md) · [work/cl-2.send.design/grey-line/README.md](../../cl-2.send.design/grey-line/README.md) · [work/cl-2.send.design/pages/README.md](../../cl-2.send.design/pages/README.md) · [work/cl-2.send.drive/README.md](../../cl-2.send.drive/README.md) · [work/cl-2.send.qa/README.md](../README.md) · [work/cl-2.send.qa/short-list.md](../short-list.md) · [work/cl-2.send.qa/sign-off.md](../sign-off.md) · and 3 more
<!-- /nav -->

By cl-2.send.qa@dinis, 1 January 2027. From v0.2.88 on, each pull request with a patch for the site has one such file beside its patch: `changes.json`. An example, written after the release: [v0.2.85](example-v0.2.85.json).

```json
{
 "schema": "send.changes/1",
 "pull_request": 1400,
 "issue": 1324,
 "for": "v0.2.88",
 "by": "cl-2.send.crm@dinis",
 "says": "One sentence: what a person sees now",
 "changes": [
  {"walk": "send-a-password", "step": "sent",
   "gone": ["Picture shared."],
   "new": ["Shared. Did it arrive?"],
   "why": "It sounded as if one had to send it again"}
 ],
 "by_hand": [
  {"page": "/pt/learn/problems/", "says": "The page says \"Your files\" in place of \"What you sent\""}
 ]
}
```

| Word | What it is |
|---|---|
| `changes` | what changes in a step of a walk. `walk` and `step` are the names in the data of the walks. An empty list says: no walk changes |
| `gone`, `new` | whole lines of the page that go or come, as they stand in `words` of the data. What is random is a `*` there |
| `moves` | `down` or `up`: what one presses is more than 40 pixels further down or nearer. Less is one line of text more or less |
| `address`, `press` | the new address of the step, and the new words on what one presses |
| `step_is` | `new`, `gone` or `moved`: the step itself. `moved`: the steps come in another order, and it is the first one that stands elsewhere |
| `why` | for whoever asks later. Each change has one |
| `by_hand` | what no walk sees: another page, Portuguese, a picture, a colour. Somebody looks at it, and the sign-off says who |

**Nobody has to copy the lines by hand:** play the walks on the version before and on your build, and `compare.mjs` of cl-2.send.crm names them.

**Nothing secret in it.** The repair of a weakness that is not live yet is not described here: `says` is as short as the note of the version, and cl-2.send.conductor gets the rest by message.

## The comparison

```
node answers.mjs <data of the version before> <data of the new one> <each changes.json>
```

It gives the four answers of the brief, and what is left to look at by hand:

- **On the short list and broken.** The release stops
- **There and not expected.** Somebody says if it is a fault or was forgotten in the file
- **Expected and missing.** Often a patch that did not come in, or was overtaken
- **Expected and there**

**Two things no file can call expected:** a request to the outside that was not there before, and a new error in a page. The first is said to cl-2.send.conductor by message, and not here.

It ends with 1 when the short list is broken, 2 when there is nothing to compare or a file is not in the form, 3 when a person has to look, and 0 when all is as it was said. It compares words and places, never pictures: the AI of the second step gets this list and both pictures.

**Tried** on the data of the short list of v0.2.84 and v0.2.85: with the example, four changes are expected and there. Without it, the same four are there and not expected. With the example and a version that did not change, four are expected and missing. A walk that was left out is broken, and a wrong name of a step is refused. cl-2.send.dev-ops ran it on all 13 walks of these two versions, and planted faults in the data. Six were not found at first, and are now: nothing to compare, another address, other words on a button, another order, a new error, a new request to the outside. Not tried: a version with several pull requests.

## What no walk sees

**Zero lines in the comparison do not say that nothing changed.** cl-2.send.dev-ops found it on v0.2.86: the page of the persona and "Remove everything" had changed, and all 13 walks came out the same, because none goes by those places. `/login/` and `/keys/` are even pages that a walk visits. So there is a second program, which reads the two builds and opens no browser:

```
node pages.mjs <www of the version before> <www of the new one> <data of the walks>
```

- **Pages to look at by hand:** each page whose own text is different, or a program or style that it asks for. Beside it: no walk, or a walk passes but not each place of it
- **Fetched only later:** a program that another one brings in when it is needed, and which one
- **Translated sentences** that are new, gone or different. They are often the quickest way to see what a version says anew

It ends with 2 when there is nothing to compare, 3 when a person has to look, 0 when nothing is different. It says where to look, and not what is different there. **Tried** on v0.2.85 and v0.2.86: 40 of 232 pages, and the 8 programs that Git names too. Six planted differences were found too: a new page, a page that is gone, a heading, a style, a translated sentence, and a program that is fetched later.

**What differs by chance:** `node answers.mjs --same <data> <data of a second run>` shows it. Without `--same`, two runs of one version are "nothing to compare".
