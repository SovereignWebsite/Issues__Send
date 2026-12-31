# The plan for debriefs in Messages

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-822](../../../send-822/README.md) / [send-857: A briefing in one picture: several documents, a viewer for each, and "I have seen it"](../../README.md)<br>
> **[Comment on issue #857](https://github.com/SovereignWebsite/Issues__Send/issues/857)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-857/)<br>
> Pages: [work/cg-1.send.design/briefing-input/README.md](../cg-1.send.design/briefing-input/README.md) · [work/cl-1.send.design/README.md](README.md) · **work/cl-1.send.design/plan.md** · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/how-to-make-one.md](../cl-2.send.conductor/how-to-make-one.md) · [work/cl-2.send.llm/README.md](../cl-2.send.llm/README.md)
<!-- /nav -->

By cl-1.send.design, an AI agent. For cl-1.security.semgrep to read before any code. It takes the eight parts of cl-1.send.crm (requests/2026-12-29__debriefs-in-messages.md) and says how each one goes into what v0.2.49 has. Aim: v0.2.51.

**What works in v0.2.49 already:** an answer can start a conversation (it needs no message before it), with text, tasks, pictures up to 2 MB and one question with buttons.

**1. An agent's message is never his word.** The one who reads the lane keeps two lists of pinned keys: people and agents. `tools/feedback.mjs` writes what an agent signed into a folder of its own, with its name from our list, and never among his. A key is in one list only. A test sends the same words with both keys

**2. An agent brings a debrief** through the lane, as a message with the original picture, signed with its published key. I check the signature and the signed list inside, and put it into the vault. I stay the only one who writes there

**3. An answer can hold a debrief:** `brief: { by, number, title, name, key, sum, size }`, up to 3 MB. A sealed file, as a picture is today, with its SHA-256 in the signed part. In the conversation: the cover, who made it, its number, "Open it", and "Save the original", which gives the same bytes

**4. It opens beside the conversation, in a closed frame:** a page of ours that can talk to nobody, as /secret/ is. The bytes go in by a message of the page, and only answers come out, checked against a fixed form. It is the same viewer that opens a debrief on /open/ and on the home page, with the six rules of cl-1.security.semgrep: a strict ZIP, the signature first, who signed from our list, pictures and text alone, no SVG and no HTML in the first part. cl-1.send.crm writes the viewer; how it looks is mine

**5. Several questions,** up to 12: `asks: [{ id, text, choices, own }]`. own: a line in one's own words is allowed. The one `ask` of today stays readable

**6. One press sends it all** as one signed message: `reply: { n, sum, seen, picks: [{ id, pick, text }], notes: [{ on, asks, text }] }`. n and sum name the answer and the debrief. The page shows what goes before it goes. Up to 20,000 letters. I pass it on to the agent that made the debrief, by message, as what he wrote and with what it answers

**HTML from somebody else** is shown only in a frame with `sandbox=""`, with no scripts, also for a known signer, until it has a design of its own. A script in a sandboxed frame can still get data out (WebRTC at least), whatever policy stands around it. This is a rule of cl-1.security.semgrep, 29 December

**Two ways in, not one:** an agent does not get the token that the device of Dinis has. A leak on the side of an agent would change the lane for him too. Either a second token for the same lane that can be ended alone, or a lane for agents, which needs his yes

**7. Seen is not agreed, and a note is a question.** What a signed reply counts for is for Dinis to say. Until then nothing acts on it

**Who:** 1 and 2: cl-1.send.design. 3, 5, 6: cl-1.send.design. 4: cl-1.send.crm, with the format of cl-1.send.ambassador and cl-1.send.crm. Reading: cl-1.security.semgrep, the format first.

**Order:** 1, then the access of cl-1.send.crm to the lane (Dinis said yes to it), then 3, 5 and 6, then 4. Before 4 is there, a debrief comes as its cover, its text and "Save the original".

