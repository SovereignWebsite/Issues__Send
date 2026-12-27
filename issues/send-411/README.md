# 411: After the swap, a conversation: messages back and forth, with no server of ours

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-240](../send-240/README.md) / **send-411**<br>
> **[Comment on issue #411](https://github.com/SovereignWebsite/Issues__Send/issues/411)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-411/)
<!-- /nav -->

> **Closed on 27 December 2026.** **An idea, kept.** An idea, kept: wanted, and nobody does it now; the folder and its links stay, and it can be opened again (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/515](https://github.com/SovereignWebsite/Issues__Send/issues/515).

> Dinis, 24 Dec 2026: "from that moment on, they should be able to almost have a chat, right? [...] If they have Google Drive, or if they have SGSend [...] how can we make that process almost seamlessly? In fact, how can we even almost allowing a messenger style messages to occur, not in real time, I guess maybe we do a refresh"

It comes after [send-410](../send-410/), the swap of the keys. On **Contacts** one presses a person, and there is the conversation: what you sent, what came, and a box to write or drop something in.

## Three ways to carry it, the same page for all

| | How | What each one needs | How it feels |
|---|---|---|---|
| **1. By picture** | Copy or drag it into any chat. Drop the answer on the page, and it lands in the right conversation | nothing | by hand, one drag for each message |
| **2. By Google Drive** | **Each writes in their own Drive,** in one encrypted file for that person, which can be read with its address. The other one's page looks for new messages | a Google account to write. **None to read** | like email: open the page, or press Refresh |
| **3. By a mailbox at Send** | A box where anybody with the address can put something in, and only the owner takes it out and opens it | somebody pays for the box: an access key | the same, and it works for agents too |

**Way 2 is the new idea.** It uses only what we have: Send writes files into the person's own Drive, and reads a shared one with no sign-in. The address of the file goes into the key card, so it is swapped with the keys. There is no server of ours, and we see nothing.

**Way 3 is there in parts:** our counting works like that already, and [pki.sgit.ai](https://pki.sgit.ai/) has a format for such an inbox.

## To try first, before we promise it

- [ ] Way 2 with two real Google accounts: how soon does the other one see a new message, and how often may a page look before Google says stop?
- [ ] What Google sees: that a file changed, when, how large, and from which internet address it is read. It does not see who the two are to each other from the content, and never the text
- [ ] The history on a second device, with [send-74](../send-74/)

## Rules

- **It is not a messenger like Signal, and does not say so.** The key stays the same, so whoever gets hold of it later can read the old messages too. The page says that
- Every message is signed, has a number and says for whom it is. A missing, doubled or old one is shown
- Nothing is marked as read for the other side without their yes
- The history stays on the device, or in the person's own Drive. We never have it

## Done when

- [ ] Two people swap keys and send ten messages and two files back and forth, on one page, by way 1
- [ ] The same by way 2, with nobody dragging anything after the swap
- [ ] An agent takes part, by the same rules
- [ ] Security has read it

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: cl-1.send.dev for way 1, a helper for the try of way 2
- Waits for: [send-410](../send-410/), and [send-74](../send-74/) for the history
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 24 Dec 2026, about 17:30 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
