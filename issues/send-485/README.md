# 485: Your Send: one place for your files, your secrets, your keys and what you used, on every device

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../send-62/README.md) / **send-485**<br>
> **[Comment on issue #485](https://github.com/SovereignWebsite/Issues__Send/issues/485)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-485/)
<!-- /nav -->

> **Overtaken in part, 28 Dec 2026:** the Keys line (passkeys, devices, the way back) no longer holds. An identity has keys from its first second, can have several, and can leave as one file. See [PRINCIPLES.md](https://github.com/SovereignWebsite/Issues__Send/blob/dev/PRINCIPLES.md) and [#605](https://github.com/SovereignWebsite/Issues__Send/issues/605).

> Dinis, 26 Dec 2026: "an area I would like us to focus next is on the user area and the files and passkey management since we have a place to save them (each with different levels of security and usability). Basically we need for a way of the user to be able to login and manage all its files, secrets and usage (across devices)"

## Today

The pieces are there, each on a page of its own and in one browser only: [What you sent](https://send.sgit.ai/sent/), [Keys](https://send.sgit.ai/keys/), [Contacts](https://send.sgit.ai/contacts/), access keys in Settings, and "Drive connected". Somebody with a phone and a computer has two of everything, and neither knows of the other.

## The picture

```
 SIGN IN ---->  YOUR SEND
                 Files      what you sent, where it is, who opened it, stop it, send it again
                 Secrets    what you chose to keep
                 People     your contacts, and who has your key
                 Keys       your key, your passkeys, your devices, the way back
                 Use        your Drive, your access keys, what is left of each
```

## An application with no back end

> Dinis, 26 Dec 2026: "we're creating an application, a new type of application, which is fundamentally with no back end"

```
 LOGIN                          A PLACE TO KEEP THINGS       WHAT ONE DOES WITH IT
 just this browser  ---+        this browser                 files: sent, received, kept
 (one press, short)    |        Google Drive                 secrets, people, keys
                       +----->  (hidden folder, files) ----> videos ([send-513](../send-513/))
 with Google        ---+        a vault                      later: other applications, the CRM
 (every device)                 one or several at once
```

Everything private is encrypted before it goes to any of the three places. Send is the first application on these parts, and not the last.

## Where it is kept: the person chooses

| Level | Where | What opens it | On other devices | If the device is lost |
|---|---|---|---|---|
| 0. Nothing kept | nowhere | - | - | nothing to lose |
| 1. This browser, as today | this browser | nothing: whoever uses the browser | no | all is lost, but for a backup |
| 2. This browser, with a lock | this browser, encrypted | a passkey, or six words | no | all is lost, but for a backup |
| 3. **Your own Google Drive** | a hidden folder of Send in your Drive, encrypted | a passkey, or six words | **yes** | sign in on another device |
| 4. A Send vault | our server, encrypted | a passkey, or six words | **yes** | the same, with no Google |

**Level 3 is the one that we lead people to,** and nobody has to take a level: sending and opening ask for nothing, as today.

**One rule for all:** Google and we only ever hold something that we cannot read. And nothing is locked without a second way to open it.

## Tasks

They are below this one. Beside them, already there: signing in on the home page ([#407](https://github.com/SovereignWebsite/Issues__Send/issues/407)), keys and history in Drive ([#74](https://github.com/SovereignWebsite/Issues__Send/issues/74)), contacts in Drive ([#242](https://github.com/SovereignWebsite/Issues__Send/issues/242)), a key ring that a passkey opens ([#30](https://github.com/SovereignWebsite/Issues__Send/issues/30)).

## Done when

- [ ] Somebody sends a file on their phone, and stops it on their computer
- [ ] Somebody loses their phone, and has everything again on a new one in two minutes, with no help from us
- [ ] A synthetic user has done both, and we have the time that it took
- [ ] Nobody who only sends or opens a file sees a question about it

## Fields

- Owner: nobody yet
- Who should take it: cl-1.send.conductor keeps it
- Waits for: the choice below
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 26 Dec 2026, about 10:48 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
