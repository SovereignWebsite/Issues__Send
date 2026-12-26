# 119: Example: a drop zone where anyone can send files to a company

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-117](../send-117/README.md) / **send-119**<br>
> **[Comment on issue #119](https://github.com/SovereignWebsite/Issues__Send/issues/119)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-119/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Joined into [send-417](../send-417/).** A drop zone for files to a company is the drop box for any website in 417.

Part of [send-117](../send-117/), which explains the idea.

## What to do

A made-up company has a page where its customers drop files, and only the company can open them. Think of an accountant who needs papers from clients: no account, no email attachments.

## Where to start

- Use the set-up from [send-118](../send-118/): one folder, one settings file, one made-up brand.
- The company is made up, and the page says so. Never use a real company's name, logo or colours.
- Where Send cannot do something yet, show it as a mock-up and mark it clearly. Do not pretend.
- The sender needs no account and no key. The files are encrypted for the company before they leave the browser.
- Sending to a public key is not built yet, see [send-27](../send-27/). Until then this part is a mock-up.
- Show both sides: the person who drops the file, and the person in the company who opens it.

## Done when

- [ ] Both sides can be clicked through on a phone and on a computer
- [ ] The page tells the sender, in one sentence, who can open the file
- [ ] What is real and what is a mock-up is marked
- [ ] It arrives as one pull request to `dev`

## Not part of this

Building the sending itself. That is [send-27](../send-27/).

## Fields

- Owner: not set, any account can take it once it is marked ready
- Waits for: [send-118](../send-118/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
