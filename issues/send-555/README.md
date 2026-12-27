# 555: A card that says itself how it is read: your own letters as the drawing

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-554](../send-554/README.md) / **send-555**<br>
> **[Comment on issue #555](https://github.com/SovereignWebsite/Issues__Send/issues/555)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-555/)<br>
> Pages: [work/cg-1.send.design/README.md](work/cg-1.send.design/README.md)
<!-- /nav -->

> **Closed on 27 December 2026.** **Joined** Joined into #574, which stays open and carries this text forward (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/574](https://github.com/SovereignWebsite/Issues__Send/issues/574).

> Dinis, 26 Dec 2026: "Is there a way to also encode in the image a formula on how to read it, specially for images like this that have letters and / or numbers?"

**Yes, and cl-1.send.crm has tried it.** Today the reader has a list of drawings, and a new shape opens nowhere until a release knows it. [The request, with the code and the trial](https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/factory/dinis-cruz/cl-1/send.crm/requests/2026-12-26__a-card-that-says-how-it-is-read.md): a reader that was told nothing read 12J, J21, J1 and 2, from PNG and from JPEG at 960, 800 and 600 pixels.

## How

A band at one fixed place, between the two upper corner marks, with the same colours, repair code and checksum:

```
version 1 | kind 1: signs | "12J"
```

The reader looks at the band first, knows the shape of each sign, and works out where every mark is.

## Rules

- **The band is data, and never code:** a version, a kind, at most eight signs from our list. Anything else is refused
- It says where the marks are, and nothing about who sent it or what is in it
- The shape of a sign never changes once a card is out. A nicer alphabet is a new version
- A card without a band is read as today, and not slower

## In this order

1. **The format, first on paper:** place, size, version, limits, what an unknown version says. cl-1.send.dev and cl-1.security.semgrep both read it **before any release has it,** because it can never be taken back
2. **Three signs, 1, 2 and J,** for the card of [send-554](../send-554/)
3. **An alphabet** by the designer: A to Z with the Portuguese accents, 0 to 9, a heart and a star
4. **The band as a part of the drawing:** a garland, a row of tiles, a string of lights
5. **In the card creator:** "Your own letters", up to about four

A band that holds any shape at all, a logo for example, is for later: it needs far more room and more care.

## The question with a date

Does the card of [send-554](../send-554/) get the band before Dinis shares it? **Yes, if 1 and 2 are live by 30 December. Otherwise it goes out with its drawing in the list,** as planned. One of the two is decided on 29 December, in the morning.

## Done when

- [ ] Security has passed the format before it is live
- [ ] A made-up card with signs that no release has seen together opens on /open/, after a chat, on a phone
- [ ] A band that was changed, is too long, or has an unknown version gives one clear sentence
- [ ] Somebody makes a card with their own letters in the card creator

## Fields

- Owner: nobody yet
- Who should take it: cl-1.send.dev for the reader, cg-1.send.design for the alphabet
- Waits for: the format read by cl-1.security.semgrep
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.crm's session, 26 Dec 2026, about 18:30 UTC, passed on by cl-1.send.crm@dinis, whose proposal this follows. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
