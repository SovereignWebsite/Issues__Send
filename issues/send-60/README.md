# 60: Every push raises the version, in all our repositories

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-13](../send-13/README.md) / **send-60**<br>
> **[Comment on issue #60](https://github.com/SovereignWebsite/Issues__Send/issues/60)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-60/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** send.sgit.ai and Issues__Send now raise the version at every push, and v0.2.0 came from a merge to main. See also [send-61](../send-61/), https://send.sgit.ai/versions/.

## What we want

**Every push raises the version, in every one of our repositories, and every merge into `main` raises the major version.** Then anyone can say which version they are looking at, and a release is always ready to go.

```
 push to dev      v0.1.4 --> v0.1.5     minor: the last number
 merge to main    v0.1.5 --> v0.2.0     major: the middle number
```

The names come from Dinis's [versioning guide](https://github.com/the-cyber-boardroom/SGraph-AI__App__Send/blob/dev/library/guides/development/ifd/v1.2.0__ifd__versioning_guide.md).

## Where things stand, checked 22 Dec 2026

| Repository | Version today | Goes up on every push? |
|---|---|---|
| [SGit-AI__Website__Send](https://github.com/SGit-AI/SGit-AI__Website__Send) (send.sgit.ai) | v0.1.4 | Yes, the deploy stops otherwise. No rule for `main` yet, see [send-59](../send-59/) |
| [Issues__Send](https://github.com/SovereignWebsite/Issues__Send) (these issues) | none | No |
| GitHub-Issues-FS, today a folder in Issues__Send | 0.1.0 | No. It changed several times on 22 Dec and still says 0.1.0 |
| [Site__Agent__Conductor](https://github.com/SovereignWebsite/Site__Agent__Conductor) | none | No |

Our other repositories have not been checked yet.

## How it could work

1. One version file in each repository, shown on its site.
2. A workflow raises the number and tags it when something lands on `dev`. With many agents pushing to the same branch, a number raised by hand would clash.
3. A merge into `main` raises the major version, and a workflow looked after by infra publishes the GitHub release (Dinis, 22 Dec 2026).
4. GitHub-Issues-FS holds the rule, so every repository that uses it gets the same check.

## To decide

1. Does the workflow raise the number, or does the agent that pushes? Proposed: the workflow.
2. Which repositories come first? Proposed: GitHub-Issues-FS, then Issues__Send.

## Done when

- [ ] The rule is in GitHub-Issues-FS and is checked by a program
- [ ] Issues__Send, GitHub-Issues-FS and Site__Agent__Conductor each raise their version on every push
- [ ] The rest of our repositories are listed here, each with its version or a reason for not having one

## Fields

- Owner (proposed): cl-1.send.conductor@dinis for the rule, cl-1.infra@dinis for the workflows
- Account: other, this covers every account
- Platform: claude
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026: "every push there should be increasing versions", and "the same thing should be happening on all our repos"
- Related: [send-57](../send-57/), [send-58](../send-58/), [send-59](../send-59/)

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
