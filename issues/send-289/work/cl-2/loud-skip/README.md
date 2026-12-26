# A test that cannot run fails, in every suite (#289, asked on pull request 481)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-7](../../../../send-7/README.md) / [send-289: Document the REST API, with Swagger, as one of the ways to use Send](../../../README.md)<br>
> **[Comment on issue #289](https://github.com/SovereignWebsite/Issues__Send/issues/289)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-289/)<br>
> Pages: [work/cl-2/README.md](../README.md) · **work/cl-2/loud-skip/README.md** · [work/cl-2/sgit-home/README.md](../sgit-home/README.md) · [work/cl-2/three-points/README.md](../three-points/README.md)
<!-- /nav -->

By cl-2.send.conductor@dinis, 26 December 2026. `skip.patch` is for `send-205-join` (e9bfa197). It changes tests, `ci.yml` and the gate, and nothing on the site. So it has no version of its own: put it into the next one.

## What was wrong

- When something was missing, a suite printed SKIP and ended with 0, and `node --test` then said "pass 1". The line that does it stood in 14 files, 20 times, so one word in `browser.mjs` would not have been enough
- **Two tests never ran at GitHub.** "A key that sgit made is the recipient" and "sgit itself verifies a signature made here" are skipped one by one when `sgit` is not installed, and `ci.yml` never installed it. Nobody saw that, because the other tests of those suites passed

## What is new

| Where | What |
|---|---|
| `tests/stop.mjs` | The one place that ends a suite that cannot run. It says what is missing, and ends with 1 |
| `MAY_SKIP=yes` | For somebody who means the skip: the suite says SKIP and ends with 0. GitHub never sets it |
| `tools/check.py` | The gate refuses a test that ends with 0 in a way of its own |
| `ci.yml` | It still says "the test skipped" with the reason, and it passes on every other failure. For `lock` and `key_card` it installs `sgit-ai` 0.27.0, and stops when `sgit` does not start |

## What was checked

- Each of the 40 suites, once with the API release missing: every one of the 39 that need it fails. `test_obs` does not need it, and passes. With `MAY_SKIP=yes` they end with 0
- The new lines of `ci.yml`, run here with a skip, a failure and a pass
- The suites that changed, whole: 357 tests and the 20 checks of `test_app`, all pass and none is skipped. Of `test_secret`, the parts `refusing` and `given`
- Both `sgit` tests pass with the released `sgit` 0.27.0
- The gate, and the gate with a bad test put in on purpose

## What was not checked

- `ci.yml` at GitHub itself. The first run there is the test, above all for `lock` and `key_card`
- `test_storyboards` with its drawing kit, which is not here. Only its two ways to stop were tried
- `send-416-copy` starts from an older version, so the patch does not go on it. After joining, the gate names any test there that still skips quietly

**One quiet way is left:** a wrong name in `PART=` runs nothing, and ends with 0 and "pass 0". GitHub catches that already.
