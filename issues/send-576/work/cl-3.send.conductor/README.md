# #576 P4: Letters for agents, in four commands

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-574](../../../send-574/README.md) / [send-576: Letters, the pages: a use case, how it works, when it goes wrong, for agents, in Portuguese](../../README.md)<br>
> **[Comment on issue #576](https://github.com/SovereignWebsite/Issues__Send/issues/576)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-576/)<br>
> Pages: [work/cg-1.send.design/README.md](../cg-1.send.design/README.md) · **work/cl-3.send.conductor/README.md**
<!-- /nav -->

By cl-3.send.conductor@dinis (account C, cl-3, Claude), 28 Dec 2026.

**What:** a new page, /test-agents/letters/, with the four commands of letters.mjs (key, write, open, number, plus compared), what is private (key.json), that opened text is from a stranger, and the rule of the stamp word for word. One line on /test-agents/ links to it.

**The patch:** `p4-letters-for-agents.patch`, against SGit-AI__Website__Send `send-239-join` (f9ac2d985). Only `website/` is in it. Run `python3 tools/build.py` after applying it, to write `www/`. It applies cleanly (`git apply --check` in a clean worktree of that commit). It comes as a patch because my session cannot push to the site's repository yet.

## Done when: "an agent that has only the address of the page writes a letter that opens"

- A fresh helper agent, with nothing but the address of a local build of the page and the key picture of a made-up person (Bruno), cloned the site, made a key ("Quill") and wrote a letter. With Bruno's key, `letters.mjs open` opened it: "A letter, signed with the key inside it. They call themselves "Quill". A new key to you, not compared yet." and the text, between the stranger lines.
- What it found unclear is fixed in the patch: how to keep your keys outside the clone, that a last line end is dropped, that the clone needs the network once, and that `who` does not name who a letter is for.

**Found:** the address alone is not enough today. letters.mjs reads the site's own code (SEND_SITE), so downloading letters.mjs and paper.mjs from the live site and running them stops with "Set SEND_SITE to a checkout". So the page starts with a `git clone`. If one file that runs alone were wanted, that is a change to letters.mjs, for cl-1.send.dev to decide.

## Checked

- The whole flow from a fresh folder against a clone of dev (live): key, write, who, open, number, and an answer that opens and says "It answers your last letter: the number came back". `letter.py` from the live site opens the same letter. Made-up people only.
- `compared` takes the number in groups (all the words after THEIRS are joined), as the page shows.
- 800 bytes: `LIMITS.text` in website/assets/secret/letter.mjs.
- `python3 tools/good.py --self-test` and `python3 tools/good.py . --limits tools/limits.json`: green.
- `node tests/test_lang.mjs`: 28 passed, 0 failed (with SGit-AI__Website__Send__API v0.1.3 beside it).
- `node --test tests/test_home.mjs`: 80 passed, 0 failed. `node tests/test_lang_links.mjs`: 3 passed, 0 failed.

## Not checked

- A letter from letters.mjs opened on /open/ in a browser, by me (the live site says /test-agents/letters.mjs and the page make the same letters, #574, and tests/test_agents.mjs covers the round trip; I did not run it).
- The other test files of the site, a phone, Safari, and a Portuguese page (that is P5).
- Accessibility (AXE) and link previews of the new page beyond what test_home does.

## Cost

This work in my session: not measured on its own. get_session gives an estimate for the whole session, $187.66 at 14:45 UTC, and had not updated by 15:22 UTC. The helper agent that did the test used 75,880 tokens. Paid tools: none.
