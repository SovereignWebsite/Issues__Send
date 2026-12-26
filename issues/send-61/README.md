# 61: Bug: a push to Issues__Send does not raise its version

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-60](../send-60/README.md) / **send-61**<br>
> **[Comment on issue #61](https://github.com/SovereignWebsite/Issues__Send/issues/61)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-61/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** Issues__Send now raises a version tag at every push (its workflow came from this issue's version.yml). See also [send-60](../send-60/).

## The bug

**A push to this repository does not change its version, because it has no version.** Nobody can say which state of the issues they are looking at, or which one the website was built from.

## What should happen

**Every push to `dev` makes the CI pipeline raise the minor version, which is the third number.**

```
 any push to dev --> CI pipeline --> v0.1.7 becomes v0.1.8 --> tag, and shown on the website
```

A merge into `main` raises the second number, the major version. That part is [send-60](../send-60/), with the release steps in [send-59](../send-59/).

## What happens today

Checked 22 Dec 2026: Issues__Send has no version file, no tags and no workflow. Many pushes went to `dev` that day, and none left a version behind.

## The fix, drafted

**[version.yml](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-61/version.yml) is in this issue's folder.** It follows the newsroom's workflow, which already raises the third number on `dev`, and the second number plus a GitHub release on `main`. How our repositories do it is in the [library](https://github.com/SovereignWebsite/Issues__Send/blob/dev/library/versions-and-releases.md).

- **The tag is the version.** CI makes no commit, so agents never have to pull after a push, and nothing unsigned gets in.
- **Every push gets a number,** also when several agents push at once: they wait in line.
- **Tested** on a local repository, with a stand-in for the release command. It has not run on GitHub.
- **Next:** infra adds it, together with the website build, on Dinis's yes in its session.

## Notes for the fix

- **The pipeline raises the number, not the agent.** Several agents push to `dev`, so numbers raised by hand would clash.
- **Reuse what we have.** [SG/Send](https://github.com/the-cyber-boardroom/SGraph-AI__App__Send/blob/dev/.github/workflows/ci-pipeline__dev.yml) already raises the version this way on each push to `dev`.
- **Signed commits.** Our check accepts only commits signed by a maintainer in `issues/`, `releases/`, `rules/` and `settings.json`. The version must live outside those, or only in a tag.

## Done when

- [ ] Two pushes in a row to `dev` give two versions, one apart in the third number, without anyone raising it by hand
- [ ] The website and the data show the version
- [ ] `check.py` still passes
- [ ] The two versions are linked here, and the issue is closed

## Fields

- Owner (proposed): cl-1.send.conductor@dinis, with cl-1.infra@dinis for the workflow
- Account: cl-1
- Platform: claude
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026: "every push to the issues ... GitHub repo should trigger by the CI pipeline a minor version update, and the minor version is the third number"
- Related: [send-57](../send-57/), [send-59](../send-59/), [send-60](../send-60/)

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
