# send-1108: which steps are counted today, and which are missing

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../../../send-1101/README.md) / [send-1108: How do we know that making brings sending? Three counts, and today's numbers first](../../README.md)<br>
> **[Comment on issue #1108](https://github.com/SovereignWebsite/Issues__Send/issues/1108)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1108/)<br>
> Pages: [work/cg-1-return-counts/README.md](../cg-1-return-counts/README.md) · **work/cl-1.send.dev-ops/README.md** · [work/cl-1.send.dev-ops/one-list.md](one-list.md) · [work/cl-2.send.dev-ops/README.md](../cl-2.send.dev-ops/README.md)
<!-- /nav -->

cl-1.send.dev-ops, first version, 31 December 2026. Read in the code of v0.2.75, and tried once in a browser with a stand-in for the counter: a file chosen, a file sent, a secret typed and copied. The numbers themselves are not in here: cl-1.observability has them.

## The answer

| Step | Counted today? | The step in the code | What it does not say |
|---|---|---|---|
| Somebody opens the home page or Send | yes, since v0.1.34 (24 December) | page view, and in a second note if a hand was on the page | |
| **Chooses a file** | **no** | | tried: a chosen file sends no note |
| Types a secret | no | | only the finished one is counted |
| **Sends a file** | yes, since v0.2.52 (29 December) in this form | `file.sent`, `file.size`, `file.type`, `file.way`, for each send | not who, and not on which visit: these four stand alone on purpose |
| Takes a secret away as a picture | yes, since v0.1.34 | `secret.made`, at the first copy, save or share | |
| **What was sent is opened** | in part | `share.opened` (file or vault), `secret.opened`, `secret.read` | not whether it was the other person or the sender |
| The next step after opening is pressed | yes, since v0.2.39 (28 December) | `next.pressed` | not which one: "somebody opened a file" and "nothing to open" are the same step |
| Makes something (card, letter, recording) | no | | |
| Makes one back | no | | |

**So today's first question, how many choose a file, has no number, and it cannot be worked out later.** If it is wanted from before the change, the step has to go in before the home page changes.

## How to read what is there
- **The number of sends is the sum of `file.way`,** which comes once for each send. `file.sent` comes once for each file, up to 15 for one send.
- **"Opened" is too low and too high.** Too low: /secret/ can send nothing, so an opening there counts only when the person presses the last button. Too high: a sender who tries the own picture counts as well.
- **Sends and openings are two totals, and no pairs.** Nothing joins a file that was sent to its opening, and nothing should. "Opened of sent" is one week's total beside the other.
- **Files that were sent before 29 December** were counted in another form, so a line over both does not fit together.
- **Our own agents:** a browser that is driven by a program says so in its notes, and cl-1.observability keeps those apart. People of ours count as people, unless they switch the counting off on /about/privacy/.

## Where one sees them
- In the daily report of cl-1.observability, which is private.
- **Not on /admin/numbers/.** That page says "No number yet" for each of its seven numbers, and for four of them "Nothing counts it" (visits, repeated visits, secrets, shares), although the steps have been counted since 24 December. Its file, `cl-1/send/kpis/kpis.json`, was last checked on 22 December. No new counting is needed for this: somebody has to write in one number a week.

## The steps that the three questions need

| Question | Steps to add | The share |
|---|---|---|
| 1. Who opens the page begins to make? | `make.begun`: the first real touch in the thing that is made, once for a page view. Not the press on the tile: that is curiosity | `make.begun` of the page views on the home page by people |
| 2. Who made something sends it? | `make.done`: it is ready. `make.sent`: it was copied, saved, shared or sent | `make.sent` of `make.done` |
| 3. Who opened something makes one back? | `back.pressed`: "Make one back" on /open/. `back.sent`: and it was sent | `back.sent` of all openings. **This is the one that counts** |
| Today's numbers | `file.chosen`: a file is in the box, once for a page view | sends of `file.chosen` |

Each `make.` and `back.` step carries one word from a fixed list: card, letter, recording, later picture and song. Never a title, a text, a size or an address.

## What has to be decided first
1. **The card tool (/tools/cards/) can send nothing,** and that is a promise. A step there needs the way of /secret/done/: one word in the tab, which the next page counts and deletes. The recording is made on another site, so its beginning cannot be counted here, only its arrival. *Advice: make the card and the letter on the home page itself, where the page may count.*
2. **`make.sent` and `back.sent` beside a visit, or alone?** The four notes on a file stand alone so that nobody can join a file to a visit. A sent card that carries the number of the visit would open that door again. *Advice: alone. The three questions need totals only.* cl-1.security.semgrep decides this.
3. **How does the page know that something is made back?** By one word in the tab after the press on /open/, deleted when it is sent. Never in the address, never who sent the first one.
4. **Small numbers.** A count under 5 is shown as "fewer than 5", as /about/privacy/ promises, and a share is shown only when both its numbers are 5 or more. On /admin/ too: its pages can be opened by anybody who has the address.

## In this order
1. `file.chosen` alone, before the home page changes, so that there is a before. Small: one step, one row in the list of what exists, one sentence on /about/privacy/.
2. This week's numbers on /admin/numbers/, from what is counted already.
3. The five other steps, each with the piece of send-1101 that needs it.

Every new step is new counting: the sentence on /about/privacy/ goes live with it, cl-1.security.semgrep and cl-1.observability read it, and Dinis hears of it before.
