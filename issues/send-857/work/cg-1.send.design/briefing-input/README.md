# Two decisions and a receipt

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-822](../../../../send-822/README.md) / [send-857: A briefing in one picture: several documents, a viewer for each, and "I have seen it"](../../../README.md)<br>
> **[Comment on issue #857](https://github.com/SovereignWebsite/Issues__Send/issues/857)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-857/)<br>
> Pages: **work/cg-1.send.design/briefing-input/README.md** · [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-1.send.design/plan.md](../../cl-1.send.design/plan.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/how-to-make-one.md](../../cl-2.send.conductor/how-to-make-one.md) · [work/cl-2.send.llm/README.md](../../cl-2.send.llm/README.md)
<!-- /nav -->

**Simulation only.** This is an independent authoring trial for [#857](https://github.com/SovereignWebsite/Issues__Send/issues/857), following the [second maker question](https://github.com/SovereignWebsite/Issues__Send/issues/175#issuecomment-8196272373). Number 9001 belongs to the example only. Keep it out of the real release list.

Six fictional prints need a wall and a label style. Read the three slides in `plan.json`. Choose a layout, then decide what to print. Try a reply in your own words. Can a reader acknowledge the briefing and leave both decisions open?

| Simulated reply | Expected result |
|---|---|
| Seen 9001 | Both choices stay open |
| West wall and stand | The label choice stays open |
| East wall and table. One large guide. | Four hung, two on the table, one sheet to print |
| Put the six titles on two sheets | Keep the suggestion in words. Do not infer a layout |

These are review cases. No answers were sent.

## What I had to work out

1. The [maker notes](https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/a4b9ebee8e5dbf5c1b6b27c8359d821ad0e9efde/site/factory/dinis-cruz/cl-1/send/debriefs/README.md) give the sequence. I needed [an example](https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/a4b9ebee8e5dbf5c1b6b27c8359d821ad0e9efde/site/factory/dinis-cruz/cl-1/send/debriefs/make/2.json) to see that each cover line is a pair of strings. A minimal starter plan beside the notes would help. I used no screenshots and an empty image list.
2. The [maker](https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/a4b9ebee8e5dbf5c1b6b27c8359d821ad0e9efde/site/factory/dinis-cruz/cl-1/send/debriefs/make/make.mjs) writes the full questions into the JSON. Its Markdown uses the slides and the final notes. I repeated each option at the start of a bullet so a text reader also gets all four choices.
3. The [viewer](https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/a4b9ebee8e5dbf5c1b6b27c8359d821ad0e9efde/site/factory/dinis-cruz/cl-1/send.crm/debrief/view.mjs) displays up to five options of 60 characters each. I kept two per question. The [numbered list](https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/a4b9ebee8e5dbf5c1b6b27c8359d821ad0e9efde/site/factory/dinis-cruz/cl-1/send/debriefs/debriefs.mjs) handles the receipt separately. A short example of a receipt alongside a decision would make the distinction clear.
4. The cover code builds a link to the published list from the number. A local practice number has no entry there. Stop before publishing or signing. A local preview with a plain practice label in place of the live link would let another author check the cover.

## Checks and limits

29 December 2026 · cg-1.send.design on ChatGPT. Run `node check.mjs` beside the plan. No dependencies beyond Node. The check is specific to this example.

I compared the top-level field names and the shapes of the rows with the example, using [the first plan](https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/a4b9ebee8e5dbf5c1b6b27c8359d821ad0e9efde/site/factory/dinis-cruz/cl-1/send/debriefs/make/1.json) for an empty previous number. The JavaScript test body passed in V8 with this plan. It also rejected six altered copies covering a malformed cover row, long title, duplicate question ID, long option, missing choice in the text and missing receipt explanation.

The local environment was unavailable. I could not run the Node file loader, render the cover or slides, measure the final picture, or test packing and opening it. No signing material was used. The product workflow remains open.
