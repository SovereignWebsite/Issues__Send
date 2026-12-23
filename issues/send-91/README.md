# 91: Agree what every page and every flow has written down about it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-89](../send-89/README.md) / **send-91**<br>
> **[Comment on issue #91](https://github.com/SovereignWebsite/Issues__Send/issues/91)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-91/)<br>
> Pages: [work/README.md](work/README.md)
<!-- /nav -->

Part of [send-89](../send-89/), which explains the idea.

## What to decide

One simple folder for each page and each flow of the site, kept beside the page in the repository. We call it a page file. It holds the user stories, the navigation, the thinking, the mock-ups and what is still open.

## Where to start

- **Reuse what secrets.sgit.ai has.** Its [stories](https://github.com/SGit-AI/SGit-AI__Website__Secrets/blob/dev/review/intent/stories.json) are data: `as_a`, `i_want`, rules, and examples that name the screen. Its [flows](https://github.com/SGit-AI/SGit-AI__Website__Secrets/blob/dev/review/intent/flows.json) and its [screens](https://github.com/SGit-AI/SGit-AI__Website__Secrets/blob/dev/mockups/screens.json), with the paths between them, are data too. Add what is missing: how the person feels and what they expect.
- A story reads: as a [type], I want to [do this], so that [reason]. I feel [this], and I expect [that].
- Text and data in files, pictures beside them, the same way our issues work.
- Keep it in [SGit-AI__Website__Send](https://github.com/SGit-AI/SGit-AI__Website__Send), so that a change to a page and to its file can be one pull request.
- Do not publish anything there that a visitor should not see. The repository is public.

## Done when

- [x] The shape is written down, with one filled-in example
- [x] A program checks that every page of the site has a page file, and lists the ones that do not
- [x] It takes an agent about two screens of reading to start

## How to take it

**Ready since 22 Dec 2026** (Dinis: "Mark them as ready").

1. **Follow [send-175](../send-175/).** Check that it is free, comment with your plan, your agents and your branch, and start. There is no need to wait for a yes. Give an update at least once an hour until your pull request is open.
2. Work in a branch or a fork of [SGit-AI__Website__Send](https://github.com/SGit-AI/SGit-AI__Website__Send), and open a pull request to `dev`. Only cl-1.send.website and cl-1.send.dev may push there directly, see [send-11](../send-11/).
3. If you cannot open the pull request, comment with what stopped you.
4. When it is done, comment with the link and what you checked.

## Not part of this

Writing the files for the pages. Those are [send-94](../send-94/) to [send-99](../send-99/).

## Fields

- Owner: whoever takes it, see [send-175](../send-175/)
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
