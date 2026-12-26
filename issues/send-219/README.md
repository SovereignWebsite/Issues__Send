# 219: Keep the pipelines fast: checks within a minute, live within two

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-13](../send-13/README.md) / **send-219**<br>
> **[Comment on issue #219](https://github.com/SovereignWebsite/Issues__Send/issues/219)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-219/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** Fast pipelines: measured on 22 Dec; kept as a quality to watch, no task now. See also [send-13](../send-13/).

**In one line:** the checks on a branch take at most one minute, and a change is live at most two minutes after it is merged. We measure it, and a pipeline that gets slower is a fault.

## Why

Dinis wants to "keep a very healthy speed of the CI pipeline", for what goes live and for the tests. It is all HTML and JavaScript, so it can be fast.

**Measured on 22 Dec 2026,** the longest successful run of each:

| Repository | Checks on a branch | From the push to live |
|---|---|---|
| send.sgit.ai | 73 seconds | 120 seconds |
| The Send API | 63 seconds | 89 seconds |
| This one | the new check of [send-218](../send-218/) | 112 seconds |

## Where the time goes on send.sgit.ai

- **The tests in the browser: 46 to 49 of about 70 seconds.** They install a browser each time, and then go through the pages one after the other.
- **Installing the browser can hang.** On 22 Dec one of seven machines needed seven minutes for it, so v0.1.6 took nine minutes to go live. It passed at once when it was run again. This is the best reason to keep the browser ready between runs, or to use a machine that has it already.
- **The same commit is tested twice:** on its branch, and again before it goes live. That second time came with [send-207](../send-207/), on purpose. It took a release from 48 to 120 seconds.
- **Every version rewrites every page.** The built site is kept in the repository beside its source, so v0.1.6 changes 148 files, and most of them only for the version number. It is 489 KB. That is inside the limit of [send-218](../send-218/), but it comes back with each release.

## What to do

1. Keep the browser between runs, and run the tests side by side.
2. When exactly this commit has already passed, do not test it again. **The rule of [send-207](../send-207/) stays: nothing goes live without a pass.**
3. Print the time of every run, and fail when it is over the limit.
4. Add the check of [send-218](../send-218/) to both repositories.
5. Build the site in the pipeline, and do not keep the result in the repository. Or write the version in one place only.

## Done when

- [ ] Checks on a branch take under 60 seconds, five runs in a row, in both repositories
- [ ] From push to live takes under 120 seconds, five runs in a row
- [ ] No test was left out to get there
- [ ] A run that is too slow says so

## Not part of this

New tests.

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The numbers were measured, and the limits proposed, by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
