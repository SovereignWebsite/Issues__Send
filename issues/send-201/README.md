# 201: See if people come back over months, with a random number on their own device

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-200](../send-200/README.md) / **send-201**<br>
> **[Comment on issue #201](https://github.com/SovereignWebsite/Issues__Send/issues/201)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-201/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** Returning visitors measured over months: kept under counting in 206. See also [send-206](../send-206/).

**Decided by Dinis, 22 Dec 2026, by voice:** we want to see whether people come back, over months. We know a device, and not who the person is.

Part of [send-200](../send-200/).

## What to do

The first time that somebody comes, their browser makes a random number and keeps it. Each visit sends that number, sealed, with the rest of the note. So we can see that the same browser came back in March, and what it did then.

```
 THEIR BROWSER                                  WE RECEIVE, SEALED
 makes a random number once, e.g. 7f3a...  -->  7f3a: visit, 22 Dec, from LinkedIn
 keeps it on that device                   -->  7f3a: made a secret, 22 Dec
                                           -->  7f3a: visit, 4 March
 no name, no email, no address                  we never learn who 7f3a is
```

## What we do not collect

- No internet address, name, email or account. The host of the page and the server that takes the note see an address, as every server does, and we do not keep it with the number.
- No fingerprint of the device. If the number is deleted, the person is new to us, and that is fine.
- Nothing about what is inside a secret or a file.

## Rules

- **The sender and the recipient are never joined.** What somebody opens is not linked to who made it.
- **The number is never joined with a payment, a Google account or a key.** Each of those knows a person.
- **One number for each site, for our own use only.** No other company gets it.
- Proposed: a new number after 12 months, and the notes older than that become totals.
- Proposed: in "This tab" there is no number, because that way promises to keep nothing.
- A person can see the number, delete it, and switch it off. Do Not Track and Global Privacy Control switch it off too, as on the newsroom.
- It is a little unreliable, by design: a second device or a cleaned browser counts as a new visitor.

## What we have to say honestly

- **We can no longer say "no tracking".** A number that lasts for months follows a device. We can say what is true and still unusual: we do not know who you are, we do not keep your address, and nobody else gets anything. [send-179](../send-179/) has the new sentences.
- **We may have to ask first.** The law treats a number like this as a cookie, wherever it is kept. The United Kingdom allows statistics without asking, if people are told and can say no, but [not for following users](https://marketinglaw.osborneclarke.com/advertising-regulation/new-exceptions-explained-in-ico-final-guidance-on-storage-and-access-technologies-could-online-advertising-be-next/). Whether this number fits is not clear, and other countries have their own rules. **Somebody who knows the law answers this before it goes live.**

## Done when

- [ ] We can see how many devices came back after a week, a month and three months, and what they did
- [ ] The person can see the number, delete it and switch it off, and a test proves each one
- [ ] A test proves that a note never holds an address, a name, or anything from inside a secret
- [ ] The privacy text says it, and somebody who knows the law has said that it is enough
- [ ] Somebody from outside has reviewed it, and we publish what they found

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: [send-179](../send-179/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
