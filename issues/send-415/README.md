# 415: Every tool ends in sending: what you made goes on as a picture, a file, a link or into your Drive

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-304](../send-304/README.md) / **send-415**<br>
> **[Comment on issue #415](https://github.com/SovereignWebsite/Issues__Send/issues/415)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-415/)<br>
> Pages: [work/cl-2/README.md](work/cl-2/README.md)
<!-- /nav -->

> Dinis, 24 Dec 2026, on the tools: "for all of them, do you have [...] the next step for SG Send? [...] imagine somebody goes, oh, I want to create a password [...] have an option to generate a UID, a GUID, because in fact, in the past, I've used websites to do that for me [...] it would be cool to have there literally the mode, the component, and this is why everything should be components, because in that tool, I should be able to use the components, for example, to generate the image or send the file or save it as a file or save it somewhere. In my Google Drive."

## Today, on each tool

| Tool | Its next step | What is missing |
|---|---|---|
| Make a password | "Send it to somebody" | **Opens a page with an empty box.** One copies the password and pastes it there |
| Make a passphrase | the same | the same |
| Make a key pair | "Use it on Send" opens /keys/ | **The key does not come with it** |
| Read a key | "Lock something for it" opens /send/ | **The key does not come with it** |

So all four lead to Send, and none of them brings along what was made.

## What to make: one part, "Send or keep it"

It stands under the result of every tool, and is the same everywhere:

| Button | What happens | Leaves the page? |
|---|---|---|
| **As a picture** | The live drawing is there at once, with what was just made in it. Copy, drag or save it | **no** |
| **Save as a file** | An encrypted file, or a plain one when the person says so | **no** |
| **For one person** | Choose a contact. A picture or a file that only they can open | **no** |
| **As a link** | Goes on to the box of Send, with everything in it | yes, by our own page |
| **In my Google Drive** | The same way | yes, by our own page |

**The tools keep their promise:** their pages can reach no server at all, and that stays. So the first three happen on the page. For the last two, what was made is encrypted and handed to our send page as the short note that we have (one tab, one minute, read once), and the person sees there what will be sent before anything leaves.

## A new tool: Make a UUID

People look for "UUID generator" and "GUID generator" every day. `/tools/uuid/`:
- One, or up to 1,000 at once. Copy, or save as a file
- Version 4 (random), and version 7 (sorted by time). With or without dashes, in capitals, in braces as Windows writes it
- **It says that a UUID is a name and not a secret.** Who needs a secret gets a button to "Make a password"

## As a component

It is the first real case for [send-139](../send-139/) and [send-143](../send-143/): one part, used by the four tools, by the home page and by /secret/share/, and by the sites of others later. It is given the thing to send and the ways that are allowed on that page, and it says when it is done. It is built from what we have: the live drawing ([send-406](../send-406/)), who can open it, Google ([send-182](../send-182/)).

## Done when

- [ ] From each of the four tools, one press shows the picture with what was made in it, and it opens on another device
- [ ] Nobody has to copy and paste between two of our pages
- [ ] A test proves that the tools still reach no server
- [ ] "Make a key pair": the key goes to /keys/ with one press, and "Read a key": the person is chosen already
- [ ] /tools/uuid/ is there, found by its words, with tests of the format and of 100,000 with no double
- [ ] The part has its own page with an example ([send-147](../send-147/))
- [ ] Security has read it

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: cl-1.send.dev or cl-1.send.website, after the release
- Waits for: the next release
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 24 Dec 2026, about 17:46 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
