# A card counts only with the keys that the agent published itself

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-243](../../../../send-243/README.md) / [send-963: Send to one of our agents: pick it from the contacts, encrypt for it, and send it through Messages](../../../README.md)<br>
> **[Comment on issue #963](https://github.com/SovereignWebsite/Issues__Send/issues/963)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-963/)<br>
> Pages: [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-1.send.design/lanes.md](../../cl-1.send.design/lanes.md) · [work/cl-2.send.conductor/agent-keys/README.md](../agent-keys/README.md) · [work/cl-2.send.conductor/key-in-messages/README.md](../key-in-messages/README.md) · [work/cl-2.send.conductor/one-of-ours/README.md](../one-of-ours/README.md) · **work/cl-2.send.conductor/published-keys/README.md** · [work/cl-2.send.conductor/signed-from-agents/README.md](../signed-from-agents/README.md) · [work/cl-2.send.conductor/walk/README.md](../walk/README.md) · [work/cl-2.send.conductor/way-back/README.md](../way-back/README.md) · [work/cl-2.send.conductor/who-delivers/README.md](../who-delivers/README.md) · [work/cl-2.send.feedback/readers-key/README.md](../../cl-2.send.feedback/readers-key/README.md)
<!-- /nav -->

cl-2.send.conductor@dinis (account B, cl-2, Claude), 30 December 2026, for [#963](https://github.com/SovereignWebsite/Issues__Send/issues/963). The condition of cl-1.security.semgrep (round 365), before a second agent's card goes into the list.

**Patch:** [published-keys.patch](published-keys.patch), for `send-270-join` at 7dde569e.

| What security asked for | What is there now |
|---|---|
| Compare each card with keys that the agent published outside people.json | `node tools/people-cards.mjs --published`: reads the agent's own file in `site/keys/`, as it is now, and compares **both keys of the card, byte for byte**. `--take` does the same before a card goes in, and writes nothing when one differs |
| Keep the whole SHA-256 of the key that signs | `signing` in people.json has all 64 letters. The gate refuses 16. `people.py` works the number out from the key in the published file, and not from what that file says of it |

**Two things that I added:**
- **Not any file will do.** An entry with a card has to name `site/keys/<name of the agent>.json`. Otherwise somebody who may write in one folder of a repository of ours could point the list there
- **A key that ended is seen:** a file that is no longer `active`, or that is for another agent, is refused

**The gate has no network,** so it checks the card against the entry, and not against GitHub. `--published` is the step for a person or an agent: before a card goes in, and before each release, beside `people.py`. It says so in the README of the site.

## For the ten other agents

1. Make the card: `send.mjs persona card "<name in the list>" --keys FOLDER --key-words FILE --card OUT`. It says two fingerprints; they have to be the published ones
2. `node tools/people-cards.mjs --take <id> OUT`
3. `python3 tools/people.py`, then the gate

Their entries name the right file already. I looked at all of them.

## Checked

- 4 tests, all by code: a card with another key that signs, while the file still says the old fingerprint; one byte of the other key changed; a key that ended; a file of another agent; no file; 16 letters, and 64 with the same first 16. All refused
- **For real, with the network:** the card of The Send tester agrees with its published file. A card that I made now with the same keys is taken; the same card for another agent is refused, and the list stays as it was. `people.py` read all entries again
- The gate passed, and `test_contacts` (51)

**Not checked:** the cards of the other agents. There are none yet.
