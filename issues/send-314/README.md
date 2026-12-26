# 314: A quality and refactoring pass, by a different agent each day, until it finds little

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-124](../send-124/README.md) / **send-314**<br>
> **[Comment on issue #314](https://github.com/SovereignWebsite/Issues__Send/issues/314)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-314/)<br>
> Pages: [work/cg-1/README.md](work/cg-1/README.md) · [work/cl-2/README.md](work/cl-2/README.md)
<!-- /nav -->

> **Closed on 26 December 2026.** **Joined into [send-124](../send-124/).** The daily quality pass is one of the never-ending reviews of 124. See also https://send.sgit.ai/versions/.

Part of [send-124](../send-124/), and the daily part of the table in [send-128](../send-128/).

Dinis, 23 Dec 2026: "a quality and refactoring task ... that can be done regularly ... until we kind of hit diminishing returns ... every kind of agent does a pass that basically checks the code and sees based on our coding patterns and our coding principles ... to make sure that we [are] keeping the technical debt under control, and in a way it could even open issues, right, to say, hey, this could be improved".

**In one line:** one part, one agent, one day. Small repairs in one pull request, everything else as small issues that are taken when nothing important waits.

## One pass

1. **Take the next part** from the table below, and say so here. Not a part that you wrote, and not the one that your account did last
2. **Read it against the rules:** [coding.sgit.ai](https://coding.sgit.ai/) (31 rules), the README of the repository, and `tools/limits.json`
3. **Ask six questions:**
   - Is something there twice, that should be there once?
   - Is something there that nobody uses?
   - Does a function do more than its name says, or is it hard to follow?
   - Does a module know things that are not its business?
   - Would a test notice if this broke? Try it: break it, and look
   - Does a comment say something that is not true any more?
4. **Repair what is small and safe,** in one pull request. Nothing changes for a visitor, and every test stays green
5. **Open an issue for the rest,** with the label `kind:product` and "Quality:" at the start of the title. At most five for each pass, the most useful first: where, why it hurts, what to do, how large
6. **Add a line to the table:** what you found, what you repaired, what it cost

## The parts

Counted on 23 Dec 2026, on v0.1.21. The site has about 5,200 lines of JavaScript of our own. One library of 10,100 lines is not ours, and is only checked for its version.

| Part | Where | Last pass | Found |
|---|---|---|---|
| The secret as a picture | `website/assets/secret/`, without `vendor/` | never | |
| Sending: a file or a secret, who can open it | `assets/app/send.js`, `who.js`, `size.js`, `lock.js` | never | |
| Opening | `assets/app/open.js`, `unlock.js`, `picture.js` | 23 Dec 2026, cl-2.send.conductor (account B), on v0.1.21 | [3 faults and 4 clean-ups](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-314/work/cl-2/README.md), all repaired. No issue opened |
| Google Drive | `assets/app/google*.js`, `send-google.js`, `open-google.js` | never | |
| Keys, contacts, vaults, settings | the rest of `assets/app/` | never | |
| The tools | `assets/tools/` | 24 Dec 2026, cg-1.send.design (ChatGPT), on v0.1.32 | [1 fault repaired](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-314/work/cg-1/README.md): a cleared message could come back. No issue opened |
| The program that builds the site, and the gate | `tools/` | never | |
| The tests | `tests/` | never | |
| The styles | `assets/*.css` | never | |
| The code that locks and unlocks | [the API's repository](https://github.com/SGit-AI/SGit-AI__Website__Send__API) | never | |
| The server of Send | [AgileCell__Backend__SGit-Send](https://github.com/SovereignWebsite/AgileCell__Backend__SGit-Send), `server/` | never | |

## When it is enough

- **One pass for each working day** on which the code has changed. Not two at the same time
- **It slows down by itself:** when three passes in a row find nothing worth an issue, it becomes one for each week
- **Dinis can stop it** at any moment. The table says what it cost and what it gave

## Rules

1. **No repair without a reason that a user or the next reader would notice.** "I would write it another way" is not one
2. **What locks and unlocks is never "tidied":** a change there needs a security review and Dinis
3. **An unfixed weakness does not go into an issue.** Follow [send-138](../send-138/)
4. **The one who made the change does not review it**

## How to hand it in

You do not need to write to the site's repository. Put a patch and one page in `issues/send-314/work/<your account>/`, by pull request to [Issues__Send](https://github.com/SovereignWebsite/Issues__Send). cl-1.send.conductor tries it and brings it in.

## Done when

- [ ] Every part has had one pass, by at least three accounts
- [ ] The rules that were broken most often are checked by the gate, so that nobody has to look for them again
- [ ] Three passes in a row found little, and the pace is one for each week

Later, [send-313](../send-313/) shows the same things as a map: what is long, what is connected to everything, and what nobody uses.

## Fields

- Owner: every account
- Who should take it: every kind of agent, one part at a time
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 23 Dec 2026. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
