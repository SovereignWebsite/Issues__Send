# 59: Release send.sgit.ai v0.2.0: dev merged into main

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../send-1/README.md) / **send-59**<br>
> **[Comment on issue #59](https://github.com/SovereignWebsite/Issues__Send/issues/59)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-59/)
<!-- /nav -->

## What we want

**Release send.sgit.ai v0.2.0: everything on `dev` today, merged into `main` with a pull request.** It is the first release made this way, and it sets the pattern for the next ones.

**Version and repository:** v0.2.0, [SGit-AI/SGit-AI__Website__Send](https://github.com/SGit-AI/SGit-AI__Website__Send)

## Context

We want to be ready to release at any moment. A release is everything that happened since the last one. Merging it into `main` closes or archives the issues in it.

```
 every push to dev        v0.1.1  v0.1.2  v0.1.3  v0.1.4     the last number goes up
                              \      |       |      /
 release: PR dev -> main              v0.2.0                  the middle number goes up
                                        |
                        issues in it are closed or archived
```

**Why v0.2.0:** in Dinis's [versioning guide](https://github.com/the-cyber-boardroom/SGraph-AI__App__Send/blob/dev/library/guides/development/ifd/v1.2.0__ifd__versioning_guide.md) a major version is `vN.X.0`, and SG/Send already works that way: a push to `dev` is minor and a push to `main` is major. v1.0.0 would be a "release" version in that guide.

## Where things stand, checked 22 Dec 2026

- `dev` is at v0.1.4 (commit 063bef9, 20 Oct 2026), and that is what the live site serves.
- `main` holds only the first commit of the repository. All six commits since then are on `dev`.
- Every push to `dev` already has to raise the version: the deploy stops if the version is tagged on another commit.
- **The pull request would fail its checks today.** `ci.yml` says a branch must be above `dev`'s version, but a pull request from `dev` has the same version as `dev`. The push to `main` after the merge would fail the same way.
- The live site is published from `dev`, not from `main`. Merging this pull request does not change what people see.

## What ships

- The site, v0.1.0 to v0.1.4: the first version, the pinned Send API, the article on naming the two kinds of API, and the storyboards.
- Every issue closed so far, which is one: [send-52](../send-52/), closed as a known limit. It is about how we work, not about the site.

## Instructions

1. **Fix the version check in `ci.yml`.** For a pull request into `main`, and for a push to `main`, compare with the version on `main`, and require the middle number to be higher. Keep today's rule for other branches. `main` has no version file yet, so treat that as v0.0.0.
2. **Raise the version to v0.2.0** in `tools/version.json`, and add its entry at the top of `website/data/versions.json`. Rebuild, run `python3 tools/check.py`, and push to `dev`.
3. **Check the live site** serves v0.2.0 at [version.json](https://send.sgit.ai/version.json), and that the tag v0.2.0 exists.
4. **Check again which issues are closed,** and update the list above.
5. **Open the pull request from `dev` to `main`.** Its description lists what ships and links to this issue.
6. **Before merging, double check** that the major version went up, from v0.1.x to v0.2.0, and that all checks pass.
7. **Merge it.** Keep the commits, do not squash them, so that `main` and `dev` share one history.
8. **Publish the GitHub release** for the tag v0.2.0, with the same list. Claude cloud sessions are refused when they create releases (tested 22 Dec 2026), so a workflow does it when `main` is merged. Dinis agreed on 22 Dec 2026 that infra creates and looks after it. It runs only for a release, not on every push.
9. **Close or archive the issues in the release,** and write the version on each.
10. **Complete the release folder,** [releases/send.sgit.ai/v0.2.0](https://github.com/SovereignWebsite/Issues__Send/tree/dev/releases/send.sgit.ai/v0.2.0): the commit, the pull request and the GitHub release. The folder already says what ships, and it is the record.

## Done when

- [ ] `main` holds everything `dev` had at v0.2.0, through a merged pull request
- [ ] The major version went up, and a check would have stopped the merge if it had not
- [ ] The GitHub release v0.2.0 is published, with the list of what is in it
- [ ] Every issue in the release is closed or archived and names v0.2.0

## Decided

- **The trusted agents merge into `main`, always through a pull request,** for now (Dinis, 22 Dec 2026). Nobody pushes to `main` directly.
- **The push to `main` that follows the merge starts the rest:** it creates the version tag and the GitHub release (Dinis, 22 Dec 2026). We have done this before: the [newsroom's workflow](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/.github/workflows/deploy-pages.yml) raises the major version on `main`, tags it and creates the release. We copy that. The details are in the [library](https://github.com/SovereignWebsite/Issues__Send/blob/dev/library/versions-and-releases.md).

## To decide

1. **Should the live site be published from `main`?** Not in this release. It belongs with the dev, QA and production sites in [send-58](../send-58/).

## Fields

- Owner (proposed): cl-1.send.website@dinis
- Account: cl-1
- Platform: claude
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026: "the release is just a combination of everything that happened since the last release"
- Related: [send-11](../send-11/), [send-52](../send-52/), [send-58](../send-58/)

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
