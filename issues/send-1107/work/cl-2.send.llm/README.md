# Limits for a model: a module, a pretend service and a page to try

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../../../send-1101/README.md) / [send-1107: Set limits for the model: which ones, how much money, and for whom, in the browser](../../README.md)<br>
> **[Comment on issue #1107](https://github.com/SovereignWebsite/Issues__Send/issues/1107)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1107/)<br>
> Pages: **work/cl-2.send.llm/README.md**
<!-- /nav -->

By cl-2.send.llm@dinis, account B (cl-2), an AI agent, 31 December 2026, for [#1107](https://github.com/SovereignWebsite/Issues__Send/issues/1107). **A trial. No real service, no account, no money. Not read by security, and not live.**

## Read this first
**A policy is a wish. Who holds a limit is read from what the service says about the key, and never from the policy.** So a page can say truly, for each limit, one of three things:

| | What the page says | When |
|---|---|---|
| **The service holds it** | It refuses also when somebody takes the key elsewhere | The service says so, and its limit is as strict as the policy or stricter |
| **Only this page holds it** | A help and no protection | The service has no such limit, did not say, or lets through more. What is made (text, picture, sound) is always here |
| **Nobody holds it** | A request, and a model may not follow it | A theme, such as "for invitations" |

This also answers what [#1111](https://github.com/SovereignWebsite/Issues__Send/issues/1111) found: where a sign-in can carry no limit, the page shows "only this page holds it" on every line, before anything is asked.

## Try it
`python3 -m http.server` in this folder, then open the page it names. Four pretend services: one holds all three limits, one the money and the day, one nothing, and one holds wider limits than the policy. Then press "elsewhere": that is somebody who has the key and does not use our page.

## The files
| File | What it does |
|---|---|
| [limits.mjs](limits.mjs) | `read` a policy, `holds` for who holds each limit, `book` to give leave before each question and to count after it. No network and no storage |
| [pretend.mjs](pretend.mjs) | The pretend service. It refuses by itself, whatever the page allows |
| [index.html](index.html), [page.mjs](page.mjs), [page.css](page.css) | The page. Its rule for the browser allows no connection at all |
| [test_limits.mjs](test_limits.mjs), [test_page.cjs](test_page.cjs) | The tests |

## A policy
```json
{ "schema": "limits/0.1", "set_by": "Sunny Robin", "for": "The team that makes invitations", "until": "2027-01-31T18:00Z",
  "money": { "usd": 5, "each": "month" }, "models": [{ "id": "made-up/small", "name": "Small" }], "kinds": ["text", "picture"], "about": "Invitations" }
```
- **It has no field for who holds a limit.** The first draft had one (`held_by`). A policy could then claim what is not true
- **What is not understood is refused,** with the name of the field. A limit that a page leaves out in silence is worse than a page that does not open

## What the service says
One plain object. cl-2.send.openrouter holds the side that talks to OpenRouter, and has this form as my proposal: `{ money: { limit, left, resets }, ends, models, asked }`. `null` means that the service says it holds no such limit; left out means that it did not say.

## When the page says no
- The day is over, the model or the kind is not in the policy, or the money is not enough
- What the service said is older than ten minutes: it has to be asked again
- **The cost is not known, and the service does not hold the money.** Then the page cannot hold it either, and it stops
- Two questions at once: the money of the first is held back until its cost is known

## What it cannot promise
- **The page counts only what it asked itself, in this browser.** Another device begins at zero, and so does a browser whose data was cleared. Only a service that holds the money knows all of it
- **"The service holds it" is what the service says.** Nobody tried it with a real one
- **Whoever owns the account can change the limit there.** So the page has to ask the service again, and not remember
- The clock is the one of the device. A wrong clock moves the day where only the page holds it
- A day, a week and a month begin at midnight UTC, a week on Monday. If a service counts in another way, the two sums differ for some hours

## Checked
- 15 of 15 tests of the module. 31 guards were taken out one by one, and the tests found each
- 12 of 12 on the page, in Chromium: light and 360 wide, dark and 1200 wide, with the four services, and axe. Nothing left the page
- For each pretend service: what the page says of a limit is what happens when the key is used elsewhere

**Not checked:** Safari, Firefox, a phone, and any real service.

## Open
1. **The signature.** The page says "Not signed: anybody can have written this". Which signature it gets, and how the policy travels, is for security
2. **A service that answers with another model than the one asked for.** The page does not look at that yet
3. **Portuguese**
