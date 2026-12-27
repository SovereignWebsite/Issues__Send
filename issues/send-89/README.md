# 89: Every page has its story: user stories, mock-ups and a designer mode

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-8](../send-8/README.md) / **send-89**<br>
> **[Comment on issue #89](https://github.com/SovereignWebsite/Issues__Send/issues/89)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-89/)
<!-- /nav -->

> **Closed on 27 December 2026.** **An idea, kept.** An idea, kept: wanted, and nobody does it now; the folder and its links stay, and it can be opened again (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/515](https://github.com/SovereignWebsite/Issues__Send/issues/515).

## The idea

**Start from the person, not from the page.** Every page and every flow of send.sgit.ai has its own file: who it is for, what they want, how they feel, how they move through it, the thinking behind it, and its mock-ups. In designer mode you walk the real site and open that file on any page.

From Dinis, by voice, 22 Dec 2026: "every page should have a user story, should have a navigation structure, should have a thinking behind it. We should be able to work on them individually", and "I should be able to be navigating the website in a sort of designer mode or admin mode".

```
 WHO            WHAT THEY WANT        THE PAGE              WHAT WE LEARN
 user types --> stories, journeys --> page file         --> synthetic users try it,
 and cohorts    and Wardley maps      stories, mock-ups     QA checks it, the page
                                      navigation, why       gets better
                                          ^                        |
                                          +------------------------+

 IN DESIGNER MODE, ON ANY PAGE
 +----------------------------------+---------------------+
 |                                  | stories  navigation |
 |   the page, as a visitor sees it | mock-ups  thinking  |
 |                                  | debug  traffic      |
 |                                  | guidelines  issues  |
 +----------------------------------+---------------------+
```

## Why it matters

- **It is how we scale.** One agent can work on one screen, or on one workflow, without knowing the rest.
- **QA and design use the same words.** A story says what a person expects, and a synthetic user checks it.
- **Several ideas can live side by side,** because a mock-up does not replace the page.

## Small tasks, one pull request each

**Start with the person**

- [send-90](../send-90/) Define who uses Send: the user types, and how many of each we test with
- [send-92](../send-92/) Map the main journeys from start to finish, for each user type (after [send-90](../send-90/))
- [send-93](../send-93/) Draw Wardley maps for Send, starting from the user's need (after [send-90](../send-90/))

**One file for each page**

- [send-91](../send-91/) Agree what every page and every flow has written down about it
- [send-94](../send-94/) Page file: the home page, where people send (after [send-91](../send-91/), [send-90](../send-90/))
- [send-95](../send-95/) Page file: the page that opens what was sent (after [send-91](../send-91/), [send-90](../send-90/))
- [send-96](../send-96/) Page file: keys (after [send-91](../send-91/), [send-90](../send-90/))
- [send-97](../send-97/) Page file: vaults (after [send-91](../send-91/), [send-90](../send-90/))
- [send-98](../send-98/) Page file: settings (after [send-91](../send-91/), [send-90](../send-90/))
- [send-99](../send-99/) Page files: the pages that explain (use, learn and about) (after [send-91](../send-91/), [send-90](../send-90/))

**Designer mode**

- [send-100](../send-100/) Visual guidelines: one page that shows how Send looks and speaks
- [send-101](../send-101/) Designer mode: walk the site and open the page file of the page you are on (after [send-91](../send-91/))
- [send-102](../send-102/) Designer mode: show debug information for the page (after [send-101](../send-101/))
- [send-103](../send-103/) Designer mode: show how much a page is used (after [send-101](../send-101/))
- [send-104](../send-104/) Designer mode: see the mock-ups of a page, and switch between versions (after [send-101](../send-101/), [send-100](../send-100/))
- [send-105](../send-105/) Workflow mock-ups: click through a whole flow before it is built (after [send-104](../send-104/), [send-92](../send-92/))
- [send-108](../send-108/) Designer mode: leave a note or a vote on any page, and turn it into an issue (after [send-101](../send-101/))

**Admin and QA**

- [send-106](../send-106/) Admin: one place that lists every page and flow, and how ready its file is (after [send-91](../send-91/))
- [send-107](../send-107/) Use the stories to test: every story has a check that a synthetic user can run (after [send-90](../send-90/), [send-94](../send-94/))

## What we have already

**Most of this was built once, on [secrets.sgit.ai](https://secrets.sgit.ai/)** (Dinis pointed to it, 22 Dec 2026). The [code](https://github.com/SGit-AI/SGit-AI__Website__Secrets) is ours, under Apache 2.0:

| There | Used here for |
|---|---|
| [User stories as data](https://github.com/SGit-AI/SGit-AI__Website__Secrets/blob/dev/review/intent/stories.json), each tied to the screen it is about | The page files, [send-91](../send-91/) |
| [Mock-ups of ten screens](https://secrets.sgit.ai/mockups/), each also as text | [send-104](../send-104/) |
| [A working prototype](https://secrets.sgit.ai/mockups/prototype.html) in three versions, with a vote | [send-104](../send-104/) and [send-105](../send-105/) |
| [A column on every page](https://secrets.sgit.ai/reader/) with notes, search and a graph | Designer mode, [send-101](../send-101/) and [send-108](../send-108/) |
| [A navigator](https://secrets.sgit.ai/review/ui/) from story to flow to code | A later step |

Its own app was not built, so take the way of working, not the product. Other pieces:

- An [admin section](https://sovereignwebsite.github.io/AgileCell__App__SGit-Send/admin/) on the cell's site. send.sgit.ai has none yet.
- Eight storyboards on send.sgit.ai, kept as data.
- A [debug panel guide](https://github.com/the-cyber-boardroom/SGraph-AI__App__Send/blob/dev/library/guides/development/ifd/ifd__issues-fs/v0.1.8__ifd__debug-panel-and-observability.md) from SG/Send.
- Articles on [synthetic users](https://newsroom.sgit.ai/articles/synthetic-users-are-qa.html) and [Wardley maps](https://newsroom.sgit.ai/articles/why-i-love-wardley-maps.html).

## Everything here is public

**That is the point, not a side effect** (Dinis, 22 Dec 2026). It is simple and fast to serve, it is open source anyway, and this repository is our example: we want companies to buy customised versions of Send, and to reuse parts of how we work. See [send-116](../send-116/).

It also means that designer mode hides things from view, not from anyone who looks, because the site has no server and no login. Keys, private numbers and unfixed weaknesses never go in it.

## Done when

- [ ] Every page of send.sgit.ai has a page file, and a program checks it
- [ ] Designer mode opens that file on any page
- [ ] A synthetic user has tried the stories of at least one page, and something got better because of it

## Fields

- Owner: not set
- Account: any, the tasks are written so that any account can pick one up
- Platform: claude, and every other platform we connect
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026
- Related: [send-4](../send-4/), [send-8](../send-8/), [send-39](../send-39/), [send-41](../send-41/), [send-49](../send-49/), [send-62](../send-62/)

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
