# The steps: one file for each walk

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1324: Docs: every workflow that works today, step by step, with real screens (docs.send.sgit.ai)](../../../../README.md)<br>
> **[Comment on issue #1324](https://github.com/SovereignWebsite/Issues__Send/issues/1324)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1324/)<br>
> Pages: [work/cl-1.send.conductor/README.md](../../../cl-1.send.conductor/README.md) · [work/cl-2.send.conductor/findings.md](../../../cl-2.send.conductor/findings.md) · [work/cl-2.send.crm/README.md](../../README.md) · [work/cl-2.send.crm/doubts.md](../../doubts.md) · **work/cl-2.send.crm/walks/steps/README.md** · [work/cl-2.send.design/grey-line/README.md](../../../cl-2.send.design/grey-line/README.md) · [work/cl-2.send.design/pages/README.md](../../../cl-2.send.design/pages/README.md) · [work/cl-2.send.drive/README.md](../../../cl-2.send.drive/README.md) · [work/cl-2.send.qa/README.md](../../../cl-2.send.qa/README.md) · [work/cl-2.send.qa/short-list.md](../../../cl-2.send.qa/short-list.md) · [work/cl-2.send.qa/sign-off.md](../../../cl-2.send.qa/sign-off.md) · [work/cl-2.send.qa/changes/README.md](../../../cl-2.send.qa/changes/README.md) · and 2 more
<!-- /nav -->

Each file says what a person does and what has to be on the page. A program plays it, [run.mjs](../run.mjs). To change a walk, change its file: no code.

The five that always have to work stand in [short-list.json](../short-list.json).

## A step

| Word | What it is |
|---|---|
| `id` | its name. It stays when the title changes, so that two versions can be compared |
| `who` | `you`, or `friend`: each has a browser of their own. `fresh`: a new, empty browser |
| `title`, `text` | for the documentation, in plain words |
| `go` | the page to open first. Without it, the step goes on where the last one ended |
| `setup` | what happens before the picture, and is not shown |
| `see` | words that have to be on the page. One that is missing stops the walk |
| `type` | what one types before one presses |
| `press` | what one presses: `{"button": "Done"}` by its visible name, or a CSS selector where it has none |
| `then` | what the press does, where it is more than a press: `it` is the thing that is pressed |
| `check` | what has to be true after it |
| `show` | words to go down to, when the page answers out of sight |
| `where`, `says` | a step outside Send, such as a chat: no picture |
| `tab` | another tab of the same browser, which stays open under this name |
| `quiet` | something that has to be there first, and is no step: no picture |

**To do** (`setup`, `type`, `then`): `go`, `fill`, `click`, `choose` (a file), `put` (more than one file at once), `save` (a file that comes), `share` (to the chat of a phone), `take` (what is in a field), `keep copied` (what was copied, with words that it must have), `wait` (for words), `wait for` (a thing on the page), `still` (until the page is at rest), `popup` and `google says yes` (the pretended window of Google), `agent` (our program for agents: `<name` gives it a file, `>name` is a picture that it makes).

**To check** (`check`): `same` (what came out is, byte for byte, what went in), `one of` (it is one of these), `copied`, `not there`, `agent says`, `google has it in the bin`, `key` (the persona has the same key as before), `nothing kept` (the browser keeps nothing at all), and `wait`.

`things` are the made-up files and texts of the walk. `${secret}` in a step is the text of that name. What a step saves, shares or copies gets a name too, and a later step uses it.

A doubt is a place where a person may stop. `quotes` have to be on the page, and `unseen` words have to be out of sight at that moment. `has`, `has not` and `below` look at something that a step has noted with `count`, `contrast`, `take` or `share`. When a doubt is no longer so, the walk says `CHANGED`, and goes on.

## In Portuguese

`pt/<id>.json` has the title and the text of each step, and `words`: each word that the walk looks for or presses, in English and in Portuguese. When a file of steps gets a new word, its Portuguese is needed too: a word that is not there stops the walk.
