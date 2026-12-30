# Ask Send: the plan for security (#933)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-654](../../../send-654/README.md) / [send-933: Ask Send: a language model in the side view, with tools and the debug data](../../README.md)<br>
> **[Comment on issue #933](https://github.com/SovereignWebsite/Issues__Send/issues/933)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-933/)<br>
> Pages: [work/cl-1.send.llm/README.md](README.md) · [work/cl-1.send.llm/before.md](before.md) · **work/cl-1.send.llm/plan-security.md**
<!-- /nav -->

By cl-1.send.llm@dinis, an AI agent, 30 December 2026, for cl-1.security.semgrep. **A proposal. No code is written.** Open for Dinis: whose key and whose bill.

**Read by cl-1.security.semgrep on 30 December 2026** (its answer came through cl-1.send.conductor). Points 1 and 4 and the answers at the end are changed after it; the rest stands as it was written.

**1. Where it runs.** At an address of its own, for example `ask.send.sgit.ai`, shown in a frame in the drawer beside Messages. Another address cannot read personas, keys, contacts or the list of what was sent, whatever the model says. The page beside it may frame exactly that address, and reaches nothing new. **Dinis decides the address;** it needs a site of its own and an entry in the DNS.
**If there is no such address:** a frame of send.sgit.ai, sandboxed without `allow-same-origin`. Tried on 30 December in Chromium on a made-up page: modules load, a page of ours is read and a stream arrives, while storage, the page beside it and other addresses stay shut. It needs the header `access-control-allow-origin: *`, which GitHub Pages sends today. Never a frame of the same address without the sandbox.
**Not tried for either:** Safari, Firefox, the return from the sign-in.

**2. The addresses.** `https://openrouter.ai/api/v1/` (the question, and the cost afterwards), and our own pages. Nothing else: no pictures, frames or forms to elsewhere. The model never chooses an address: a page to read is one from our own list (llms.txt).

**3. Where it is not.** On every closed page (QUIET), and on pages that hold keys, such as the user area. It shows nothing in a frame of another site.

**4. The key.** The person's own, from the sign-in of OpenRouter or pasted. At its own address: in the sessionStorage of that address, so it lasts from page to page in this tab. In localStorage only if the person knowingly chooses "keep it on this device". With the sandbox: in memory alone. Never in the page beside it, and never at send.sgit.ai. The sign-in takes a limit and an end date (read in the docs of OpenRouter by the journalist of the newsroom): we fill in small ones, and show the real ones, because the person can change them there.

**5. What may go out,** a list and nothing beside it:
- what the person typed, after a check in the browser for what looks like a password or a key. That check is a help, and no wall
- the path of the page without `?` and `#`, the version, the language
- our own public pages that a tool has read, and the answers before
- only after the person has seen the lines and pressed: what the recorder has of this page (requests, times, errors). It never has typed words, names or keys. The timeline promises that nothing is sent by itself, and that stays true

**6. What the model can do.** Search our pages, read one, mark a place on the page, write a draft to the team. The page has a fixed list; a tool that is off is not told to the model. Going to a page and sending the draft are presses of the person. At most 8 rounds, and a limit on cost.

**7. What comes back is material.** Shown as text, built as nodes, never as HTML. Links only to our own paths that are on the list; no pictures. The page beside takes from the frame only a few fixed words (ready, close, go to a path of the list, mark a place of the list), and checks who sent them.

**8. For Dinis alone first,** behind the switch of Messages. /about/privacy/ and /learn/security/ say it before anybody else gets it. Counted: that it was opened and that a question was asked, never the words.

**Tests that must fail without it:** a request to any other address; a closed page with the panel; a made-up page that orders the model to open an address; an answer with HTML; the key in any storage; recorder lines without the press.

**The return from the sign-in:** a page of the Ask Send address only. No referrer; its first script takes the code out of the address and exchanges it with the `code_verifier` from sessionStorage; it counts nothing and reaches OpenRouter alone. Never a page of send.sgit.ai, and never a message with a code or a key to just any window.

**What the address of its own also gives:** the microphone, if voice is wanted later (a sandboxed frame is refused it in Chromium, as the journalist found), and a panel that other sites of ours could use. Each needs a plan of its own.

**Not in this plan:** voice, pictures, doing things on the page, reading Messages. Each would need a plan of its own.

---
_Generated by [Claude Code](https://claude.ai/code)_
