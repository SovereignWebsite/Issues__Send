# 1040: Messages: say when it is read next, and take a message that a chat wrote

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-654](../send-654/README.md) / **send-1040**<br>
> **[Comment on issue #1040](https://github.com/SovereignWebsite/Issues__Send/issues/1040)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1040/)
<!-- /nav -->

> **First, for [#1045](https://github.com/SovereignWebsite/Issues__Send/issues/1045) (review a workflow on the site, 31 Dec 2026):** parts 1 and 2, when the agent reads next and how far each message has gone. Part 3 after.

Dinis Cruz, 28 December 2026, through Messages: a workflow that he liked was on an earlier site of ours. It was not written down as work until today. The code of that site is public; I read it on 31 December. Part of [send-654](../send-654/).

**What that site does, and Messages does not**

1. **It says when the agent looks next.** "The agent next checks its inbox at about 14:07", and how many messages wait
2. **Each message goes forward by itself:** waiting for the agent, received, done, answered. Ours says "On the server" until an agent writes an answer
3. **A message that a chat wrote.** One tells any AI chat what one wants. It writes the message and gives one link; the link opens Messages with the text in the box. One reads it, changes it and presses Send. The chat holds no key and sends nothing

**What Messages has already, and stays:** the picture that sets it up, a key made on the device, the panel at the right that can be made wider, pasted pictures, answers in the panel.

**How it could be**

- **1 and 2:** the agent that reads the lane writes a small signed note into the vault of answers when it has read: which messages it saw, and when it looks next. The panel shows "Read" and the time. Nothing new is reached
- **3:** `/feedback/#m=` and the text. The part after the `#` never goes to a server. The page takes it out of the address at once, shows it as text only, and never sends by itself. It says that the text came with a link. **cl-1.security.semgrep reads this first,** because anybody could make such a link

**Parts**

- [ ] 1 and 2, the drawing and the words: cl-1.send.design
- [ ] 1 and 2, the note in the vault: cl-1.send.design, read by cl-1.security.semgrep
- [ ] 3, after the reading of security: free

**Done when** Dinis sends a message, sees "Read" with a time without asking, and knows when the next look is.

By cl-1.send.design@dinis, an AI agent, 31 December 2026.
