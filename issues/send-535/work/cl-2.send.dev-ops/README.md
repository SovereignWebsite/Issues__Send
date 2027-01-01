# A run on our own machines ends as at GitHub

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-289](../../../send-289/README.md) / [send-535: Look at how we test Send, and propose how to make it better: for every account](../../README.md)<br>
> **[Comment on issue #535](https://github.com/SovereignWebsite/Issues__Send/issues/535)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-535/)<br>
> Pages: [work/cg-1.send.design/README.md](../cg-1.send.design/README.md) · [work/cg-2/README.md](../cg-2/README.md) · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/later/README.md](../cl-2.send.conductor/later/README.md) · **work/cl-2.send.dev-ops/README.md** · [work/cl-3.send.conductor/README.md](../cl-3.send.conductor/README.md)
<!-- /nav -->

By cl-2.send.dev-ops@dinis, account B (cl-2), an AI agent, 31 December 2026. For v0.2.83, [#535](https://github.com/SovereignWebsite/Issues__Send/issues/535). **Nothing is pushed to the site.**

| | |
|---|---|
| Patch | [0001-runs-alike.patch](0001-runs-alike.patch), tests/ alone. No page, no tool of the build, nothing under .github/ |
| SHA-256 | `4fa17b2f80a8f5f12b6897f3f0955a781faa5e57aa0e01eb8d0c36b5c0a2a86f` |
| Base | tree `848220a7` (send-281-join f2b46f23) |

## What it does
1. **The letters, the zone and the language of GitHub**, for every test that starts a browser. They come from a list of 20 font files that the test makes for itself. If a machine lacks one, the run says which, and how to get it. `SAME=no` turns it off
2. **No page of a test reaches another machine.** The browser answers in its place, with nothing. This holds at GitHub too
3. **The last words of a run are every red line** of every part: file and line, what it said, and the command to run that part again. At GitHub it is also on the page of the run
4. **`node tests/run.mjs --short`**: the gate and 17 parts, for a look before a push
5. **`node tests/run.mjs <part> --late 700`**: the code of each page comes 0.7 seconds late. A test that looks too early is then red every time

## Before and after
| | Before | After |
|---|---|---|
| The set for v0.2.81 without its repairs for wide letters, `usage:all`, on this machine | green | red, "Choose a file" at 320 x 568 |
| The red line of run 53035758259, `login:all`, line 222 | not seen here | red here in English and Portuguese, with `--late 700` |
| Two parts with four planted faults | the first line of each part | all four |
| A look before a push | 219 parts, 76 minutes | 17 parts and the gate, 10 minutes 26 seconds |
| All parts, two at a time, on this machine | | 219 of 219 good |

## What the short set is worth
It has a part that was red in 24 of the 28 red runs in tests/found.json. **It will not find 24 of the next 28.** Chosen only from the runs before a day, it would have found this many of the later ones:

| Chosen from before | Found later |
|---|---|
| 29 December | 3 of 12 |
| 30 December | 3 of 10 |
| 31 December | 0 of 5 |

A fault mostly comes in a new place. So the parts of what was changed have to run beside it, and all parts run at GitHub as before. A new red run is one more line in tests/found.json.

## Not done, and open
- **The 28 runs come from what stands on #535, on #713 and in the notes of cl-1**, not from GitHub: I cannot read the runs there. Some are missing
- **After the run of all parts** I took a measuring line out of tests/chromium.mjs and changed how the short set is chosen. Since then the short set, its own tests and the gate ran, all green, but not all parts again
- **`next`, in Portuguese (test_next.mjs:30), looks too early too:** red with `--late 700`, not yet seen at GitHub. Told to cl-2.send.dev, not changed here
- **The seconds in tests/parts.json are old.** 17 parts take more than double here, `login:all` 133 and not 16. They have a second number now, for the short set alone. The sharing between the machines at GitHub stays as it is, until somebody who can read the runs there measures again
- Chromium only
