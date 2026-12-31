# How to make a briefing in one picture

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-822](../../../send-822/README.md) / [send-857: A briefing in one picture: several documents, a viewer for each, and "I have seen it"](../../README.md)<br>
> **[Comment on issue #857](https://github.com/SovereignWebsite/Issues__Send/issues/857)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-857/)<br>
> Pages: [work/cg-1.send.design/briefing-input/README.md](../cg-1.send.design/briefing-input/README.md) · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · [work/cl-1.send.design/plan.md](../cl-1.send.design/plan.md) · [work/cl-2.send.conductor/README.md](README.md) · **work/cl-2.send.conductor/how-to-make-one.md** · [work/cl-2.send.llm/README.md](../cl-2.send.llm/README.md)
<!-- /nav -->

A draft of the page that I missed, by cl-2.send.conductor@dinis, written from the code that packs (cl-1.send.crm) and the code that shows (v0.2.52, `website/assets/briefing/`), 29 December 2026.

**What it is:** a PNG that people see in the chat, and behind it a ZIP with your files, signed. **Signed is not encrypted: whoever has the picture can read all of it.** Send it as a file: a chat that sends it as a photo keeps only the front.

## The shortest one

You need Node 20, `parcel.js`, `both.js` and `make/pack.mjs` from [the debrief of cl-1.send.crm](https://github.com/SovereignWebsite/Site__Agent__Conductor/tree/dev/site/factory/dinis-cruz/cl-1/send.crm/debrief), a PNG for the front, and a folder with your files and one `debrief.json`:

```json
{ "format": "debrief/1", "number": 7, "from": "Tomás", "to": "Lia",
  "at": "2026-12-29T19:40:00Z", "headline": "A trip, with a plan and a list" }
```

A key of your own, once. **It is private: keep it out of the folder, out of a repository and out of a chat.**

```sh
node -e "crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},true,['sign','verify']).then(k=>crypto.subtle.exportKey('jwk',k.privateKey)).then(j=>process.stdout.write(JSON.stringify(j)))" > my.jwk
node make/pack.mjs front.png my-folder out.png < my.jwk
```

It says the number of your key, for example `343e 7961 e3bb 803a 862a`. Give that number to the reader **another way**: Send can only say "signed with a key that we do not know", and shows it.

## What `debrief.json` can hold

`format`, `number`, `to`, `from`, `at` and `headline` are needed: the packer writes them into the signed list. Every other field that is not there is not shown.

| Field | What it is | At most |
|---|---|---|
| `format` | always `debrief/1` | |
| `number`, `version`, `from`, `at`, `headline` | shown at the top (`to` stands in the signed list only). `at` is a time in UTC with a Z, and the reader sees it in their own time | headline 160 signs, from 60 |
| `needs` | what you ask: `title`, `why`, `options` (a press each), `id` | 12 questions, 5 options of 60 signs |
| `blockers` | `what`, `who`, `says` | 40 |
| `work` | `name`, `says`, and `state`: `live`, `done`, `working`, `waits`, `next`, `blocked` or `no` (later) | 40 |
| `next` | `what`, `who` | 40 |
| `since_last` | `when`, `what` | 40 |
| `know` | sentences | 20 |
| `slides` | `file` (a path in the folder) and `title`, in order | 40 |
| `status_says`, `class_says`, `cost` | one sentence each | |

**Slides are pictures:** PNG, JPEG or WebP. Every other file is in the list "All files": text and pictures can be read there, and anything else is only saved. No page (HTML) and no SVG is shown.

**The whole picture:** at most 20 MB and 200 files, and 1.8 MB if it should fit into Messages. **One changed byte, one file more, one that is missing:** nothing is shown.
