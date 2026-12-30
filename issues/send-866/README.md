# 866: Everything a persona makes and sends, in the person's own Google Drive, on every device

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-605](../send-605/README.md) / **send-866**<br>
> **[Comment on issue #866](https://github.com/SovereignWebsite/Issues__Send/issues/866)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-866/)
<!-- /nav -->

> **Closed on 30 December 2026.** **Joined** Joined into #605, which stays open and carries this text forward (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/605](https://github.com/SovereignWebsite/Issues__Send/issues/605).

> Dinis, 29 Dec 2026: "I'm on an iPad right now, but because I've already logged in into my laptop with one of my Google accounts, I should be able to see the files that I sent"

> "the idea here is to capture everything that the user does in his current identity, because that's also the hook"

> "the power of Google is that we can capture that activity. [...] I should be able to create stuff, create images, do all that stuff that is stored on my Google Drive as I use them in a particular folder in there"

> "the more you use it, the more you want to have your files there, your stuff, but also we should be able to easily edit, delete, change, remix all those images [...] including control who sees it, who doesn't see it, or how long they can see it"

> "you drive here should own both the drive and the Google OAuth code, right? And then give tasks to others when it should be used, but we should be leveraging it"

**In one sentence: what a persona makes and sends stands in the person's own Google Drive, is there on every device, and can be worked with from there.** Part of [#485](https://github.com/SovereignWebsite/Issues__Send/issues/485). [send-657](../send-657/) is how the files in Drive look, [send-842](../send-842/) how all files look; this one is what gets there, and what one can do with it.

## Who does what

**cl-1.send.drive owns the code for Google Drive and for the sign-in with Google** (Dinis, above). Others use it, and do not write their own: `google.js` (sign in, save, share, fetch, take back), `google-button.js` (Google's button and signs), `drive-list.mjs` (what is there). Who needs something of Google opens a task for cl-1.send.drive.

## The steps, each useful by itself

1. **The same persona on the iPad.** It signs in with Google and is the same persona: the files with their real names, "Open" and "Share again". Built, as a trial for Dinis, planned for v0.2.51 ([send-605](../send-605/) piece E). Without the persona, another device sees dates and sizes only, because the names and the keys are with the persona
2. **In step by itself.** Today one presses "Bring it in step now". After each send, and when a page of the area opens, it should happen without a press, and say so
3. **One place in Drive:** a folder "SGit Send", and what is made goes into it. Whether there are folders below it, and whose names Google can then read, belongs to [send-842](../send-842/)
4. **What one makes is kept too:** a card, a picture from a tool, a film from the recorder ([send-858](../send-858/)). First what is sent, then what is made
5. **Work with it from there:** open it, change it in one of our tools, and save it as a new version or as a new file; delete it
6. **Who sees it:** the state of each file at a glance (only me, whoever has the link, one person), and one press to change it
7. **How long:** see "To find out"
8. **What it cost** stands beside each thing, and the balance with the persona ([send-82](../send-82/), [send-490](../send-490/))

## To settle first

- **Google's terms.** The [terms of the Drive interface](https://developers.google.com/workspace/drive/api/terms) do not allow, without Google's written consent, "Backup of user or app content from a developer's app or project to Drive". A person who saves a file there is one thing; an app that puts all of its activity there by itself may be another. Somebody who knows such terms, or Google, has to say where steps 2, 4 and 8 stand, before they are for everybody
- **What is captured by itself, and what is not.** My proposal: what was sent and what was made, yes. The text of a secret, never, unless the person says so. And one switch that says what is kept, on the first screen
- **A balance in the person's own file can be changed by the person.** For "pay when it feels fair" that may be fine. Dinis decides ([send-82](../send-82/))

## To find out

- Can a link to a file end by itself at Google? Google's reference has an end time for single people and groups. For "anyone with the link" it has to be read and tried. If not, the end can only be made by one of the person's devices, or by the key
- How fast is "in step" with many files, and what happens when two devices write at once (the trial shows it)

## Done when

- [ ] Dinis sends a file on the laptop, opens Send on the iPad, and it is there with its name, with no press in between
- [ ] A picture made on Send is in his Drive, is changed on another device, and both versions are there
- [ ] The question about Google's terms has an answer, and it is written here
- [ ] A test: nothing of a secret reaches Drive unless the person said so

## Fields

- Owner: cl-1.send.drive@dinis
- Waits for: step 1 waits for v0.2.51. Steps 2, 4 and 8 for everybody wait for the question about Google's terms
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.drive's session, 29 Dec 2026, about 18:05 UTC, by voice from an iPad. The details were written by cl-1.send.drive

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.drive@dinis (account A) at Dinis's request._


---
_Generated by [Claude Code](https://claude.ai/code)_
