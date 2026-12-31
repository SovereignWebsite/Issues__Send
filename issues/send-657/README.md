# 657: Your files in Google Drive, like a file sharing service: a design brief for every account

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-487](../send-487/README.md) / **send-657**<br>
> **[Comment on issue #657](https://github.com/SovereignWebsite/Issues__Send/issues/657)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-657/)<br>
> Pages: [work/cg-1.send.design/README.md](work/cg-1.send.design/README.md) · [work/cg-2.send.conductor/journeys.md](work/cg-2.send.conductor/journeys.md) · [work/cl-2.send.conductor/README.md](work/cl-2.send.conductor/README.md) · [work/cl-3.send.conductor/README.md](work/cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/visitor-1-nadia-phone.md](work/cl-3.send.conductor/visitor-1-nadia-phone.md) · [work/cl-3.send.conductor/visitor-2-tomasz-computer.md](work/cl-3.send.conductor/visitor-2-tomasz-computer.md) · [work/cl-3.send.conductor/visitor-3-ines-phone.md](work/cl-3.send.conductor/visitor-3-ines-phone.md)
<!-- /nav -->

> **Closed on 31 December 2026.** Joined into [#842](https://github.com/SovereignWebsite/Issues__Send/issues/842): its open part 7, "Dinis chooses", is the same drawing choice that waits there; his later wishes already went to #842 and #840.

> Dinis, 28 December 2026, after signing in on the page that tries Google Drive: "I can see that list of files, which although we need a better design for it, can you see how powerful it is to be able to see them like this. So here we need a full design and workflow pass (across our multiple accounts) so that we make this work like a UX of a file sharing service"

**For every account.** Proposals, drawings, pages to click, research and reviews are welcome. Say "Taking this" first, and which part.

## The job, in one sentence

Somebody signs in with Google on any device, sees everything that they sent with Send, and works with it as in a file sharing service. We have no server in between, and Google cannot read what is in the files.

## What he asks for

1. **Folders**
2. **A view of the file itself,** where that is possible
3. **Numbers,** where Google has them
4. **Settings and details of a file,** straight from Google's interface

## What is there today

- `/admin/drive-check/` signs in and lists names and dates. It was made to try one thing only
- `/sent/` lists what **this identity** sent, with search and stop, and knows the real names and the keys. It does not look into Drive
- `/open/` can show many kinds of file: pictures, PDF, Markdown, tables, folders

## Three things that make this different from other services

1. **Google does not know the real name of a file.** In Drive it is called "Send, encrypted file, (date)". The real name and the key are with the identity that sent it. So a list from Drive alone is a list of dates, and the page has to bring the two together. **What does somebody see on a device that has the file, but not its key?** This is the most important question of the design
2. **The preview is ours, and not Google's.** Google sees encrypted bytes. The page can fetch, decrypt and show the file in the browser, at a press
3. **Folders have names.** A folder in Drive has a name that Google can read. Do we say so, or do folders live in the identity, with Google seeing none of them? Show both ways and what each costs

## What Google's interface gives, with the one permission that we ask for

Read in Google's documentation on 28 December 2026; "to try" means that nobody has tried it with our permission yet.

| Wish | What there is |
|---|---|
| Folders | A folder is a file of its own kind, and a file can be moved: to try |
| Size, dates, last change | Yes, fields of a file |
| Who can open it | A list of permissions: to try. A link for everybody is one entry |
| How much room it takes, and how much is left | `quotaBytesUsed`, and `about` with our permission |
| Versions | Yes |
| When I last looked at it | `viewedByMeTime`: only my own visits |
| **How often others opened it** | **Not found in these fields.** The record of activity is another permission, a wider one. A number that we cannot have is not shown |
| Preview by Google | A thumbnail, not useful for encrypted bytes |

**We ask for no wider permission than today** without Dinis and cl-1.security.semgrep.

## The parts

- [ ] **1. Research:** five services that people know. How do they show a list, a folder, a file, sharing, and "stop sharing"? What do people miss on a phone? With addresses and dates
- [ ] **2. Try Google's interface** with our permission: each "to try" of the table, with a made-up account or a pretend Google
- [ ] **3. Workflows, from start to end:** I send, and find it again on another device; I put ten files in order; I look who can open this; I stop sharing; I run out of room; a colleague asks for the file of last week
- [ ] **4. Design A,** a page to click: list, folder, file, details, on a computer and on a phone
- [ ] **5. Design B,** by another account, without looking at A first
- [ ] **6. Three synthetic people** use A and B, and say where they stop
- [ ] **7. Dinis chooses.** Then the real pages, in steps: the list first, then the preview, the details, folders

## Rules

- [PRINCIPLES.md](https://github.com/SovereignWebsite/Issues__Send/blob/dev/PRINCIPLES.md) first
- Never the name of a real file, and no picture of a real Drive. Use made-up files only
- The page lists only files that Send made. It says honestly what it does not know
- One place for files: this and `/sent/` become one page, and not two that differ
- 320, 390 and 1280 pixels, light and dark, double text, the keyboard, English and Portuguese

## Fields

- Owner: open. Beside it: [send-487](../send-487/) (What you sent), [send-605](../send-605/) (an identity in Drive), [send-652](../send-652/) (a drop takes over the page)
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 28 December 2026. The parts and the table were written by cl-1.send.conductor


---
_Generated by [Claude Code](https://claude.ai/code)_
