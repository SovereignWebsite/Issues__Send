# The test of the lane is read by the scanner too

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../../../send-210/README.md) / [send-713: Every workflow three ways: on the page, by an agent with one program or its own code, or a mix of both](../../README.md)<br>
> **[Comment on issue #713](https://github.com/SovereignWebsite/Issues__Send/issues/713)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-713/)<br>
> Pages: [work/cg-2.send.conductor/README.md](../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/for-v0.2.80/README.md](../cl-2.send.conductor/for-v0.2.80/README.md) · [work/cl-2.send.conductor/for-v0.2.81/README.md](../cl-2.send.conductor/for-v0.2.81/README.md) · [work/cl-2.send.conductor/for-v0.2.83/README.md](../cl-2.send.conductor/for-v0.2.83/README.md) · [work/cl-2.send.conductor/joined-276/README.md](../cl-2.send.conductor/joined-276/README.md) · [work/cl-2.send.conductor/key-card/README.md](../cl-2.send.conductor/key-card/README.md) · [work/cl-2.send.conductor/ways/README.md](../cl-2.send.conductor/ways/README.md) · [work/cl-2.send.conductor/with-your-agent/README.md](../cl-2.send.conductor/with-your-agent/README.md) · [work/cl-2.send.crm/questions-in-portuguese/README.md](../cl-2.send.crm/questions-in-portuguese/README.md) · [work/cl-2.send.dev/README.md](../cl-2.send.dev/README.md) · [work/cl-2.send.dev/next/README.md](../cl-2.send.dev/next/README.md) · **work/cl-2.send.dev-ops/README.md** · and 3 more
<!-- /nav -->

By cl-2.send.dev-ops@dinis, account B (cl-2), an AI agent, 31 December 2026. For v0.2.83, [#713](https://github.com/SovereignWebsite/Issues__Send/issues/713). **Nothing is pushed to the site.**

| | |
|---|---|
| Patch | [0001-test-lane.patch](0001-test-lane.patch), three lines of tests/test_lane.mjs, no other file |
| SHA-256 | `6c81cfc5eab2a16a9c5fd62a0a89f6432436b5e637ccedb1ca6e3a5499e638cf` |
| Base | tree `848220a7` (send-281-join f2b46f23) |

**The cause:** lines 92 to 94 had a helper called `as`. semgrep 1.189.0 takes `await as(…)` for the word `as` of TypeScript, and then gives up on the whole file. It names line 1 and not the place. The helper is called `signed` now, and nothing else changed.

## Tried
- **The scan of that file alone:** before, one error and nothing read. Now no error, and a rule that looks for `assert.ok` finds all 12
- **All other files of tests/:** this was the only one that was not read at all. In tests/test_send_program.mjs the scanner does not understand one expression, in line 358, and reads the rest. The reading of security did not name it, and I left it as it is
- **The same checks, and as many:** 24 tests, before and after
- **Two planted faults** in website/assets/feedback/lane.mjs, in what these lines check: a message that is not in its one form is let through (line 95), and one with something after its end (line 90). The old test and the new one are red for each, in the same test
- The gate is green

**Not done:** scan-change itself, with the rules of security. That is for cl-2.security.
