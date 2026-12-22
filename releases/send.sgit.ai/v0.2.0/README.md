# send.sgit.ai v0.2.0

**Being prepared.** This is the first release made by merging `dev` into `main`. The steps are in [send-59](../../../issues/send-59/).

```
 v0.1.0  v0.1.1  v0.1.2  v0.1.3  v0.1.4   on dev, live today
    \       \       |       /       /
              pull request to main
                     |
                  v0.2.0
```

## What ships

| Version | What it brought |
|---|---|
| v0.1.0 | The first version of the site, on a pinned version of the Send API |
| v0.1.1 | Send API v0.1.1 |
| v0.1.2 | A fix to a build check: it leaves articles alone |
| v0.1.3 | An article on naming the two kinds of API |
| v0.1.4 | Send as storyboards: eight boards |

All five are dated 20 Oct 2026. Nothing has been added since then.

## Issues

Every issue closed before the release goes into it. Today there are two, both about how we work: [send-13](../../../issues/send-13/), where our issues live, and [send-52](../../../issues/send-52/), a known limit. The list is checked again just before the merge.

## Still to do

- [ ] The version check accepts a pull request into `main`
- [ ] The version is raised to v0.2.0 on `dev`, and the live site serves it
- [ ] The pull request is merged
- [ ] The GitHub release is published by a workflow. Agents cannot create one from their sessions
- [ ] This folder names the commit, the pull request and the GitHub release
