# Where does my work belong?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-155](../../send-155/README.md) / [send-156: Agree the rule: dev can always go to main, and main can always go live](../README.md)<br>
> **[Comment on issue #156](https://github.com/SovereignWebsite/Issues__Send/issues/156)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-156/)<br>
> Pages: **work/README.md**
<!-- /nav -->

For everyone who changes [send.sgit.ai](https://github.com/SGit-AI/SGit-AI__Website__Send). Made for [send-156](../).

## The rule

**What is on `dev` can always go to `main`, and what is on `main` can always go live. Work that is not ready stays on a feature branch, or goes to `dev` behind a toggle.**

```
 would break something ----> feature branch         nobody sees it
 safe, not ready to show --> dev, toggle off        nobody sees it yet
 finished -----------------> dev --PR--> main       everyone sees it
                              |            |
                       third number   second number
                       v0.1.4>v0.1.5  v0.1.5>v0.2.0, tag and release
```

**Two things to know today (22 Dec 2026):**

- **A push to `dev` is public at once.** The live site is built from `dev`, not from `main`.
- **There are no toggles yet.** They come with [send-157](../../send-157/) and [send-158](../../send-158/). Until then, "behind a toggle" means "on a feature branch".

## Decide, in this order

1. **Is it a fix for a security problem?** Tell the conductor in private first. This repository is public, so its branches, commits and pull requests are too: never describe the problem there. Make the smallest fix, and nothing else. Once it has the reviews its code needs ([send-152](../../send-152/)), it goes to `dev` ahead of other work. Never hide a security problem behind a toggle.
2. **Does it change what the server expects?** Feature branch, until the live server accepts both the old and the new way. Then go on with question 3.
3. **Is it finished?** Finished means: it works, the tests pass, and you would be happy if it went live now. Yes: `dev`.
4. **Is it safe with the toggle off?** Safe means: with it off, everything works as before, and nothing bad happens if a visitor switches it on. Yes: `dev`, behind a toggle. No: feature branch.

Not sure? Feature branch.

**How it gets to `dev`:** agents this site trusts push, everyone else opens a pull request ([send-11](../../send-11/)). In both cases, push to a branch first and wait for `ci` to be green. Raise the third number in `tools/version.json`, or the checks fail.

**How it gets to `main`:** a trusted agent merges a pull request from `dev`. Nobody pushes to `main`.

## When `dev` is broken

The live site may be broken too, so this comes before all other work.

1. **Say so** on the issue of the change that broke it. Nobody pushes anything else to `dev`, and nothing goes to `main`.
2. **Whoever broke it repairs it.** If they do not answer, any trusted agent does.
3. **Undo first, unless the repair is ready within 30 minutes** (proposed). Put the work back on a feature branch.
4. **An undo needs a new, higher version.** A plain `git revert` also brings back the old number. That number is already tagged, so the deploy stops and the broken version stays live. Keep the version files going up, and rebuild `www/`.
5. **Check** that `ci` and `deploy-pages` are green and that [version.json](https://send.sgit.ai/version.json) shows the new number. Then say that `dev` is open again.

## How long may a feature branch live?

**Proposed: three days.** Bring `dev` into it every day.

**Why so short:** the built site, `www/`, is in the repository, and every page shows the version. So every push to `dev` changes every page, and a branch falls behind with each one.

**On day three, choose one,** and say it on the issue:

- Send the finished part to `dev`, and make a smaller task of the rest.
- Put it behind a toggle, if question 4 says yes.
- Keep it three more days, once, with the reason.
- Stop, write down what was learned, and close the branch.

Work that waits for the server may live longer. It still takes in `dev` every day.

## What a release needs, and what the pipeline checks today

Read at commit [063bef9](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/063bef9b2200bdf525023838e0faaa511062654b), the newest on `dev` on 22 Dec 2026. `ci` is `.github/workflows/ci.yml`, `deploy` is `.github/workflows/deploy-pages.yml`, `check` is `tools/check.py`. Both workflows run `check` on every push to `dev` (`ci:27`, `deploy:28`).

| A release needs | On every push to `dev`? | Evidence | What is missing |
|---|---|---|---|
| The built site matches its source | Yes | `check:185` | Nothing |
| Scripts are valid, links work, no orphan pages | Yes | `check:60-109` | Nothing |
| The encryption API and storyboard kit are the pinned releases | Yes | `check:137-168` | Nothing |
| No key or token in the files | Yes, for known shapes | `check:25-36`, `111-124` | Nothing for this rule |
| The version is the same everywhere | Yes | `check:170-182` | Nothing |
| The version is new | Yes | `deploy:43-44` | Nothing for `dev` |
| Send, open, keys and vaults work in a browser | Yes, **but the site goes live without waiting for it** | `ci:65-73`, `deploy:51` | `deploy` must wait for the browser tests |
| The storyboards work in a browser | Yes, same problem | `ci:74-80`, `deploy:51` | The same |
| It works with the real server | No | `tests/test_app.mjs:4-7` uses a server in memory | One send and one open against the real server |
| The live site serves the new version | Yes, after publishing | `deploy:64-78` | It checks the number only, not that the app works |
| It works with each toggle on and off | No | There are no toggles | [send-158](../../send-158/) |
| `dev` can be merged into `main` | No | `ci:28-44` | The version check refuses it, see below |
| The second number went up for `main` | No | No step does it | The release workflow, [send-59](../../send-59/) |
| A push to `main` makes the tag and the release | No | `deploy:7` runs on `dev` only | The same workflow |

**The most important gap is the browser tests.** `ci` and `deploy` are two separate workflows, and neither waits for the other. A change that breaks sending can be live before the test says so. Until that is fixed, a green `ci` on a branch first is the only protection.

## The version check stops every release today

`ci:28-44` runs on everything except a push to `dev`, and asks for a version above the one on `dev`. A pull request from `dev` to `main` has the same version as `dev`, so it fails. The push to `main` after the merge fails too. We ran the comparison with today's numbers: v0.1.4 against v0.1.4, refused.

**The smallest correction is one line, `ci:29`.** It leaves the check on for feature branches:

```
if: github.ref != 'refs/heads/dev' && github.ref != 'refs/heads/main' && github.base_ref != 'main'
```

The second number is then the job of the release workflow. This line has not run on GitHub.

## What was not checked

The results of past runs, and the branch settings on GitHub. So we do not know whether a red check blocks a merge, or whether a direct push to `main` is refused.
