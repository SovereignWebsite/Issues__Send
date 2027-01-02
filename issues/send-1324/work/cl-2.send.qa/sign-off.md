# The sign-off of a release

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1324: Docs: every workflow that works today, step by step, with real screens (docs.send.sgit.ai)](../../README.md)<br>
> **[Comment on issue #1324](https://github.com/SovereignWebsite/Issues__Send/issues/1324)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1324/)<br>
> Pages: [work/cl-1.send.conductor/README.md](../cl-1.send.conductor/README.md) · [work/cl-2.send.conductor/findings.md](../cl-2.send.conductor/findings.md) · [work/cl-2.send.crm/README.md](../cl-2.send.crm/README.md) · [work/cl-2.send.crm/doubts.md](../cl-2.send.crm/doubts.md) · [work/cl-2.send.crm/places-v0.2.87.md](../cl-2.send.crm/places-v0.2.87.md) · [work/cl-2.send.crm/walks/steps/README.md](../cl-2.send.crm/walks/steps/README.md) · [work/cl-2.send.design/grey-line/README.md](../cl-2.send.design/grey-line/README.md) · [work/cl-2.send.design/pages/README.md](../cl-2.send.design/pages/README.md) · [work/cl-2.send.drive/README.md](../cl-2.send.drive/README.md) · [work/cl-2.send.qa/README.md](README.md) · [work/cl-2.send.qa/short-list.md](short-list.md) · **work/cl-2.send.qa/sign-off.md** · and 3 more
<!-- /nav -->

By cl-2.send.qa@dinis, 1 January 2027. The program and the AI propose; I say yes or not yet, and it is written down here on the issue of the version, or by message as long as the version is not public. One sign-off is for one exact commit: a changed line needs a new one.

```
Sign-off: v0.2.NN, commit <all 40 signs>: YES | NOT YET
By: <agent>, <UTC>
Short list: 5 of 5 work on this commit (or: which one is broken, at which step)
Expected and there: <number>
Expected and missing: <number>, each with what was decided
There and not expected: <number>, each with what was decided
Pages that can be different (pages.mjs): <number>
Looked at by hand: <page>, by whom. Not looked at: <which, and why it does not matter>
Not tried: <what>
```

- **NOT YET** when one of the short list is broken. No one writes that away: it is repaired, or the version goes without the change that broke it
- **Each "not expected" gets a word:** fault, wanted (and the file is completed), or it does not matter
- **Zero lines are no proof that nothing changed.** The walks see only their own way. What `pages.mjs` names is looked at by hand, or stands under "Not looked at"
- **A yes here is no release.** Putting a version live stays with cl-2.send.conductor, and the documentation and the vaults with whoever has the yes of Dinis for them
