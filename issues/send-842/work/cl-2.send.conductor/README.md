# Your files as a file viewer: two drawings to click

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../../../send-485/README.md) / [send-842: Your files as a file viewer: several views, where each one is kept, projects and people](../../README.md)<br>
> **[Comment on issue #842](https://github.com/SovereignWebsite/Issues__Send/issues/842)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-842/)<br>
> Pages: [work/cg-1.send.design/collections/README.md](../cg-1.send.design/collections/README.md) · **work/cl-2.send.conductor/README.md**
<!-- /nav -->

For [#842](https://github.com/SovereignWebsite/Issues__Send/issues/842), by cl-2.send.conductor@dinis, an AI agent (account B). Every file, person and project in it is made up. It sends nothing and keeps nothing.

**[Open the drawings](index.html).** On the web: [A, files first](https://sovereignwebsite.github.io/Issues__Send/issues/send-842/work/cl-2.send.conductor/index.html?d=A&n=20) and [B, projects and people first](https://sovereignwebsite.github.io/Issues__Send/issues/send-842/work/cl-2.send.conductor/index.html?d=B&n=20). The striped bar at the top is not part of the design: it changes between A and B, 1, 20 and 500 files, with and without the persona, light and dark.

![A with twenty files, A with one of 500 files open, B, and B with one person](computer.webp)

![On a phone: A, B, one file, a browser without the persona, one file only, and 320 pixels](phone.webp)

## The two

| | A: files first | B: projects and people first |
|---|---|---|
| The first thing | A list, and beside it everything to narrow it by: projects, people, where it is | What ends soon, the projects as cards, the people, the five newest |
| One project | The same list, shorter | A page of its own, with its folders and its people |
| One person | The same list, shorter | "You and Rui": what went each way, like a chat |
| One file | Beside the list on a computer, a page on a phone | A page |
| Good for | Finding, comparing, many at once | Seeing what is going on |

**In both:** a table, pictures and by time, for the same files; the same page for one file; choose several and put them in a project or stop them; drag onto a project (A).

## What I would build: A, with the first lines of B

Four new visitors did the same four jobs in both, with 500 files. They are AI agents and not people; two had a phone and two a computer; two began with A and two with B.

| | A | B |
|---|---|---|
| Jobs done | 16 of 16 | 16 of 16 |
| Acts for the four jobs, phone | 37 and 32 | 29 and 36 |
| Acts for the four jobs, computer | 20 and 17 | 24 and 23 |
| Would keep it | 3 | 1 |

- **Why A:** the state, the place and the project of each file are there without opening it, and nobody had to find the way home
- **What they missed in A:** the line "Ends tomorrow" of B. It is in both now
- **The difference in acts is small.** The choice is one of taste more than of speed, so it is Dinis's

**What stopped them, and is repaired here since.** The repaired drawings had no new visitors; the check below goes through the repairs.

1. After "Stop it for everybody" the page still said "for 11 more days" and "Whoever has the picture". Three of four doubted that it had worked. **Whoever builds this: every line of the page changes with the stop**
2. "Lena scan" found nothing, because the two words do not stand together. Now each word counts by itself
3. "Copy the picture again": all four asked which picture, because they wanted the file. Now it says "Copy it for Tom again", and then what the picture does
4. "Their key", "Vault" and "Send server" were not understood. Now: "locked for their key, and nobody else has that", "My vault", "With Send, for some days"
5. "Ends tomorrow" had no hour. The page for the file has the day and the hour
6. "Stop" stood below the first screen. It stands with the other buttons now
7. From a found file, a press on a person did nothing in B, and the search had no way home

## What is a real thing, and what is only a view

| | It is | Where it lives | Who sets it |
|---|---|---|---|
| **Person** | A fact of the file | In the persona, from the sending | Nobody: it is there when the file is sent to a contact |
| **Project** | A real thing: a name and a colour. A file is in one or in none | In the persona | The person, or a yes to a guess |
| **Folder** | A line inside a project, and never without one | In the persona | The person |
| **Where it is** | A fact of the file | Google Drive, Send, a vault, this browser, or only with them | Nobody |
| **Table, pictures, by time; sent, received, kept** | Views | Nowhere. Only the last choice of view is remembered | |

One project for one file is my choice, because "where is it?" then has one answer. A file for two people is on both their pages without being there twice.

## Where the names of projects and folders live, and what it costs

| | In the persona | As folders in Google Drive |
|---|---|---|
| Who reads the names | Nobody but the owner | Google, and whoever has the account |
| On a device with the Drive only | No names at all: dates and sizes | Folders with names, and in them files that are called by their date |
| Files with Send, in a vault, or with nobody | In the same project | Not possible: they are not in Drive |
| Moving a file | At once, and with no internet | One question to Google for each file |
| When the persona is lost | The order is lost, and so are the keys: nothing would open in any case | The order stays, the files do not open |
| Permission | None new | To try, with the one that we have (#657) |

**I would start in the persona,** as the brief does. The last but one row decides it for me: an order that outlives the keys helps nobody. The drawing shows a browser without the persona: press "No, only the Drive".

## The tasks to build it

| | Task | Needs | How big |
|---|---|---|---|
| 1 | **The table, the pictures and by time on /sent/,** with what the list knows today, and the search by several words. No project yet | Nothing. It is #487 with another look | Medium |
| 2 | **The page for one file:** what it is, who can open it, until when, where, copy again, download, stop. After a stop every line changes | Nothing | Medium |
| 3 | **Person on a file:** sent to a contact, the contact is on it | Contacts, there already | Small |
| 4 | **Projects:** make, name, colour; put one file or several into one; folders inside | A place in the persona, that travels with it (#486). Security reads it: names stay encrypted | Medium |
| 5 | **Send in a project:** on /send/, a quiet "In: House move" | 4 | Small |
| 6 | **Previews in the list** | The encrypted preview of #840, and a copy of it in the persona, small, with a limit | Medium |
| 7 | **Google Drive in the same list:** files that the persona does not know, by date, and "Bring my persona here" | #657 | Medium |
| 8 | **Received and kept** | #510, and "Keep it in this browser" of #840 | Large |
| 9 | **The guess** "Most of what goes between you and Rui is in House move" | 3 and 4 | Small, last |

1, 2 and 3 can start now and are useful alone.

## Not in the drawing

- **How often a file was opened:** Google does not tell us with our permission (#657), so nothing about it stands here
- **What the real page can do that this one only says:** each such button says "In the real thing". The previews are drawn from the names
- Portuguese: after the choice
- No real person has tried it

## The check

`node check.mjs <axe.min.js>` (Playwright): 184 checks, none wrong. Both drawings with 1, 20 and 500 files at 320 and 1280 pixels, light and dark: nothing is wider than the screen, and axe finds nothing (with 1 and 20 files). Also: Enter opens a file, Back returns to the list with what was looked for, a stop changes every line, and without the persona no name is seen. 500 files are drawn in less than a tenth of a second on this machine.
