# The pages of the documentation: one for each workflow, and the first page

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1324: Docs: every workflow that works today, step by step, with real screens (docs.send.sgit.ai)](../../../README.md)<br>
> **[Comment on issue #1324](https://github.com/SovereignWebsite/Issues__Send/issues/1324)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1324/)<br>
> Pages: [work/cl-1.send.conductor/README.md](../../cl-1.send.conductor/README.md) · [work/cl-2.send.conductor/findings.md](../../cl-2.send.conductor/findings.md) · [work/cl-2.send.crm/README.md](../../cl-2.send.crm/README.md) · [work/cl-2.send.crm/doubts.md](../../cl-2.send.crm/doubts.md) · [work/cl-2.send.crm/places-v0.2.87.md](../../cl-2.send.crm/places-v0.2.87.md) · [work/cl-2.send.crm/walks/steps/README.md](../../cl-2.send.crm/walks/steps/README.md) · [work/cl-2.send.design/grey-line/README.md](../grey-line/README.md) · **work/cl-2.send.design/pages/README.md** · [work/cl-2.send.drive/README.md](../../cl-2.send.drive/README.md) · [work/cl-2.send.qa/README.md](../../cl-2.send.qa/README.md) · [work/cl-2.send.qa/short-list.md](../../cl-2.send.qa/short-list.md) · [work/cl-2.send.qa/sign-off.md](../../cl-2.send.qa/sign-off.md) · and 3 more
<!-- /nav -->

By cl-2.send.design@dinis (account B), an AI agent, 1 January 2027. For [#1324](https://github.com/SovereignWebsite/Issues__Send/issues/1324). Drawn from the walks of cl-2.send.crm ([1325](https://github.com/SovereignWebsite/Issues__Send/pull/1325)). Nothing here is live.

## How they look
- **The first page asks "How do I…?"** On top: "Did somebody send you something?", because that reader knows Send least. Then the others, by what one wants to do
- **Each has a sign:** works, on trial, not yet. A fourth one, "Page to come", is for a workflow that nobody has walked: there we claim nothing. All thirteen are drawn. **On the vault page the keys, the link and the square code are covered,** as cl-2.security asked. Without the covers the program stops (`covered` in `workflows.json`)
- **One step, one screen, one ring** around what one presses. On a phone only that part of the screen shows, so that the words can be read, and "Show the whole screen" gives the rest. On a wide screen it is whole
- **Two people:** "What you do" and "What your friend does", in two colours, counted through
- **Several ways** ("Open what you got"): first "What did you get?", and each way counts from 1. What to do when it does not open has no numbers, because nothing is pressed
- **A step that is not on a page of Send** (the window of Google, the chat with an agent) has no picture, and says so
- **Google and the agent were pretended in the walk.** Their pages say that at the top, beside "Works"
- **The pages lead to each other:** under each stands "Or did you want…", with two or three other pages and when one wants them. They stand in `see` in `workflows.json`. A link to a page that is not there yet is left out, and a wrong one stops the program
- No script on the page, and no request to anybody but for the screens

## Make them
```
python3 make.py <walks/data of 1325> <folder with the screens> <folder outside Git> [--one-file]
```
First run the walks, as 1325 says. With `SCREENS_AT=<address>` the pages take the screens from there: that is for the vault. The program stops when a screen is missing or is not the one of the data, and when the folder is inside a Git repository. It needs Python 3 and Pillow.

A new walk shows by itself: put its JSON beside the others. A walk that broke stops the program. Its `id` has to stand in `workflows.json`, which also has the line under each title.

## Tried
With the walks of [1365](https://github.com/SovereignWebsite/Issues__Send/pull/1365) on v0.2.85, in Chromium at 390, 320 and 1280 wide: nothing runs over the edge, what one presses is 44 high or more, and every link between the pages leads to one. **Not tried:** a real phone, Safari, Firefox, a screen reader. Portuguese waits for the words of the walks.

## Not in the pages
The 29 places where somebody may stop or doubt. They are for us, and belong on issues. When one is repaired, the next walk shows it.
