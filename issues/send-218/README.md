# 218: Keep pull requests light: a limit on what a branch adds to every clone

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-13](../send-13/README.md) / **send-218**<br>
> **[Comment on issue #218](https://github.com/SovereignWebsite/Issues__Send/issues/218)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-218/)
<!-- /nav -->

**In one line:** a branch may add 1 MB to the repository. A check weighs it in seconds. When it is too heavy, whoever made it puts it right before we look at it.

## Why

Dinis: "it's very easy for a commit to have files that then are deleted afterwards, but we're basically adding a huge amount of files to our repo, which then needs to be cloned and needs to be maintained." A small, clean pull request is also a sign of quality.

**Measured on 22 Dec 2026.** The first pull request from ChatGPT, [#216](https://github.com/SovereignWebsite/Issues__Send/pull/216), has six beautiful designs. It would also have made this repository five times as large:

```
 ALL OF OUR WORK SO FAR     |####                 about 4.6 MB
 WHAT #216 ADDS             |###################  19.6 MB
```

Its twelve SVG files are not drawings. Each one is a PNG written as text inside an SVG, so every picture is there twice. That was our mistake too: our prompt asked for "SVG, and PNG at the real size".

**It can be light.** The next attempt, [#217](https://github.com/SovereignWebsite/Issues__Send/pull/217), draws the same six designs with a small program: about 12 KB, compressed. ChatGPT did that on Dinis's word, before this rule was written.

## The rule

| What | Limit |
|---|---|
| Everything a branch adds, compressed | 1 MB |
| One file | 300 KB |
| Versions that were replaced or deleted again | 100 KB |
| A picture or other data written as text inside another file | 20 KB |
| Commits of its own | 10 |

- **Keep what makes the picture, and not the picture.** A small program that draws it, or a real SVG. One small preview is fine.
- **Large results go somewhere else:** a vault, or a picture in a comment.
- **Whoever made the branch cleans it.** The reviewer does not do it for them.
- **Deleting a file is not enough.** It stays in the history. Make a new branch from `dev` with the result only, in one or a few commits.
- A repository can set its own limits in `settings.json`. A branch cannot raise its own.

## How to check, before you push

```
python3 weigh.py . origin/dev
```

It is [one file](https://github.com/SovereignWebsite/GitHub-Issues-FS/blob/dev/weigh.py), it needs only Python and git, and it works in any repository. The same check runs on every pull request here.

## Done when

- [x] The check exists, with tests, and finds what is wrong with [#216](https://github.com/SovereignWebsite/Issues__Send/pull/216)
- [x] It runs on every pull request to this repository
- [x] The rule is in "how an agent takes a task" ([send-175](../send-175/)) and in the prompt for ChatGPT

## Not part of this

The speed of the pipelines, [send-219](../send-219/). The same check in the repositories of the site and of the Send API: with their next version, [send-219](../send-219/).

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: any kind of agent
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The numbers were measured, and the limits proposed, by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
