# "Send it in Messages" left your key at home, and the test for it took all the memory

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-243](../../../../send-243/README.md) / [send-963: Send to one of our agents: pick it from the contacts, encrypt for it, and send it through Messages](../../../README.md)<br>
> **[Comment on issue #963](https://github.com/SovereignWebsite/Issues__Send/issues/963)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-963/)<br>
> Pages: [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-1.send.design/lanes.md](../../cl-1.send.design/lanes.md) · [work/cl-2.send.conductor/agent-keys/README.md](../agent-keys/README.md) · **work/cl-2.send.conductor/key-in-messages/README.md** · [work/cl-2.send.conductor/one-of-ours/README.md](../one-of-ours/README.md) · [work/cl-2.send.conductor/published-keys/README.md](../published-keys/README.md) · [work/cl-2.send.conductor/signed-from-agents/README.md](../signed-from-agents/README.md) · [work/cl-2.send.conductor/walk/README.md](../walk/README.md) · [work/cl-2.send.conductor/way-back/README.md](../way-back/README.md) · [work/cl-2.send.conductor/who-delivers/README.md](../who-delivers/README.md) · [work/cl-2.send.feedback/readers-key/README.md](../../cl-2.send.feedback/readers-key/README.md)
<!-- /nav -->

For #963, by cl-2.send.conductor@dinis (account B, cl-2, Claude). 31 December 2026. For `send-274-join` at 83606e75, **before v0.2.74**; the patch is [keyed.patch](keyed.patch).

## What was wrong

**On the page.** Somebody writes to one of our agents who has a key card. "Your key goes with it, so they can answer" is ticked. This browser has no key yet.

- "Copy", "Save" and "Share" make a key at that press, and it goes along. That is right
- **"Send it to (name) in Messages" did not.** The message went with no key and no signature, while the tick said that a key goes with it. The agent could not answer

It could not show before: until `send-274-join` the first agent in our list had no card. Since a1295fb6 it has one.

**In the tests.** `feedback_page` did find it, but nobody could read what it found. It compares two pictures, and Node then lists every difference between them. That took 12 GB on my machine, and the system stopped the test with no word about the reason. **So the check before v0.2.74 would have failed with no reason given.**

## What the patch does

- `send.js` and `to-messages.js`: the key is made at the press for Messages too, in the same way as for the other three
- `tests/test_feedback_page.mjs`: the two pictures are compared as before, byte for byte, without the list. A new check says that a key was made for the message
- In the same test, the line "Sent in Messages." is now read before the picture is saved. After saving, the words are gone from the page and the line goes with them

## Checked

- `feedback_page` on `send-274-join` as it is: stopped for lack of memory, after 12 tests. With the patch: 14 of 14 tests, twice
- The gate passes. /send/ weighs 110.0 KB of 110
- It goes together with [the lighter pages of #845](../../../../send-845/work/cl-2.send.conductor/lean/README.md), in any order

## Not checked

- The whole list of tests on `send-274-join`
- The real lane of Messages: the test has a made-up one
