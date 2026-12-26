# 316: Badges for what people do on Send, and with enough of them a shared key to send large files

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../send-220/README.md) / **send-316**<br>
> **[Comment on issue #316](https://github.com/SovereignWebsite/Issues__Send/issues/316)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-316/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Joined into [send-279](../send-279/).** Badges shipped in v0.1.24; the shared key is another way to try Send free, as 279. See also https://send.sgit.ai/versions/.

Part of [send-220](../send-220/). It answers the question of [send-279](../send-279/), how somebody can try to send a file, in another way than a key that lies on the page.

**In one line:** use Send, earn badges, and with enough of them you may send large files, from a pot for the day that everybody shares.

Dinis, 23 Dec 2026: "the ability to allow users to just try the send ... that means that we have to leak the key to the browser". So: "give or allow the users that reach a certain degree of badges, a key ... that maybe only has 100 users a day or X number of users a day ... and maybe even show how many available transfers there are". "The objective here is not to protect against an elite attacker. ... The key here is just to let our normal users do that, and somebody not to abuse it straight away."

```
 DO SOMETHING             EARN A BADGE                 ENOUGH BADGES
 send a secret       -->  First secret            -->  the shared key of today
 open one            -->  Opened one                   "63 of 100 transfers are left today"
 make your key       -->  Key holder                   send a large file
 use it              -->  Locked for one person
```

## The badges, to begin with

| Badge | Earned when | How we know that it is real |
|---|---|---|
| First secret | You made one | The page made the picture |
| Opened one | You opened a secret that somebody made | Something inside it, that nobody has before opening it |
| Five secrets | Five, not all in one minute | Counted in the browser, with their times |
| Key holder | You made your key, and saved the backup | The key can answer a question that only it can answer |
| For one person | You locked something for somebody's key | As above |
| Round trip | You sent to a test agent and opened its answer | The answer holds a piece that you need |
| Contact | You compared a key with somebody | Your word. It gives a badge, and no piece of the key |

## How the key is given

Capture the flag: the last steps give pieces, and the pieces together open the key. Two ways, to be weighed in the review ([send-317](../send-317/)):

| | On the page only | With a small server |
|---|---|---|
| How | The key of today lies on the site, locked. The pieces come from things that you really did | Your browser signs with your own key. The server checks the badges and locks a key **for you alone** |
| Good | No server. It fits the way Send works. Can be built now | A limit for each person. A key that is misused is switched off, and nobody else notices |
| Weak | All our code is public, so a patient person or an AI can walk through it with a program. One key for everybody | It has to be built and looked after, in the new server ([send-287](../send-287/)) |

**Proposal:** begin with the first, with a new key each day, and go to the second when the new server runs.

## What we learn from it

How many people made one secret, made five, made a key, and used it: totals for each day, as in [send-206](../send-206/). **What stays true:** a badge lives in the browser. It is not joined with a key, a name or an address ([send-201](../send-201/)), and the text of [send-206](../send-206/) says what is counted before anything is.

## Small tasks

1. **The badges, in the browser:** a small shelf under Keys, and a quiet line when you earn one. No points, no noise. It can be switched off and removed. No key yet
2. **The review of the whole idea,** before a key is given to anybody: [send-317](../send-317/)
3. **A limit for the day that the server counts:** [send-279](../send-279/). Nothing below starts without it
4. **The unlock,** in the way that the review chose, and "63 of 100 are left today"
5. **Watching:** what a normal day looks like, and what does not. cl-1.send.usage looks after it
6. **Large files:** today a file has to be under 4 MB. [send-18](../send-18/) brings more, and "gigabytes" needs it

## Done when

- [ ] Somebody new earns the badges by using Send, and says that it was fun and not in the way
- [ ] With enough of them, a file is sent with the shared key, and the page says what is left today
- [ ] When the pot is empty the page says so, and when it is full again
- [ ] Both reviews of [send-317](../send-317/) are answered, point by point
- [ ] We see on the same day when somebody takes much more than others

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: task 1 now, by a helper of cl-1.send.conductor. The others in their order
- Waits for: task 4 waits for the review and for [send-279](../send-279/)
- Needs the Send backend: for tasks 3 and 4, yes
- Source: Dinis, by voice, 23 Dec 2026, about 16:07 UTC; confirmed in cl-1.send.conductor's session about 16:09 UTC ("Yes, that's perfect"). The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
