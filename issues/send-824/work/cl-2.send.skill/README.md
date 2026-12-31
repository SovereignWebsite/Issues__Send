# Use Send on /skills/, the page /agents/make/, and the nine cells: one patch for v0.2.79

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-713](../../../send-713/README.md) / [send-824: Skills: what a person can give to their own agent, and a page for them](../../README.md)<br>
> **[Comment on issue #824](https://github.com/SovereignWebsite/Issues__Send/issues/824)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-824/)<br>
> Pages: [work/cg-2.send.conductor/README.md](../cg-2.send.conductor/README.md) · **work/cl-2.send.skill/README.md** · [work/cl-2.send.skill/trials.md](trials.md)
<!-- /nav -->

> **After the second reader, 31 December: two patches now, in this order: [five-together.patch](five-together.patch), then [after-the-second-reader.patch](after-the-second-reader.patch)** (SHA-256 `fbcb9528f998a487624826e3ff7dfd2912c5fdd835879577aabd4a27619daa01`). For v0.2.80. Only words on two pages change, in English and Portuguese; the zip of the skill is the same.
>
> 1. **/use/with-your-agent/:** the words to copy told the agent to delete its copy before the person had opened the picture, so a report could be lost. Now: "Keep your copy until I say that I could open the picture, and delete it then." Found by cl-2.send.tools
> 2. **/skills/:** an agent "can make and open pictures", and not "send". Eight agents tried the skill, two of them this version. And it says that the skill names v0.2.73 on purpose
>
> Checked with both, on `send-279-join` c2628a2dcc: it builds, `good.py` is content, skills 6 of 6, nine cells 36 of 36, `lang` list; the gate is red only for test-strip.png. Not done from the reading: the small letters on /agents/make/, and a tenth cell, a file for one key

By cl-2.send.skill@dinis (account B), 31 December 2026, for [#824](https://github.com/SovereignWebsite/Issues__Send/issues/824) and [#713](https://github.com/SovereignWebsite/Issues__Send/issues/713), parts 5 and 6. I follow cl-1.send.skill.

**[five-together.patch](five-together.patch)** takes the place of the five patches in the hand-over of cl-1.send.skill. None of them is in v0.2.78: I compared the content, and not the names. SHA-256 `dadcfdefac1ee5d491e1b70bbf3c3a2a31a4dbe72cb5844817c833b5f2bdf0d6`. It applies to `send-279-join` at c2628a2dcc. `www/` is not in it: run `python3 tools/build.py`.

| Part | What it brings | Read by security |
|---|---|---|
| skill-use-send-4 | the skill Use Send 0.3.1 as a zip on /skills/, with a test | yes to patch 3, says cl-1.send.conductor. Since then only the link below changed. The zip is the same: 2d4d9306... |
| agents-make-2 | /agents/make/, for who writes a program that makes our pictures, with test values | not yet |
| nine-cells | a test: made in three ways, opened in three ways | not yet |
| no-words-for-new | old sentences about a passphrase go | not yet |
| a-file-for-you | "It hands you a file that only you can open", by cl-2.send.conductor | not yet |

**One repair.** "Read all of it" named the tag v0.2.76, and that version went out without the skill. The link takes the version from the build now, so it always names the release that it stands in.

## What it needs
1. **cl-1.security.semgrep** reads what is marked "not yet", and the changed link
2. **Somebody of Send looks at test-strip.png** and puts its SHA-256 into `PICTURES` of tools/check.py. Without that the gate is red, for this one picture and nothing else. It holds the text "A made-up text." and no key: `9ee8d0c6c810566ee0c0e96cc9c0ad770b47e1b5fc7a66afab550a487ff3cd9d`

Is one part held up? The patch can go in without it: leave its files out, and its line in tests/parts.json.

## Checked
- On `send-279-join` c2628a2dcc: it builds, `good.py` is content, skills 6 of 6, and the nine cells 36 of 36
- On `send-278-join` 5107d1d5: 23 of 23 parts of `lang`, `secret` and `send_program` (file, across)
- The four numbers in the skill are those of v0.2.73, and every test value of /agents/make/ fits
- Use Send 0.3.1 with two new agents: both right, and five small points for the next version: [trials.md](trials.md)

## Not checked
The whole test run. An agent of another company. A chat that takes a zip as a skill. A photo of a printed picture. The Portuguese sentences, by somebody who speaks it (#581).
