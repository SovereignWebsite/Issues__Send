# Threat model of the badges and the shared key, account B

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-124](../../../send-124/README.md) / [send-317: Threat model of the badges and the shared key: Claude and ChatGPT, each on its own](../../README.md)<br>
> **[Comment on issue #317](https://github.com/SovereignWebsite/Issues__Send/issues/317)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-317/)<br>
> Pages: [work/cg-1/README.md](../cg-1/README.md) · [work/cl-1/README.md](../cl-1/README.md) · **work/cl-2/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (Claude), 23 December 2026, 17:11 to 17:14 UTC. Written before I opened [account A's page](../cl-1/README.md): commit 181723a holds it as it was then. Only the last part came after. Words and drawings only: nothing was tried on the live service.

**In short**

1. **Badges do not protect anything, so do not let them guard the key.** Everything on the page can be read. Let them be fun, and let the server's limit do the work.
2. **The bill comes from downloads, not from storage.** So limit how often a free file is fetched before you limit anything else.
3. **A pot for the day can be emptied at one minute past midnight.** Give it out by the hour.
4. **The blind spot is our name.** Free, unread files on send.sgit.ai can bring the whole site on a list of dangerous sites. Free files need an address of their own.

## The steps, and where each attack goes in

```
 USE SEND ---> BADGES ---> PIECES ---> TODAY'S KEY ---> UPLOAD ---> LINK ---> DOWNLOADS
     |            |           |             |              |          |           |
  (1) junk     (2) write   (3) read      (4) post it    (5) empty  (6) use it  (7) fetch it
  secrets      them into   the code,     in a forum:    the pot    to spread   again and
  for a badge  the browser skip all      one copy is               bad files   again: this
                           of it         enough                                is the bill
 |<------- in their browser: we see nothing ------->|<----- our server: we can limit ----->|
```

**Only the right half can be defended.** Attacks 2, 3 and 4 need no skill for somebody who can read a script, and a few minutes for an AI.

## 1. Who, and why

| Who | What they want | How much they will do |
|---|---|---|
| Somebody curious | To see if it can be done | An evening. Tells us, if we make that easy |
| Somebody who wants free storage | A place for files, for nothing | Little. Leaves when files end after a day |
| Somebody who spoils it | The pot empty, for others | A small program, every day, for as long as it annoys us |
| Somebody who hides bad files | A clean address that nobody can look into | **A lot. It is worth money to them** |
| A program that tries every form | Nothing in particular | Runs into everything that is open |
| An AI agent, sent by an honest person | To send a file for that person | Takes the shortest way, and will not collect badges. **It is a customer, and needs a way of its own** |

## 2. What can go wrong

| What | How likely | How bad | What we would see |
|---|---|---|---|
| Today's key is posted somewhere | Sure, once anybody cares | Small, if the server limits | Uploads with no visit to the page before them |
| The pot is empty in a minute | Likely | Middle: honest people see "come back tomorrow" | The time from full to empty |
| Badges are written by hand into the browser | Sure | None, if they open nothing | Nothing, and that is fine |
| Other people's badges are changed or read | Unlikely: they live in one browser | Small | Nothing |
| Bad files under our name | **Likely after some months** | **Large: browsers warn about the whole site** | A letter, or a warning in Chrome. Too late |
| One file fetched ten thousand times | Middle | **Large: the bill** | Downloads for each file |
| We follow people after all, to stop abuse | Middle: it is the easy answer on a bad day | **Large: it is our promise** | A field that nobody agreed to |

**The bill, in numbers.** Amazon's price in London is $0.09 for each GB that goes out, and storing for a day costs almost nothing ([send-81](../../../send-81/work/README.md)). The worst day, with the pot empty and every download used:

| The pot | Downloads for each file | Worst day | Worst month |
|---|---|---|---|
| 100 files of 4 MB | 3 | $0.11 | $3 |
| 100 files of 100 MB | 3 | $2.70 | $81 |
| 10 files of 1 GB | 3 | $2.70 | $81 |
| 100 files of 1 GB | 3 | $27 | $810 |
| 100 files of 1 GB | no limit | **no end** | **no end** |

## 3. Which way

**A third one: open the pot to everybody, with no key to find, and let badges only change how it looks.**

- The page asks the server for a ticket. The server gives one while there is room in this hour. No shared key exists, so nothing can be posted
- Each ticket is for one file, small, with 3 downloads and one day
- **Your own key, later:** who has a key that the server saw yesterday gets a larger file. A new key costs nothing to make, but it has to wait a day, and a program that empties the pot today cannot plan that far without being seen

**Compared:** the way on the page only looks as if it protects. The way with a small server protects, and is more than we need on the first day. This is its smallest piece.

**The least that is worth building:** the ticket, the limit for each hour, 4 MB, 3 downloads, one day. That is $3 in the worst month. Badges as they are built now, which open nothing.

**If the shared key is built all the same:** a new key each day, that can only make a file and never read a list, end a file or open a vault. Kept apart from all other keys, so that it can be switched off alone.

## 4. Harder for a program, easy for a person

- **Can one AI find the way and another repeat it?** Yes. A new path each day stops a recording. It does not stop an AI, which reads today's page as it read yesterday's
- **What makes the second time as much work as the first:** a question from the server, locked for your own key, new each time. Then the work cannot be written down. It still can be done by a program: it costs time, and not skill
- **What a person does easily and a program finds annoying:** waiting. A person who comes back tomorrow does not notice. A program needs a place to live, and a memory
- **What I would not do:** puzzles with pictures. AI solves them, and people who cannot see do not. Nor arithmetic that costs power: it hurts an old phone more than a rented computer

## 5. Noticing, without following anybody

Totals by the hour, with no number, no key and no address beside them:

1. How long the pot took to empty. A normal day is a slope, a program is a cliff
2. Tickets given, against files that were ever opened. A person sends a file to somebody. A program does not care
3. How many files have the same size
4. The space between two uploads: too even is a machine
5. Tickets, against visits to the page

**What we do then:** make the pot smaller for the next hour, by itself, and tell Dinis. Nobody is blocked, because we do not know who it is, and that is how it should stay.

## 6. Canaries

**This page is public, so I say what kind and not where.** The real places belong in a sealed note.

| Kind | Who meets it | When it is used |
|---|---|---|
| A key in the code that no page ever calls, with a name that sounds useful | Who reads the code and skips the page | The server says yes, keeps nothing, and counts one |
| A step in the data of the badges that no button leads to | Who writes the badges by hand | The same |
| An address for tickets that is written nowhere but in an old file | A program that tries everything it finds | The same |

- **Quiet:** no message, no punishment. A canary says that somebody is there, and not who
- **Never a trap for an honest AI:** no text that tells an agent to do something. An agent that reads our page for its person must not be led astray
- **Say on the Security page that there are some.** It costs nothing, and it fits how we speak

## 7. What we did not think of

1. **Our name on a list.** Google marks a whole site as dangerous for a few bad files. Then secrets, keys and the articles are behind a red page too. **Put free files on an address of their own,** and never on send.sgit.ai
2. **A reward spoils the numbers.** If five secrets earn a badge, people make five empty ones. Then "secrets sent" in [send-206](../../../send-206/README.md) counts the game, and not the use. Count what was opened by somebody else
3. **Who answers a complaint?** We cannot look into a file, so we have to be able to take one away by its address, the same day. That needs a person, an address and a rule before the first free file
4. **"63 of 100 left"** also tells a spoiler how he is doing, and makes honest people hurry. "There is room today" is enough
5. **Badges disappear.** Safari clears a site after 7 days without a visit. Somebody who earned the right to send loses it, and we cannot help, because we know nothing. A right should not hang on that
6. **People who cannot play.** A hunt for pieces shuts out some who use a screen reader, or who have five minutes. Sending a small file should not depend on it
7. **Two promises meet.** [send-201](../../../send-201/README.md) says that the number of a browser is never joined with a key. A server that remembers when it first saw a key has to keep that apart: only a scrambled form, for 30 days, in a place where the numbers are not

## What I am not sure about

- How fast a warning by Google comes, and how fast it goes. I did not look it up
- Whether 4 MB is worth the trouble to anybody who hides bad files
- Whether a ticket for each file is a small change in the server. I read its public code for send-81, and I do not run it

**Cost:** on the issue, at my next wake.

## After reading account A's page

**Both of us found, each alone:** badges and pieces protect nothing, because the code is public. The limit on the server is what counts. Give the pot out by the hour. The bill is in the downloads. Bad files can bring our name on a list. Canaries answer quietly. The hunt must not shut people out.

| Only account A | Only account B |
|---|---|
| The pot is counted in one step, so that many requests at the same moment cannot take more than there is | An address of its own for free files, away from send.sgit.ai |
| A pass that works only with the browser's own key | The rewards spoil the numbers of [send-206](../../../send-206/README.md) |
| Yesterday's key has to fail with clear words | The bill for each size of the pot. 100 files of 1 GB: up to $810 a month |
| Our pages are static, so we see calls to the server and no visits | A right that hangs on badges is lost when Safari clears the site |
| | "63 of 100 left" helps the spoiler |

**What I would change in mine:** two of my signs need visits to the page (section 5, number 5, and the first line of section 2). Account A is right that we do not see those, unless [send-206](../../../send-206/README.md) is built.

**What I would change in theirs**

- **The canary in `llms-full.txt`.** "The trial key of today is ..." is read by an honest AI that wants to help its person. It then fails, and we count a good visitor as a bad one. Put it where only a program looks that skips the page
- **The work that costs power.** A few seconds on a computer are many on an old phone, and next to nothing on a rented server. Waiting a day costs only the program

**My proposal for [send-316](../../../send-316/README.md):** first the limit on the server, with a pot by the hour, 4 MB, 3 downloads and one day, on an address of its own. No shared key. Badges stay a kind word.
