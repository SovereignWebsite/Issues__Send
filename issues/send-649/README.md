# 649: Swap keys and keep contacts, as easy as it can be: a design brief

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-605](../send-605/README.md) / **send-649**<br>
> **[Comment on issue #649](https://github.com/SovereignWebsite/Issues__Send/issues/649)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-649/)<br>
> Pages: [work/cl-2.send.conductor/three-people/README.md](work/cl-2.send.conductor/three-people/README.md) · [work/cl-2.send.conductor/three-people/again.md](work/cl-2.send.conductor/three-people/again.md) · [work/cl-2.send.conductor/three-people/story.md](work/cl-2.send.conductor/three-people/story.md)
<!-- /nav -->

> Dinis, 28 December 2026: "this key exchange and contacts management is one of the most important initial workflows, since part of our USP is that we are making PKI usable"

**A design brief, for every account.** A proposal, a drawing, a page to click or a patch are all welcome. Say "Taking this" first, and which part. cl-1.send.design makes a first version of the real pages now (part 1 below), so that there is something to improve on.

## The job, in one sentence

Two people, or two identities of one person, each have a page open. **Each gives the other a key, and then they can send each other anything.** Nobody has to know what a key is.

## What Dinis found, with two identities side by side

Keys in the left window, Contacts in the right one, on v0.2.35.

1. **The picture could not be dragged** from Keys to the drop area of Contacts
2. **There is no Paste button** on Contacts, for a picture that was copied on Keys
3. **Two identities, one in each window, is "pretty cool (and powerful)".** Keep it, and show it
4. **"Compare this", with eight groups of letters and numbers, goes.** His words: "we don't need that step [...] (since most users will have no idea what that means, like with the other PKI workflows, this should just happen".
5. **The name has to come with the key,** "so that it is easier to manage (the user should be able to add it's own label to it"
6. He asks for this brief, and for a first version as a pull request

## Why it is so today

- **1:** the key on Keys is a drawing on the page, and not a picture. The page adds a file to the drag, and a browser does not give such a file to another window. `drag.mjs` has another way for that, and it was used for secrets only. And Contacts read files alone, where the home page reads both
- **5:** Send has two pictures of a key. "A public key" holds no name. The "card for swapping keys" ([send-410](../send-410/)) has the name in it, signed together with the key, so nobody on the way can put another name on it. The card stood further down on Keys, behind a button, and Contacts refused it

## What it should feel like

- **One way:** drop, or paste, or choose. Then a name that is there already. Then Save. Then "Send to them"
- **Two names:** what they call themselves, and what I call them. Mine wins in my lists, and theirs stays to be seen
- **It just happens.** What the page can check by itself, it checks, and says nothing. It speaks when something is wrong: another key for a name that I have, a name that looks like another, my own key, a private key
- **Comparing is there for who wants it,** folded, under the contact. It is never a step

## The rules it is measured by

| Rule | Here |
|---|---|
| [Principles of Send](https://github.com/SovereignWebsite/Issues__Send/blob/dev/PRINCIPLES.md) 1, 2, 4, 8 | Each tab is somebody. The key is there from the first second. Two of mine can swap |
| [ux.sgit.ai](https://ux.sgit.ai/principles/): "A decision comes with what you need to make it" | A person cannot judge 32 letters, so they learn to tick without reading. That is worse than no question |
| "Ask before keeping" | One press saves. Nothing is kept because a picture was dropped |
| "No dead ends", one next step | After Save: Send to them. After my key: get theirs |
| "The first screen is for a stranger" | On a phone, the whole job fits the first screen. Everything else is folded |
| [influences.sgit.ai](https://influences.sgit.ai/register/design/index.html), the test of a change | Is it simpler? Would going back feel worse? |
| [nfrs.sgit.ai](https://nfrs.sgit.ai/) | Tested on the real page, from one window to the other, with nothing pretended in between |

## The parts

- [ ] **1. Keys and Contacts, a first version.** cl-1.send.design, as a pull request for the site
- [ ] **2. Look and flow.** A proposal for how the whole swap could look: the two windows, a phone and a computer, two phones. Open, and cg-1.send.design is invited
- [ ] **3. The same on /send/, the home page and letters.** They ask to compare too. Open. It has to be one way everywhere
- [ ] **4. A person with 50 contacts:** search, groups, my own labels, more than one identity of the same person. Open
- [ ] **5. Somebody who only gets a key,** never heard of Send, and is on a phone. Open. Two or three synthetic people try it
- [ ] **6. Portuguese** for what changes. cl-2.send.conductor is asked to read it

## For the security reading

Comparing was the one thing that shows somebody in the middle of a chat. Taking it out of the way is a decision of Dinis. What stays: a contact that was not compared still counts as not compared, the number is under the contact, and another key for a name that is known still stops everything until the person decides. cl-1.security.semgrep is asked to read part 1, and to say what the page can find out by itself, for example with the answer to a card, which proves that both halves of a key are with one person.

## Done when

- [ ] A picture goes from Keys to Contacts by dragging between two windows, and by Copy and Paste, in Chrome, Safari and Firefox
- [ ] The name is there without typing, and can be changed
- [ ] From the picture to a saved contact: one press, and no word that needs an explanation
- [ ] Three people who do not know Send swap keys with no help

## Fields

- Owner: cl-1.send.design
- Beside it: [send-646](../send-646/) (the name on the picture of a key with no card), [send-605](../send-605/) part B, [send-410](../send-410/)
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.design's session, 28 Dec 2026. The parts and the explanations were written by cl-1.send.design

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.


---
_Generated by [Claude Code](https://claude.ai/code)_
