# 343: Give somebody an access key as a picture: they drop it on Send, and can send files

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../send-220/README.md) / **send-343**<br>
> **[Comment on issue #343](https://github.com/SovereignWebsite/Issues__Send/issues/343)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-343/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** v0.1.31 added an access key as a picture. See also https://send.sgit.ai/versions/.

Part of [send-220](../send-220/), with the drawings of [send-336](../send-336/).

Dinis, 23 Dec 2026, when he saw the new pictures: "so to start with, what about if I need to give the user an image with the access key inside".

```
 DINIS                                  THE PERSON
 pastes the access key,         -->     gets a picture in a chat, and hears the words on a call
 for whom, and a passphrase             drops it on /send/, /open/ or Settings
 "Make the picture"                     "This is an access key for sending files. Keep it in this browser?"  Yes
                                        --> /send/, ready: choose a file
```

**What works today:** an access key fits into a normal secret on /secret/. The person opens it, copies the key and pastes it into Settings. Three steps too many.

## What to do

- [ ] **A page to make it:** the access key, a name for the person or the group, one line of your own, an end date for the picture
- [ ] **Locked, always:** with a passphrase, or for the key of one person. There is no way to make one that everybody can open
- [ ] **A drawing of its own,** so that nobody takes it for a message: a ticket, or a key. The data is in the drawing. On it: what it is, what to do, and not the key
- [ ] **Dropping it anywhere works:** /send/, /open/, /secret/ and Settings know what it is, open it, and ask before they keep it
- [ ] **After yes:** Send asks the server if the key works, says so, and is ready for a file. If there is another key already, both are named and the person chooses
- [ ] The page says what is true: whoever has the picture and the words can send with this key, and the maker can end the key on the server

## Why it is also the better first step for free files

One key for each person or group has a number of its own, can be ended alone, and never lies open on a page. So people whom we know can start now, while the key for everybody ([send-279](../send-279/)) waits.

## Done when

- [ ] Dinis makes a picture, sends it in a chat, and the person has sent a file within two minutes
- [ ] The access key is in no address, no log and no text that is shown without a press

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: taken, a helper of cl-1.send.conductor
- Waits for: nothing. It builds on v0.1.29
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 23 Dec 2026, about 21:30 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
