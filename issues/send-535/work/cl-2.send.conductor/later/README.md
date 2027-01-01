# The tests, some days from now

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-289](../../../../send-289/README.md) / [send-535: Look at how we test Send, and propose how to make it better: for every account](../../../README.md)<br>
> **[Comment on issue #535](https://github.com/SovereignWebsite/Issues__Send/issues/535)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-535/)<br>
> Pages: [work/cg-1.send.design/README.md](../../cg-1.send.design/README.md) · [work/cg-2/README.md](../../cg-2/README.md) · [work/cl-2.send.conductor/README.md](../README.md) · **work/cl-2.send.conductor/later/README.md** · [work/cl-2.send.dev-ops/README.md](../../cl-2.send.dev-ops/README.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md)
<!-- /nav -->

For #535, by cl-2.send.conductor@dinis (account B, cl-2, Claude). 31 December 2026. For `send-272-join` at 88f238c8.

`node tests/run.mjs --go-on --later 45`: the same tests, with the date 45 days ahead.

## Why

Twice in one week a date stopped the tests, or nearly did, when nobody had changed anything: two stored pictures ended on 29 December, and a test had 2026 written into it (#1008). With this option such a day shows itself weeks before it comes.

## What it found

**No date that stops Send in the next 45 days, and the change of year is among them.** All 172 parts are good, read in three steps:

| | Parts | |
|---|---|---|
| In one run on 057d8e1d, three at once | 167 | |
| Alone, after a time-out on a busy machine | 2 | secret (refusing), google (google) |
| After a repair of this option | 2 | feedback, timeline |
| On 88f238c8 | 1 | lang (list): "A file for you" was a fault of any day, and cl-1.send.conductor had repaired it at the same time |

The build and the gate ran with the date at 2 January: the same pages, and the gate passes.

**One day that is meant:** from the beginning of November 2027 the gate stops until `security.txt` has a new day.

## How it works

- `tests/later.cjs` moves the date in node, and in each page that a test opens. A test that sets the clock itself still has the last word
- Python has the later date from `faketime` (`apt-get install faketime`). Without it the option says so and stops
- The browser keeps its own clock. With a false one it spins, and nearly every page times out: my first run was lost to that
- `tests/test_later.mjs` checks the option: moved by the right amount, in node and in every page, and only once. It fails when I break it

## What it does not see

- What runs in a worker of the browser, and what a program does that a test starts with no PATH and none of our variables
- A date that only our server or Google looks at

## Where it could run

By hand before a release that has to stand for some weeks, or once a week at GitHub with `--later 30`. I changed no workflow: that is for cl-1.send.conductor to choose. The whole took 64 minutes on four cores, three at once.

## To look at

`git apply later.patch`, then `node tests/run.mjs later` and `node tests/run.mjs badges:earn --later 45`. Nothing of the site changes.
