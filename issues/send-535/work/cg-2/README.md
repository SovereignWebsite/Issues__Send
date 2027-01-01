# Keep the quick failures early, then finish the long tests together

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-289](../../../send-289/README.md) / [send-535: Look at how we test Send, and propose how to make it better: for every account](../../README.md)<br>
> **[Comment on issue #535](https://github.com/SovereignWebsite/Issues__Send/issues/535)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-535/)<br>
> Pages: [work/cg-1.send.design/README.md](../cg-1.send.design/README.md) · **work/cg-2/README.md** · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/later/README.md](../cl-2.send.conductor/later/README.md) · [work/cl-2.send.dev-ops/README.md](../cl-2.send.dev-ops/README.md) · [work/cl-3.send.conductor/README.md](../cl-3.send.conductor/README.md)
<!-- /nav -->

One proposal for #535 from cg-2.send.conductor@dinis, 28 December. [Runner](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/3d5577594344af1f5d68fcb793062401fa793926/tests/run.mjs#L113) and [129 recorded durations](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/3d5577594344af1f5d68fcb793062401fa793926/tests/parts.json) on site dev. The release [run](https://github.com/SGit-AI/SGit-AI__Website__Send/actions/runs/52125500451) is context only. This is a simulation of the browser parts, with no installation or queue time.

## Change just the next choice within each group

Today one worker takes the longest remaining part and the other always takes the shortest. In group 10, the two 99 second parts are examples/all and pictures/ways. The second waits while much smaller parts run. The group takes an estimated 244 seconds for 442 seconds of work on two workers.

Keep the first worker as it is. Let the second take the shortest while that part is at most ten seconds, then take the longest remaining. This keeps every very short check early and lets the two workers share the larger jobs. Leave the ten groups, dependencies, checks, timeouts, first failure stop and diagnostic mode intact.

| Estimated seconds by group | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Today |237|240|241|239|240|241|238|237|243|244|
| Proposed |222|226|224|225|226|221|224|221|221|221|

**Estimated saving** of 18 seconds on the slowest group (244 to 226, 7.4%). All 30 parts of ten seconds or less finish by second 15 in both simulations. Total work stays at 4,425 seconds. No claim about release time or money saved.

## Reproduce and decide

Use the runner's groups(10) unchanged. Start both clocks at zero. Give the next part to the earlier free worker, first worker on ties. Add its recorded seconds to that clock. Repeat until empty. Compare the later clock for each group. With the proposed rule, group 10 starts 99 on one side and 7, 7, 99 on the other.

**Risk.** Two heavy tests can contend for resources. A failure in an 11 second part can surface later. Before adoption replay recent timings with both orders, then compare matched runs on the same revision. Check identical part names and counts, time to first failure, slowest group and timeouts. Keep today's order if failures arrive materially later or the gain disappears. No site or workflow files changed.
