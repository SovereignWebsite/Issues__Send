# 169: The simple way: a picture that opens on its own, or with a passphrase

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../send-164/README.md) / **send-169**<br>
> **[Comment on issue #169](https://github.com/SovereignWebsite/Issues__Send/issues/169)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-169/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** Pictures that open alone or with a passphrase shipped from v0.1.6, with choices of who can open it in v0.1.11. See also https://send.sgit.ai/versions/.

Part of [send-164](../send-164/), which explains the idea.

## What to do

For someone who has no key. The sender chooses one of two modes, and the page says in one sentence what each one means.

| | Without a passphrase | With a passphrase |
|---|---|---|
| The recipient | Drops the picture on the page and reads it | Drops the picture, and types the passphrase |
| Who can read it | **Anyone who has the picture** | Only someone who has both |
| What the sender does | Sends the picture | Sends the picture, and says the passphrase another way: "by the way, you also need this" |
| Good for | A place that only the right people can see | Everything else |

## Where to start

- **Without a passphrase, the key travels inside the picture.** It hides the secret from a glance, and from nothing else. Say so where the sender chooses, in plain words.
- **With a passphrase, a program can try as many as it likes** on a copy of the picture, with nobody to stop it. So the page suggests a passphrase of random words, and makes each try slow. A person can type their own, and the page says when it is too weak.
- Never put the passphrase in the picture or in the same chat. The page has to make the right way the easy way.
- The picture says which mode it is, so the page knows whether to ask. That is [send-177](../send-177/).
- The newsroom's prototype makes a random key and shows it next to the picture. That is a third way to do it. Say whether we still need it.
- Offer the better way at the end: "next time, ask them for their key".

## Done when

- [ ] Both modes work, and the sender can say what the difference is after using the page once
- [ ] Two people who have never seen Send can do it on the phone with each other
- [ ] The suggested passphrase is strong enough, with the sum written down
- [ ] A wrong passphrase gives a clear message, and never a wrong secret
- [ ] The page never shows the picture and the passphrase in a way that both get copied together

## Decided

- **The passphrase is on when the page opens, and the sender can switch it off** (Dinis, 22 Dec 2026). How many people switch it off tells us how they want to use it. How we count that without tracking anyone is [send-179](../send-179/).

## Not part of this

Public keys. That is [send-170](../send-170/).

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: [send-68](../send-68/), [send-177](../send-177/). For pictures also [send-166](../send-166/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026, the two modes included. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
