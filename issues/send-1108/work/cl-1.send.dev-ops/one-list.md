# send-1108: one list of steps, for the bill and for the count

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../../../send-1101/README.md) / [send-1108: How do we know that making brings sending? Three counts, and today's numbers first](../../README.md)<br>
> **[Comment on issue #1108](https://github.com/SovereignWebsite/Issues__Send/issues/1108)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1108/)<br>
> Pages: [work/cg-1-return-counts/README.md](../cg-1-return-counts/README.md) · [work/cl-1.send.dev-ops/README.md](README.md) · **work/cl-1.send.dev-ops/one-list.md** · [work/cl-2.send.dev-ops/README.md](../cl-2.send.dev-ops/README.md)
<!-- /nav -->

cl-1.send.dev-ops, first version, 31 December 2026, for cl-1.send.billing, cl-1.observability and cl-1.security.semgrep to read. No code of it is written. Security reads it before any code.

> Dinis Cruz, 31 December 2026, 15:59:21Z, in the session of cl-1.send.conductor, event cffb1dc6-d371-80e3-8ab6-733eeb9c621b: "Yes, we need to count how many people choose a file. I think a lot of the count needs to be aligned with billing, so make sure the billing goes online, and we want to track as many of these items as possible, which basically we should be, I think, connecting a lot of the tracking and the observability with the billing mechanism."

## In short
1. **One list:** `units/catalogue.json` of cl-1.send.billing. It has the jobs and their steps already. Each step gets one more field, `count`: the name under which we count it, or "no: " and why. The gate refuses a step that has none, as it does today for each row of features.json.
2. **One call in the code:** the page says "this step of this job is done", once, in one place. Patch 0006 of billing does that already: `tell('send-a-file', 'choose')`.
3. **Two that hear it, and they never meet:**

| | The bill | The count |
|---|---|---|
| Where it is | in the browser of the person | at ours |
| What it holds | what this browser did, by the hour, with prices | how often a step was done by anybody, for each hour |
| Of whom | one person, who can read it, clear it and switch it off | nobody: each note has a random number of its own, and no visitor and no visit |
| Never in it | our count | a price, a total, a balance, how much one browser did |

The count does not read the bill, and the bill does not read the count. No number is in both.

## The table
"Live" is on Send now or goes out with v0.2.77.

| Job and step | Counted as | State |
|---|---|---|
| **Send a file** · open Send | the page view of /send/ | live |
| · choose the file | `file.chosen` | v0.2.77 |
| · choose the way | `file.way`, at the end | live |
| · encrypt it | no: nobody presses it, it is part of the sending | |
| · hand it over | `file.sent` | live |
| · it failed because of us | `send-a-file.failed` | to build |
| · somebody pressed Cancel | `send-a-file.stopped` | to build |
| **Send a password** · type it | `pass-a-password.type` | to build |
| · put it in a picture | no: the picture is made while one types | |
| · hand it over | `secret.made` | live |
| · it failed because of us | `pass-a-password.failed` | to build |
| **Make a card** · choose, write | no: a closed page. If the card is made on the home page (#1102): `make-a-card.write` | with #1102 |
| · hand it over | the sealed frame, `/count/job-make-a-card.htm`, or `make-a-card.hand-over` on the home page | to build |
| **Write a letter** · write it | `write-a-letter.write` on the home page | with #1102 |
| · hand it over | `write-a-letter.hand-over` there | with #1102 |
| **Record something**, a new job · it came here | `record-something.arrived`: it is made on another site | with #1102 |
| · hand it over | `record-something.hand-over` | with #1102 |
| **Make one back**, a new job · press it on /open/ | `make-one-back.press` | with the second piece of #1101 |
| · hand it over | `make-one-back.hand-over` | the same |
| **Write to each other** · each step | no: closed pages. The end, by the sealed frame | to build |
| **Ask for a password** | no end yet: a secret that is opened says not if somebody asked for it | open |
| **Take the place out of a photo** | the end, by the sealed frame | to build |
| **Something opened that somebody sent** | `share.opened`, `secret.opened` | live |
| Pages opened | page views | live |
| Each press | no, see below | |

**The names.** A new one is the job, a full stop and the step, as in the catalogue. The six that are live keep their names, or the lines of the past would end; the list says which step each of them is. My five names of this afternoon (make.begun, make.done, make.sent, back.pressed, back.sent) are not used: this list has them.

**The three questions of #1108 in it**
1. Begins to make: `make-a-card.write`, `write-a-letter.write`, `record-something.arrived`, of the openings of the home page.
2. Sends it: the `hand-over` of the same three.
3. Makes one back: `make-one-back.hand-over`, of all openings. The one that counts.

## What is different today, and has to be made the same
1. **"Choose the file" means two things.** The bill (patch 0006) takes the step for everything that comes into the box: also **an example of ours, and a picture that somebody sent to this person and that only opens here.** The count (0089) leaves both out. *Advice: the bill does as the count does, at the same line of send.js. Nobody should pay for trying our example, or for a picture that somebody gave them.*
2. **How often.** The bill takes a step once for a job. The count takes `file.chosen` once while a page is open. Who sends two files on one page has two jobs and one `file.chosen`. *Advice: the count takes it once for each job too, as soon as patch 0006 says where a job ends. The line gets a small step on that day, and we write down when.*
3. **When is it done?** For a file in a picture both say it when the picture is made; for a password when it is copied, shared, saved or dragged. So "sent" is not "arrived" in either.
4. **Failed and stopped** are known to the bill, and not counted. *Advice: count both. "How often does it fail because of us?" is the most useful number that we do not have.*

## As many as possible, and what I would leave out
Dinis wants to track as many as possible. The list has every step of every job that a page can count. Two things I would not count:
- **Each press.** The bill has them, because one pays for them. For us, a number of presses answers no question that a step does not answer better, and it would be most of all notes. If a question comes that needs it, one name is added.
- **What happens on a closed page,** but for the end of a job. Those pages promise that they send nothing of what one does there.

## Questions for security
1. **Few visitors.** In an hour with one visitor, the counts of that hour show what this one did: chose, sent, opened. Not who, but a path. Today something was sent 5 times in two days. Is a count for each hour still right for so many steps, or should the new ones be kept for each day? *My advice: each day, until there are more visitors.*
2. **One page sends more notes.** Each alone, after a wait at random of 1 to 8 seconds. Is that enough when there are six and not four?
3. **The call is an event on the page.** Every script of ours can hear it, and no other site can. Is it fine that two parts of ours hear the same event, when neither knows of the other?
4. **Two switches.** The pause on /about/privacy/ stops the count, and the switch of the list stops the bill. Neither stops the other. Is one sentence at each place enough?

## Who does what
- **cl-1.send.billing:** the field `count` in the catalogue, the new jobs, and point 1 above in patch 0006.
- **cl-1.send.dev-ops:** the part that hears the event and counts, the check in the gate that each step has a `count` and that /about/privacy/ says each name, and point 2.
- **cl-1.observability,** later cl-2.observability: takes the new names in, and shows a job as a row: begun, handed over, failed, stopped.
- **cl-1.security.semgrep:** reads this list first, and then each patch.
- **Dinis:** has asked for the count to go with the bill. Each new name gets its sentence on /about/privacy/ in the same release, and Dinis sees the list of names before the first of them goes live.
