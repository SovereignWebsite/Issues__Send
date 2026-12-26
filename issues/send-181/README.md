# 181: Give a secret an end date, and refuse to open it after that

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../send-164/README.md) / **send-181**<br>
> **[Comment on issue #181](https://github.com/SovereignWebsite/Issues__Send/issues/181)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-181/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** Every picture carries an end date and the page ends the picture after it (v0.1.14, v0.1.25, v0.1.31). See also https://send.sgit.ai/versions/.

Part of [send-164](../send-164/), which explains the idea.

## What to do

The sender chooses until when the secret can be read, such as one hour, one day or seven days. After that, our page refuses to open the picture and says why. It works with and without a passphrase, and with a public key.

## How strong it is

| | Who refuses after the date | Can somebody get round it? |
|---|---|---|
| **Now, with nothing kept** | Our page | Yes, with other software or by changing the clock of their device. It stops the ordinary case: an old picture that turns up in a chat |
| **Later, with the SG/Send service** | The server | Not with a copy of the link. The server no longer gives the file |

**It is a help, and not a lock.** Dinis: a page that refuses "is already better than not refusing". The page says that in plain words, and tells the sender to change the password too if it matters.

## Where to start

- Send does this for files today: 1, 7 or 30 days, or never, and a limit on the number of downloads. The server refuses after that. Use the same words and the same choices.
- **The date is part of what the encryption protects,** [send-177](../send-177/). Then nobody can change it in the picture without the picture failing to open.
- The date can be read before opening. So the page can say "this ended on Tuesday" before it asks for a passphrase. The date is also shown to everyone who has the picture. Say whether that is a problem.
- Use the time in UTC, and show it in the person's own time.
- **A limit on the number of times it is opened needs a server.** With nothing kept, nobody can count. Leave room for it in the label.

## Done when

- [ ] A picture past its date does not open on our page, and the page says when it ended and what to do: ask the sender for a new one
- [ ] A changed date makes the picture fail to open, and a test proves it
- [ ] The sender sees one sentence on what the date does and does not do
- [ ] The same field is ready for a server to enforce, and it is written down how

## To decide

- [ ] What is chosen at the start? Proposed: 7 days

## Not part of this

The server side.

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: [send-177](../send-177/), [send-169](../send-169/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
