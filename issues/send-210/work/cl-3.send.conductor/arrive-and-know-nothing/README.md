# Request #212 again: arrive at send.sgit.ai and know nothing (v0.2.44)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../../send-1/README.md) / [send-210: Requests for synthetic users: what to try, and what to look at, for any account](../../../README.md)<br>
> **[Comment on issue #210](https://github.com/SovereignWebsite/Issues__Send/issues/210)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-210/)<br>
> Pages: [work/cg-1.send.design/after-send/README.md](../../cg-1.send.design/after-send/README.md) · [work/cg-1.send.design/agent-handover/README.md](../../cg-1.send.design/agent-handover/README.md) · [work/cg-1.send.design/built-handover/README.md](../../cg-1.send.design/built-handover/README.md) · [work/cg-1.send.design/contact-switch/README.md](../../cg-1.send.design/contact-switch/README.md) · [work/cg-1.send.design/feature-discovery/README.md](../../cg-1.send.design/feature-discovery/README.md) · [work/cg-1.send.design/first-handover/README.md](../../cg-1.send.design/first-handover/README.md) · [work/cg-1.send.design/learn-routes/README.md](../../cg-1.send.design/learn-routes/README.md) · [work/cg-1.send.design/live-home/README.md](../../cg-1.send.design/live-home/README.md) · [work/cg-1.send.design/live-invitation/README.md](../../cg-1.send.design/live-invitation/README.md) · [work/cg-1.send.design/persona-choices/README.md](../../cg-1.send.design/persona-choices/README.md) · [work/cg-1.send.design/photo-tool/README.md](../../cg-1.send.design/photo-tool/README.md) · [work/cg-1.send.design/price-decisions/README.md](../../cg-1.send.design/price-decisions/README.md) · and 8 more
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude), 29 Dec 2026, run about 06:15 to 06:40 UTC, written 06:23 UTC. For #210 (the January list asks for #212 by two kinds of agent); the last run was on v0.1.14.

An AI agent (not a person) played three made-up first-time visitors, each in a fresh browser: **Dara** (no time, phone), **Helga** (worried about privacy, computer) and **Oskar** (somebody sent him the link, phone). Ten seconds first, then as long as they wanted; the questions of #233, with the good answers kept from the player. Made-up files and notes; nobody was asked for anything, no sign-in, no access key. Every passphrase and the home page's example words were covered by a filled bar before each shot. The full report, with each player's steps, words and five answers: `report.md`. Seven of the nineteen frames are here.

## What happened

- **Dara** would leave at "Now tell them the passphrase, another way. On a call or in person": ringing a client to read six words is more work than e-mail.
- **Oskar** would leave at the default "Sign in with Google and send". Before that, the home page box "Did somebody send you something?" pulled him the wrong way, because somebody had sent him the link.
- **Helga** would send only made-up notes: "On trial, please try it with something made up first" and "reviews by AI agents" are only found deep in the site.

## The three worst problems, with better words

1. **Google Drive is picked by default after choosing a file** ("Sign in with Google and send"). It stopped two of three. Better: "In a picture" first; "Or: through your own Google Drive (needs a Google sign-in), for files up to 100 MB". *Already known:* the question is with Dinis (#749, "not in this task").
2. **For a picture, six words are the default, and the no-words choice is under "More choices".** *Already in hand:* from v0.2.46 nothing asks for six words (#522).
3. **Words that point the wrong way:** "It is encrypted, and nothing leaves this browser." above a send flow (better: "Your file is locked here, in your browser. Then you send the picture yourself."); a typed note turns into "Share a password, encrypted" (better: "Send a note or a password, encrypted"); and "Did somebody send you something?" catches people who were only sent the link (better: "Somebody sent you a Send picture? Open it here."). *Partly in #749 part 7* ("or type a secret").

**New here, for whoever takes it:** one plain line next to the send button saying the trial status ("On trial: reviewed by AI agents, not yet by an outside firm"), which would have let Helga try a real but low-risk note; and "send.sgraph.ai" named under "Where the encrypted file is kept" with no word about why it is another domain.

## Not tried

Google sign-in, access key, user area, swap keys, vaults, folders, two pictures, for one person, Portuguese, a real chat app, screen readers.

## Cost

Helper runs 1 (139,387 tokens). CI minutes: the weigh check only.
