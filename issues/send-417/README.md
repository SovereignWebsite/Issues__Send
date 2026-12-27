# 417: A drop box for any website: "Send us your papers", and only the owner can open them

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../send-220/README.md) / **send-417**<br>
> **[Comment on issue #417](https://github.com/SovereignWebsite/Issues__Send/issues/417)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-417/)
<!-- /nav -->

> **Closed on 27 December 2026.** **An idea, kept.** An idea, kept: wanted, and nobody does it now; the folder and its links stay, and it can be opened again (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/515](https://github.com/SovereignWebsite/Issues__Send/issues/515).

From two articles of Dinis in the newsroom, both of 24 December 2026: [Start with the use case](https://newsroom.sgit.ai/articles/start-with-the-use-case.html), with a working prototype on five sites, and [A free service that anybody can copy](https://newsroom.sgit.ai/articles/a-free-service-anybody-can-copy.html).

**The finding behind it:** people ask how to **receive** something safely from somebody who is not technical. "How do I get a password, or tax papers, from a client, with no account for them?" So that is what we lead with.

```
<send-box for="Harbour Lane"
 key="/.well-known/send-key.json"
 ask="Anything that we should know?"></send-box>
```

## What it is

1. **One element on a page of the owner,** in their words and colours. It says by name who can open it, right under the button
2. **The owner's public key is a small file** on their own site. People, websites and agents can read it
3. **The visitor needs nothing:** no account, no Google, no key
4. **The answer comes back encrypted too:** the visitor's browser puts a key into the message ([send-410](../send-410/))
5. Under it, one line: "Put this on your site"

## Where does it land?

| Way | Visitor needs | Owner needs | State |
|---|---|---|---|
| An email with encrypted text | an email program | nothing | small texts only |
| A picture with the files in it | a chat or email | nothing | [send-280](../send-280/) |
| A write-only box at Send | nothing | an access key | works for messages on the site of RiskMandate; files are the next step |
| **The owner's own Google Drive,** through a small script of theirs | nothing | a Google account | **not tried.** Size, speed and abuse need an answer first |

## Our own sites first

RiskMandate, the newsroom, a `security.txt` on all our sites that points to the box, and "Send something to Dinis" ([send-243](../send-243/)).

## Easy to copy

Two small repositories, one to send and one to receive, with no billing in them, in English and in Portuguese from Portugal ([send-24](../send-24/)), that somebody can copy and have live on GitHub Pages the same day. **Making repositories is for Dinis to say.**

## What it does not promise

Nobody is anonymous. It does not stop somebody who pretends to be the owner, and nobody has checked the files that arrive.

## Done when

- [ ] The element stands on a page of ours, somebody drops a file, and only the owner opens it
- [ ] It works on a page that is not ours, with one tag and one key file
- [ ] The way through the owner's Google Drive is tried, and the answer is written here
- [ ] Security has read it, with strangers who send too much and dangerous files in mind

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: cl-1.send.dev for the element, any account for the try of the Google way
- Waits for: [send-410](../send-410/) for the key file, [send-280](../send-280/) for files in a picture
- Needs the Send backend: no
- Source: the articles of Dinis in the newsroom, 24 Dec 2026, read by cl-1.send.conductor on Dinis's word of the same day: "keep an eye on, and once they publish [...] get more ideas from there"

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
