# Versions and releases: what our repositories already do

How to raise a version on every push and make a release on `main`, using what already runs elsewhere. Checked 22 Dec 2026, for [send-60](../issues/send-60/) and [send-61](../issues/send-61/).

## In short

- **Yes, one of ours already makes GitHub releases from `main`.** It is the newsroom, [SGit-AI__Website__Newsroom](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/.github/workflows/deploy-pages.yml).
- **The numbers follow the same scheme in several repositories.** A push to `dev` raises the third number. A push to `main` raises the second and sets the third to 0. The number comes from the tags.
- **The shared action does not fit here as it is.** It needs a version file in a package folder and a `pyproject.toml`, and it makes no release.
- **We recommend tags only, with no commit from CI.** One short workflow does it.

The names minor (third number) and major (second number) come from the [versioning guide](https://github.com/the-cyber-boardroom/sgraph-ai__app__send/blob/dev/library/guides/development/ifd/v1.2.0__ifd__versioning_guide.md).

```
 push to dev     v0.1.4 --> v0.1.5     tag
 merge to main   v0.1.5 --> v0.2.0     tag + GitHub release
 next dev push   v0.2.0 --> v0.2.1     tag
```

## Who does what

| Repository | Raised on `dev` by | Raised on `main` by | Where the number is kept | GitHub release |
|---|---|---|---|---|
| [Send app](https://github.com/the-cyber-boardroom/sgraph-ai__app__send/blob/dev/.github/workflows/ci-pipeline.yml) | CI, shared action | CI, shared action | Tag, `sgraph_ai_app_send/version`, `pyproject.toml`, README badge | No |
| [Newsroom](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/.github/workflows/deploy-pages.yml) | CI, own script | CI, own script | Tag, `version.txt`, the pages | **Yes, on `main`** |
| [send.sgit.ai](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/dev/.github/workflows/deploy-pages.yml) | The agent, by hand; CI adds the tag | Nothing | `tools/version.json`, then a tag | No |
| [Maestro site](https://github.com/SovereignWebsite/Site__Agent__Maestro/blob/dev/.github/workflows/pages.yml) | CI | Nothing | Tag only | No |

We searched the workflows of 18 public repositories in the four organisations. Only the newsroom's creates a release.

## The shared action

Used by the Send app, OSBot-Utils, Issues-FS and others: [git__increment-tag](https://github.com/owasp-sbot/OSBot-GitHub-Actions/blob/dev/.github/actions/git__increment-tag/action.yml).

- **What starts it.** [ci-pipeline__dev.yml](https://github.com/the-cyber-boardroom/sgraph-ai__app__send/blob/dev/.github/workflows/ci-pipeline__dev.yml) runs on a push to `dev` with `release_type: 'minor'`. [ci-pipeline__main.yml](https://github.com/the-cyber-boardroom/sgraph-ai__app__send/blob/dev/.github/workflows/ci-pipeline__main.yml) runs on a push to `main` with `'major'`. Merging a pull request is a push to `main`. Tests run first.
- **How it finds the last number.** It takes the tag on the most recent tagged commit, on any branch:

```
LATEST_TAG=$(git describe --tags $(git rev-list --tags --max-count=1))
```

- **How it raises it.** `NEW_TAG="v$MAJOR.$MINOR.$NEW_PATCH"` for minor, `NEW_TAG="v$MAJOR.$NEW_Z.0"` for major.
- **What it writes.** One commit, "Update release badge and version file", pushed to the branch. Then the tag.
- **What it would do here.** Fail on the first run: with no tags there is nothing to describe, and we have no `pyproject.toml`.

**It has run on `main`.** In the Send app:

| Tag | Made by CI (UTC) | After |
|---|---|---|
| v0.33.0 | 6 Jun 2026, 01:13 | "Merge dev into main" |
| v0.33.69 | 9 Sep 2026, 15:14 | The last `dev` version before the next major |
| v0.34.0 | 12 Oct 2026, 00:24 | "Merge pull request #8" |
| v0.34.1 | 18 Oct 2026, 15:58 | The next push to `dev` |

## The one that makes releases

The newsroom's `release` job does the same sums, then runs this on `main` only:

```
if gh release view "$TAG" >/dev/null 2>&1; then echo "the GitHub Release $TAG already exists"
else gh release create "$TAG" --verify-tag --latest --title "${TITLE:-$TAG}" --notes-file /tmp/notes.md; fi
```

The notes come from a file in the repository, `admin/engineering/releases/<version>.md`.

**Evidence.** CI made and tagged v0.14.0 on `main` on 30 Oct 2026 at 11:07 UTC, four minutes after pull request 4 was merged. **Not confirmed:** we could not open that repository's releases page from this session, so we have seen the code and the tag, not the release itself.

Its [note on why CI owns the number](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/admin/notes/2026-10-27__ci-owns-the-version.md) says agents used to pick it by hand, and two picked the same one twice in a day.

## Loops

A push made with the workflow's own token starts no new run. [GitHub](https://docs.github.com/en/actions/concepts/security/github_token): "events triggered by the GITHUB_TOKEN will not create a new workflow run", with a few exceptions that do not include a push, a tag or a release.

This also means **a new tag or release will not start another workflow**, such as a website build. That has to be a later job in the same workflow.

## Several agents pushing at once

| Repository | What happens |
|---|---|
| Send app | Nothing prevents a clash. If two runs overlap, the second push is refused and that run fails |
| Newsroom | One release at a time, three tries. A push that lands while it waits shares the next number |
| send.sgit.ai | The run fails if the number is already on another commit |

**One trap.** By default GitHub keeps only one waiting run and cancels the older ones, so some pushes would get no number. [`queue: max`](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency) keeps up to 100 waiting. None of the workflows we read uses it.

## What we recommend for Issues__Send

**The tag is the version, and CI makes no commit.** This is what the Maestro site does on `dev`, plus the newsroom's release step.

- Agents push to `dev` all day. A commit from CI after each push would make every agent pull before its next one.
- CI has no key in `rules/roles.json`, so a commit from it would be unsigned.
- `dev` and `main` do not drift apart, because `main` gets no commit of its own.
- The first version is v0.1.0.

```
 on push to dev or main, one at a time
   1. read the highest tag
   2. raise the third number (dev) or the second (main)
   3. tag this commit
   4. on main only: create the GitHub release
```

The draft was run against a local test repository with a stand-in for the release command. It gave the right numbers for pushes, merges, a run started twice and a release that failed the first time. It has not run on GitHub.

## What is missing

1. **The workflow file.** This repository has no workflows yet. Infra looks after them.
2. **Permission.** The job asks for `contents: write`. Check that the organisation allows it here.
3. **A guard on `main`.** A direct push would also make a release. Require a pull request in the branch settings.
4. **The number on the website.** The build has to read it from the tag, in the same workflow.
5. **`release.json`.** Its rule asks for the commit and the GitHub release once released. CI cannot sign that change, so a maintainer adds it afterwards.
6. **Release notes.** The draft lets GitHub write them. To use a folder in `releases/` instead, we first need a product name for this repository.
7. **GitHub-Issues-FS** has its own `VERSION`, 0.1.0. It would need its own tags, or its own repository.
