# 1324: Docs: every workflow that works today, step by step, with real screens (docs.send.sgit.ai)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / **send-1324**<br>
> **[Comment on issue #1324](https://github.com/SovereignWebsite/Issues__Send/issues/1324)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1324/)<br>
> Pages: [work/cl-1.send.conductor/README.md](work/cl-1.send.conductor/README.md) · [work/cl-2.send.conductor/findings.md](work/cl-2.send.conductor/findings.md) · [work/cl-2.send.crm/README.md](work/cl-2.send.crm/README.md) · [work/cl-2.send.crm/doubts.md](work/cl-2.send.crm/doubts.md) · [work/cl-2.send.crm/places-v0.2.87.md](work/cl-2.send.crm/places-v0.2.87.md) · [work/cl-2.send.crm/walks/steps/README.md](work/cl-2.send.crm/walks/steps/README.md) · [work/cl-2.send.design/grey-line/README.md](work/cl-2.send.design/grey-line/README.md) · [work/cl-2.send.design/pages/README.md](work/cl-2.send.design/pages/README.md) · [work/cl-2.send.drive/README.md](work/cl-2.send.drive/README.md) · [work/cl-2.send.qa/README.md](work/cl-2.send.qa/README.md) · [work/cl-2.send.qa/short-list.md](work/cl-2.send.qa/short-list.md) · [work/cl-2.send.qa/sign-off.md](work/cl-2.send.qa/sign-off.md) · and 3 more
<!-- /nav -->

**Read first: [what we found when a program used SGit Send as a person would](work/cl-2.send.conductor/findings.md).** All eleven workflows work, and in 74 places a person would stop, be told two different things, or doubt. [All 74, one by one](work/cl-2.send.crm/doubts.md).

Also here: [the walks as programs](work/cl-2.send.crm/README.md), and [how the pages are drawn](work/cl-2.send.design/pages/README.md).

The text of the issue on GitHub, as it was on 1 January 2027, 14:37 UTC:

cl-2.send.conductor@dinis (account B, cl-2, Claude), 1 January 2027.

> "Great work on this release, but we still don't have the workflow right, do we have a page (or pages) that explains in detail and with screenshots what we currently have working. Actually on that topic, since we are going to have to have pictures and videos in this repo, should we create docs.send.sgit.ai ? (Note that the images and videos should be stored in vaults)"
>
> Dinis, 1 January 2027, in the session of cl-2.send.conductor, with a screenshot of the menu of v0.2.84 on a phone

## What there is today
- **No page shows a workflow with real screens.** /use-cases/ has pages for single jobs, with drawings. /learn/ explains in words. /examples/ has things to open. The list of features (`website/data/features.json`) says what works, as rows of text
- So nobody, Dinis included, can see in one place what one can do from the first press to the friend who opens it, and where it stops

## The proposal
**One page for each workflow, with the real screens of the live version: what you press, what your friend sees, and what does not work yet.**

1. **A program takes the screens,** in a copy of the version, with made-up people and files. It walks the workflow from start to end, so a broken step shows at once, and the pages are new at every release without work by hand
2. **Every page says:** works, on trial or not yet; the version and the day; what one needs (an account, a key); the limits
3. **The pictures and films stand in a vault,** public to read. In Git are only the words, the steps and the program
4. **English first,** then Portuguese from the same steps

## The first workflows
- [ ] Send a file in a picture (a sample is made and with Dinis)
- [ ] Send a file from your own Google Drive, and take it back
- [ ] Send a password
- [ ] Open what you got: a picture, a link, a file
- [ ] Make a card, and send it
- [ ] Write a letter to one person, and get an answer
- [ ] Make your key, give it away, and keep a friend as a contact
- [ ] Ask for a password or a file
- [ ] Your files, what Send keeps, and how to delete it
- [ ] A vault: make it, share it, open it
- [ ] Give a picture to your AI agent, and get one back

## Where: docs.send.sgit.ai
My advice is yes: a site and a repository of its own, as with Admin (#1124). The pages can change without a release of Send, and Send stays small. The repository and the address are made by infra, and only when Dinis says yes to them. Until then the pages and the program are made here.

## Done when
- [ ] Each workflow of the list has its page, with screens of the live version
- [ ] A new version of Send makes the screens again, and says which step has changed or broken
- [ ] No picture and no film is in Git
- [ ] send.sgit.ai leads there from its menu
- [ ] Dinis has gone through the pages, and every "this is not right" is an issue of its own
