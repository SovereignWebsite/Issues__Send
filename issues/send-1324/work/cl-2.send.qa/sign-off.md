# The sign-off of a release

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
