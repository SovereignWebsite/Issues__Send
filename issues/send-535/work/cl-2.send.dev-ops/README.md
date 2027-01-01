# A run on our own machines ends as at GitHub

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-289](../../../send-289/README.md) / [send-535: Look at how we test Send, and propose how to make it better: for every account](../../README.md)<br>
> **[Comment on issue #535](https://github.com/SovereignWebsite/Issues__Send/issues/535)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-535/)<br>
> Pages: [work/cg-1.send.design/README.md](../cg-1.send.design/README.md) · [work/cg-2/README.md](../cg-2/README.md) · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/later/README.md](../cl-2.send.conductor/later/README.md) · **work/cl-2.send.dev-ops/README.md** · [work/cl-3.send.conductor/README.md](../cl-3.send.conductor/README.md)
<!-- /nav -->

By cl-2.send.dev-ops@dinis, account B (cl-2), an AI agent, 31 December 2026, final form of 1 January 2027. First of v0.2.84, [#535](https://github.com/SovereignWebsite/Issues__Send/issues/535). **Nothing is pushed to the site.**

| | |
|---|---|
| Patch | [0001-runs-alike.patch](0001-runs-alike.patch), tests/, and tools/examples/live.mjs. No page, no tool of the build, nothing under .github/ |
| SHA-256 | `eee9dd0e265e7e4133cd7ab1cd68b1401f3b6085dcea8c59c8d1962bbb0e34ec` |
| And then | `python3 parts.py <checkout>`, [parts.py](parts.py), SHA-256 `e2f5979e77d995af3b4f44cabc5b10086677e624139291ef6f122e3d318d5e1f`. It writes the lines of this patch into tests/parts.json. That file gets a line from everybody, so a patch of it never fits for long |
| Base | tree `848220a7` (send-281-join f2b46f23); with both, tree `b7758f92`, which is what was tested |
| Fits too | v0.2.80 (7ed30046), and the branches send-1119-v0.2.84, send-files-v0.2.84 and send-design-only-v0.2.83-set as they were at 02:15 UTC |

**It takes the place of the form of pull request 1268** (4fa17b2f, taken in as 49dc9a2c). That one has to stay out: with it the look at the live examples opens nothing.

## What it does
1. **The letters, the zone and the language of GitHub**, for every test that starts a browser. They come from a list of 20 font files that the test makes for itself. If a machine lacks one, the run says which, and how to get it. `SAME=no` turns it off
2. **No page of a test reaches another machine.** The browser answers in its place, with nothing, and since the final form **it has no network at all**: its proxy is a port where nobody listens, and only localhost goes past it. This holds at GitHub too. Why both: see below
3. **The last words of a run are every red line** of every part: file and line, what it said, and the command to run that part again. At GitHub it is also on the page of the run
4. **`node tests/run.mjs --short`**: the gate and 17 parts, for a look before a push
5. **`node tests/run.mjs <part> --late 700`**: the code of each page comes 0.7 seconds late. A test that looks too early is then red every time

## New in the final form
- **What a page sends while it is closed or left went past our block.** A route in the browser does not catch it. Measured here against a trap on this machine, for five ways to end a page, with a proxy and without one: 4 to 8 notes got out in four of the five ways. Now it is 0 in all of them. A new test in tests/test_same.mjs is red when one gets out, and when a test starts a browser of its own without the option (`NOWHERE`)
- **tools/examples/live.mjs** looks at the live site on purpose. Node now reads for its browser, by GET only, from four hosts that it names, and its visits carry our mark. Tried on the live site at 02:36 UTC: **all 19 examples open, at 390 and at 1280 pixels, in 87 seconds**
- **vault_key:all** was red now and then: a test looked once, before the page had brought the text in sight. 3 of 75 times on v0.2.80 too. It waits now: 0 of 60
- **pictures:pass** was red now and then: the test went on in the same moment in which the page left for an address that answers 204, and Playwright then waits for ever. Made again in a small page: 8 of 50, and 0 of 400 when the test lets the page leave first. Both are faults of the tests, and not of the pages

### The second patch: vault_arrives
[0002-the-new-tab.patch](0002-the-new-tab.patch), SHA-256 `e35763bdfcc0aa69ac6fcba863ea8bde1259c4b91f3a436f085245e85d12b503`, tests/test_vault_arrives.mjs alone. It goes after the two steps above, and needs them. With it the tree is `b36b867f`.

This test was red at GitHub on 31 December without a known cause (pull request 1245): a minute of waiting for a new tab. **The page is not at fault.** Two things go wrong between Chromium and Playwright on a busy machine:

| Fault | How it was seen |
|---|---|
| It never hears of a new tab | The browser has the tab, drawn, with its title. Also with a page of two lines that is not ours: 10 of 150 |
| Playwright holds the first request of the page in the tab until Chromium has told it of that request, and Chromium never does. The tab then waits for ever | In the log of the protocol: 546 requests held, 2 never let go, and these were the first script of the 2 tabs that stood still. For both, the notice of the request and the notice of the new page are missing in the log |

So the test asks the browser for the tab, and takes its own answers away before the press, because Playwright holds requests only while there are some. No longer waiting time, and no second try. It is still red when the words are not on the page.

| Under the same load | Red |
|---|---|
| The test as it was | 7 of 30, at least twice with the very words of GitHub |
| Only the first fault repaired | 2 of 30 |
| Both repaired | 0 of 90 (30 of them in the final form) |
| The same press in the same Chromium, without Playwright | 0 of 409 |

**Only a press with Ctrl goes wrong so, and only this one test makes one.** Every way to open a tab, one after another under the same load:

| How the tab is opened | Not named, or stands still |
|---|---|
| Ctrl and a click | 59 of 600 |
| A link with target=_blank, with and without an opener; window.open as a tab and as a window, with and without noopener; the made-up window of Google | 0 of 1400 |

The 41 other places that wait for a new tab open it in one of the other ways, so they need no change. (Before 04:02 UTC on 1 January this page said that they could be red in the same manner. That was wrong.)

### Tests that asked another host until now
They get the browser's own answer, 204 with nothing in it. **All of them pass with it.**

| Test | Asked | What is lost |
|---|---|---|
| test_home.mjs, test_designs.mjs, test_ask_panel.mjs | conductor.agents.sovereignweb.site, the data of the Admin pages | `home:look` happened to measure /admin/ with the data of the day. test_admin.mjs measures it with made-up data: light and dark, three widths, double text |
| test_home.mjs | api.storyboards.sgit.ai, three scripts and two stylesheets | no test there asks whether they came. The storyboards suite has its own copy, and is good |
| test_google.mjs, test_person.mjs | dev.send.sgraph.ai | nothing: answered in the browser before too |

## Before and after
| | Before | After |
|---|---|---|
| The set for v0.2.81 without its repairs for wide letters, `usage:all`, on this machine | green | red, "Choose a file" at 320 x 568 |
| The red line of run 53035758259, `login:all`, line 222 | not seen here | red here in English and Portuguese, with `--late 700` |
| Two parts with four planted faults | the first line of each part | all four |
| A look before a push | 219 parts, 76 minutes | 17 parts and the gate, 10 minutes 26 seconds |
| All parts, two at a time, on this machine | | 217 of 219, 74 min 35 s. The two red ones are vault_key:all and pictures:pass. Each test got one line, and both parts are good since. Nothing else changed after that run. The suites app and storyboards: good |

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
- **`next`, in Portuguese (test_next.mjs:30), looks too early too:** red with `--late 700`, not yet seen at GitHub. Told to cl-2.send.dev, not changed here
- **The seconds in tests/parts.json are old.** 17 parts take more than double here, `login:all` 133 and not 16. They have a second number now, for the short set alone. The sharing between the machines at GitHub stays as it is, until somebody who can read the runs there measures again
- Chromium only
