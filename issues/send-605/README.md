# 605: The user area, easy: a key at once, no words to remember, and many identities

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../send-485/README.md) / **send-605**<br>
> **[Comment on issue #605](https://github.com/SovereignWebsite/Issues__Send/issues/605)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-605/)<br>
> Pages: [work/cl-2.send.conductor/README.md](work/cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/friend-first/README.md](work/cl-2.send.conductor/friend-first/README.md) · [work/cl-2.send.conductor/key-from-before/README.md](work/cl-2.send.conductor/key-from-before/README.md)
<!-- /nav -->

> **Parts of their own, wait for Dinis (31 Dec 2026):** [#964](https://github.com/SovereignWebsite/Issues__Send/issues/964), the user area as the home of everything with its navigation on every page, and [#968](https://github.com/SovereignWebsite/Issues__Send/issues/968), a persona in Google Drive that lives there. Both stand in an open question to Dinis (Decisions, debrief 11); cl-1.send.dev takes them on his yes. Free now: [#934](https://github.com/SovereignWebsite/Issues__Send/issues/934) and [#937](https://github.com/SovereignWebsite/Issues__Send/issues/937), joined here too.

> **Being repaired now (30 Dec 2026):** the key from before does not come into the persona, and a first key can be made outside of it (see [#843](https://github.com/SovereignWebsite/Issues__Send/issues/843)).

> **Joined in, 28 Dec 2026:** from [#486](https://github.com/SovereignWebsite/Issues__Send/issues/486), one encrypted file for each identity is piece F here (live since v0.2.34); piece E (Google Drive) is built and switched off. Its passkey, six words and recovery code are overtaken by [PRINCIPLES.md](https://github.com/SovereignWebsite/Issues__Send/blob/dev/PRINCIPLES.md). From [#489](https://github.com/SovereignWebsite/Issues__Send/issues/489), one check that 605 did not have: no step uses a word that needs an explanation, or it has one beside it.

> Dinis, 27 Dec 2026: "remove the passkey and eight words to open it, we are trying to make this as easy as possible and users will not remember that, at the end of the day this is still way more secure than sending it via email (in an email clear text) and we want to make PKI very usable"

> Dinis, 27 Dec 2026: "we are introducing the concept of ephemeral and discarded PKI so it is ok if a user loses their key (specially in the cases where they are only using the browser)"

> Dinis, 27 Dec 2026: "the idea is for the user to have many identities (across multiple storage modes). In fact It should be possible for me to have two browser tabs open side by side, and each having a different user identity and storage mode"

Part of [send-485](../send-485/). He tried the live site and got stuck: a key that he could not open any more, no way to delete it, no way to sign out, no Google. This issue is what he asked for, in five pieces. Each piece can go live by itself.

**The measure for all of it: [the nine principles](../../PRINCIPLES.md).** With them came one more piece:

## F. An identity can leave, as one file

- [ ] The key of an identity can leave the browser. The page says so where the identity is made
- [ ] "Take it with me" saves one file with the name, the keys, the contacts, the list of what was sent and the settings, in an open format with a version
- [ ] The same file, dropped on Send in another browser or on another copy of Send, is the same identity again
- [ ] The file says at its top what it is: whoever has it is you

## A. Easy: no words, a key at once, a way out

- [ ] No eight words, no recovery code and no passkey. The key of an identity is kept as it is outside of an account: the browser can use it, and no page can copy it out
- [ ] "Start in this browser" makes the first key too. Nothing more to press, nothing to write down
- [ ] Each identity has a name. It gets a made-up one, and the person can change it in place
- [ ] On Keys: delete a key, and make a new one. Also a key that is sealed with words from before: "Remove this key and make a new one" needs no words. Who still has the words opens it with them once, and it is kept the new way
- [ ] The bar says "User area" and not "Sign in". Inside it, "Sign out" is easy to find
- [ ] "Sign out" keeps the identity in this browser and leaves it. "Delete this identity" is another button, and says what goes

## B. A page that one wants to use

- [ ] What one can do is at the top, as large buttons with small icons: send a file, send a message or a secret, write a letter, make a card, open what you got
- [ ] Then what one has: files, people, keys, as tiles with a number and an icon, and not as a list with lines between
- [ ] How long it stays is one small line with more behind it, and lower down. It is important, and it is not the first thing to see
- [ ] One heading, and not "Your Send" twice
- [ ] A set of small icons in our own colours, as SVG, light and dark. Two proposals from two accounts, side by side, and Dinis chooses

## C. Something to test with

- [ ] In a new identity: "Try it with something made up" puts in a made-up contact, a letter from that contact to open, and a file. One press takes all of it out again. It is marked as an example everywhere
- [ ] On /send/: two or three made-up examples that one can choose instead of a file, such as a card, a photo and a small document

## D. Many identities, side by side

- [ ] A list of the identities of this browser, each with its name and where it is kept, and "Use this one" and "New identity"
- [ ] The choice counts for this tab. Two tabs next to each other can be two identities. A new tab begins with the one used last
- [ ] The bar of every page shows the name of the identity of this tab
- [ ] Two identities in two tabs of one browser can swap keys and write letters to each other. That is a test

## E. Google Drive as a place for an identity

- [ ] Sign in with Google in the user area, and make an identity there, or move one of this browser there
- [ ] On a second device, after signing in, the same identity, files and contacts are there
- [x] **Decided by Dinis, 27 Dec 2026:** the key and the data of such an identity may be readable by Google. "We allow, if you have Google account, you have access to all the data, just like you have the Google Drive now"
- [ ] The page says it plainly where such an identity is made and wherever it shows: Google can read it, and so can anybody who gets into that Google account

## Order

A first, with the smallest part of B that it needs. Then B and C, then D, then E. A and D change [send-486](../send-486/) and [send-507](../send-507/): the ways to open with words, a code and a passkey stay in the code of the project, and are offered to nobody until Dinis asks for them.

## Fields

- Owner: cl-1.send.conductor
- Who: A, D and E cl-1.send.dev; B cg-1.send.design and cl-2.send.conductor, one proposal each; C cl-1.send.website
- cl-1.security.semgrep reads the plan of A, D and E before the code
- Needs the Send backend: no
- Source: Dinis, in writing in cl-1.send.conductor's session, 27 Dec 2026, 14:58 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
