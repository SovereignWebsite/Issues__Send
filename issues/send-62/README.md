# 62: Four ways to use Send: this tab, this device, Google, and the SG/Send service

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../send-1/README.md) / **send-62**<br>
> **[Comment on issue #62](https://github.com/SovereignWebsite/Issues__Send/issues/62)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-62/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Overtaken by [send-485](../send-485/).** The four modes became Your Send: two ways in and three places to keep things. See also [send-508](../send-508/).

## The idea

**One site, four ways to use it.** They differ in what is kept, where, and what a person needs. In all four, the file or secret is encrypted in the browser first.

From Dinis, by voice, 22 Dec 2026: the website supports several operating models, each with its own properties and requirements, and a feature set that is "enabled or disabled depending on which mode the user is in". There should also be "a nice product page showing that".

![Send, one site with four ways to use it: this tab, this device, Google and the SG/Send service, with what is kept, what you need and how the file gets there](images/four-modes.png)

```
 1 THIS TAB        nothing is stored       refresh, and it is gone      needs nothing
 2 THIS DEVICE     kept in the browser     survives a restart           needs a computer you trust
 3 GOOGLE          kept in your own Drive  the same on every device     needs a Google account
 4 SG/SEND SERVICE the file is with us     up to 10 GB, and vaults      needs an access key
```

## What each mode can do

This is the plan, not what works today. It becomes the data file in [send-63](../send-63/).

| Feature | 1. This tab | 2. This device | 3. Google | 4. SG/Send service |
|---|---|---|---|---|
| Encrypt and open in the browser | yes | yes | yes | yes |
| Survives a refresh | no | yes | yes | yes |
| A list of what was sent | no | yes | yes | yes |
| The same keys and list on another device | no | no | yes | if they are kept in Google |
| Send a secret with no server | yes | yes | yes | yes |
| Send a file as a link | no: save it and pass it on | no: save it and pass it on | yes, from your Drive | yes, from our storage |
| Share with one named person | no | no | yes | later, with public keys ([send-27](../send-27/)) |
| Largest file | what the browser can hold | what the browser can hold | your Drive's free space | 10 GB in SG/Send, to be raised ([send-81](../send-81/)) |
| End date and download limit | no | no | an end date, for a named person only | yes |
| Take it back after sending | no | no | yes | yes |
| Vaults | no | no | no | yes |

**Today's site is mode 4,** with the keys kept on the device.

**Two questions sit underneath:** where are my keys and history kept, and what carries the file? In mode 4 the answer to the first can be the device or Google. That is our reading of what Dinis said, for him to correct.

## Small tasks, one pull request each

"The more granular the piece of work", the easier it is for another agent to "see a task, pick the task" (Dinis, 22 Dec 2026).

**All modes**

- [send-63](../send-63/) The four modes and their features, as one data file
- [send-64](../send-64/) Turn features on and off by mode, in one place (after [send-63](../send-63/))
- [send-65](../send-65/) Let a person choose a mode, and always show which one is on (after [send-63](../send-63/), [send-64](../send-64/))
- [send-66](../send-66/) A product page that compares the four modes (after [send-63](../send-63/))

**1. This tab**

- [send-67](../send-67/) This tab: keep everything in memory, and write nothing to the browser (after [send-64](../send-64/))
- [send-68](../send-68/) Send a secret with no server: the sealed text is in the link or the QR code (after [send-67](../send-67/))
- [send-69](../send-69/) Send a file with no server: save the encrypted file and pass it on yourself (after [send-67](../send-67/))

**2. This device**

- [send-70](../send-70/) This device: a list of what was sent, with archive and delete (after [send-64](../send-64/))
- [send-71](../send-71/) This device: remove everything Send has kept here, with one button
- [send-30](../send-30/) Keyring encrypted at rest, opened by a passkey

**3. Google**

- [send-72](../send-72/) Google: register send.sgit.ai with Google
- [send-73](../send-73/) Google: sign in from the browser, with no server (after [send-72](../send-72/), [send-64](../send-64/))
- [send-74](../send-74/) Google: keep keys, settings and history in the app's own Drive folder (after [send-73](../send-73/), [send-70](../send-70/))
- [send-75](../send-75/) Google: upload the encrypted file to the person's own Drive (after [send-73](../send-73/))
- [send-76](../send-76/) Google: share a sent file with anyone who has the link (after [send-75](../send-75/))
- [send-77](../send-77/) Google: share a sent file with one named person (after [send-75](../send-75/), [send-78](../send-78/))
- [send-78](../send-78/) Google: open a link to a file that is on somebody's Drive (after [send-76](../send-76/))
- [send-79](../send-79/) Google: stop sharing a sent file, or delete it (after [send-75](../send-75/), [send-70](../send-70/))

**4. SG/Send service**

- [send-80](../send-80/) SG/Send service: use an access key kept on the device or in Google (after [send-64](../send-64/))
- [send-81](../send-81/) SG/Send service: find out how large a file can really be
- [send-18](../send-18/) Large files in the client
- [send-20](../send-20/) Buy credits without a person

**No new infrastructure.** Mode 4 uses the SG/Send service as it is.

## How this fits what we have published

[Send, with no server of ours](https://newsroom.sgit.ai/articles/send-with-no-server-of-ours.html) (19 Dec 2026) proposed Google as the only place to store things, and left our own service and vaults out. This issue keeps all four, because it is what Dinis said last. The order of work does not change: Google adds the most new users, and mode 1 is the simplest to build.

## Done when

- [ ] Each task below is done, or closed with a reason
- [ ] A person can choose any of the four modes on send.sgit.ai, and the product page explains them
- [ ] A browser test covers sending and opening in each mode

## Fields

- Owner: not set
- Account: any, the tasks are written so that any account can pick one up
- Platform: claude, and every other platform we connect
- Needs the Send backend: only mode 4
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026
- Related: [send-2](../send-2/), [send-12](../send-12/), [send-18](../send-18/), [send-19](../send-19/), [send-27](../send-27/), [send-30](../send-30/)

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
