# 152: Decide which code is locked down and which can change freely

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-139](../send-139/README.md) / **send-152**<br>
> **[Comment on issue #152](https://github.com/SovereignWebsite/Issues__Send/issues/152)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-152/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** Locked and free code levels: part of the components idea in 139, which nobody builds now. See also [send-139](../send-139/).

Part of [send-139](../send-139/), which explains the idea.

## What to decide

Every part of the code belongs to a level. The level says how often it should change, who has to review a change, and who signs it off.

## Where to start

- **Five levels, agreed with Dinis on 22 Dec 2026.** He called the first four "perfect", and added pages:

| Level | What is in it | Changes | Before a change goes live |
|---|---|---|---|
| **core** | Encryption, keys, opening a file, the large file upload | Rarely, for a bug | Reviews by three different kinds of agent, all tests, and Dinis |
| **components** | Mature parts that several sites use, such as the file box, the QR code and the meter | Now and then | One review by another kind of agent, and the tests of every site that uses it |
| **blocks** | Screens, steps, text and layout of our own sites | Often | The tests, and a quick look |
| **pages** | Which blocks go where, with the page's user story, navigation and mock-ups | Very often | The tests. The lightest of all |
| **custom** | What belongs to one customer | Whenever the customer wants | The customer's own yes, and the tests |

- Dinis named the two ends: the encryption must be reviewed "ridiculously", and code for a customer should be easy to change. He also named the main file upload: "do it once, do it right, and very rarely change".
- **A page is a stack of blocks.** Dinis: even the main homepage "is just a combination of blocks". A block uses components, and components use core. It never goes the other way:

```
 HOMEPAGE
   block: title and what Send does
   block: send a file        uses the file box (component), encryption (core)
   block: how to hand it over    uses the QR code (component)
   block: what happens next

 ANOTHER PAGE, OR A CUSTOMER'S: the same parts, other blocks, another order
```

- The reviews themselves are planned in [send-128](../send-128/) and [send-130](../send-130/). Use the same words.

## Done when

- [ ] Every file of today's site and of the encryption API has a level, in one list that a program can read
- [ ] Each level says who reviews, who signs off, and which tests must pass
- [ ] The sign-offs for each level have been tried on one real change

## Not part of this

Making a program check it. That is [send-154](../send-154/).

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: [send-140](../send-140/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
