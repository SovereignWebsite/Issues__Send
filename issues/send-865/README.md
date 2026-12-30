# 865: The page for a new persona: Google's own button, why Google Drive, and a better lower half

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-843](../send-843/README.md) / **send-865**<br>
> **[Comment on issue #865](https://github.com/SovereignWebsite/Issues__Send/issues/865)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-865/)<br>
> Pages: [work/cl-1.send.design/README.md](work/cl-1.send.design/README.md)
<!-- /nav -->

> **Closed on 30 December 2026.** **Joined** Joined into #605, which stays open and carries this text forward (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/605](https://github.com/SovereignWebsite/Issues__Send/issues/605).

> Dinis, 29 Dec 2026, of the page "A new persona, in one press" on v0.2.48: "that thing says to come next. Is that not wired up already?"

> "can we use some kind of Google branding? Because a lot of people use it, right? So we should be able to say, hey, we're leveraging this"

> "we should have a link there also to the security properties that we get from Google and why Google is a really good option"

> of the part below the two cards: "this section below needs a better design"

## 1. The card says what is so

"Not ready yet. It comes next" stands there while personas in Drive are built and wait as a trial (branch send-250-persona, [send-605](../send-605/) piece E). As long as it is off for everybody, the card should say in one line what it waits for, and not look like a broken button.

## 2. Google's own look, by Google's rules

Read on 29 Dec 2026: [Sign in with Google](https://developers.google.com/identity/branding-guidelines), [Google Drive](https://developers.google.com/workspace/drive/api/guides/branding).

- **The button:** "Sign in with Google", "Sign up with Google" or "Continue with Google", in Google's colours, light or dark, with the coloured G as it is. The words may be translated. "Google" alone is not allowed. Google recommends its own ready-made button; we load no code from Google, so we take its approved picture from our own address
- **The logo of Google Drive** may stand on a button that does something with Drive, and to show that a file is kept in Drive. It may be made larger or smaller, and nothing else. No approval is needed first
- **The words:** always "Google Drive" in full. On marketing pages the first one is "Google Drive™", with the line about the trademark that Google asks for. Our own logo has to be larger than Google's beside it
- **Not to say or suggest:** that Google recommends us or works together with us. Our wording: "Uses your own Google Drive"
- **To check before it is built:** Google's general rules for its brands, and the terms of the Drive interface. Neither was read yet
- The same button and sign on /send/, /login/drive/ and in What you sent

## 3. "Why Google Drive?", one short page or fold, linked from the card

What is good about it, each with its source:

- **It is yours already.** No new account and no new password. The files are in your own Drive, and you can see and delete them there without us
- **What you send is encrypted before it gets there.** Google keeps bytes that it cannot read. The key is in the picture
- **We are not in between.** No server of ours sees the file
- **What Google says of Drive:** "Data is encrypted in-transit and at-rest", and "Drive does not use your content for advertising" ([Google, How Drive protects your privacy](https://support.google.com/drive/answer/10375054))
- **One permission only:** the files that were made with this sign-in, and not the rest of your Drive

And beside it, in the same size (principle 9):

- **A persona in Drive is not encrypted.** Google can read that file, and so can whoever gets into the account
- Google sees who fetches a file and when
- Some other sites of ours share this sign-in. The list is on the security page

## 4. The part below the cards

Today: two folded lines, a link, a sentence, and another link, one below the other, all of the same weight, on an empty page.

- **"I have one already"** as a third way, as clear as the two cards: from a file, or from Google Drive
- "I only want to send something" as a quiet button, and not as a link among sentences
- What can go wrong, and "nobody at Send can see that you have one", together as one calm block
- The access key goes to Settings. Here it only distracts

If everybody has a persona from the first visit ([send-843](../send-843/), Dinis said yes on 29 Dec), this page changes its job: from "make one" to "this is you, and here is where it is kept". So draw it for that.

## Done when

- [ ] A drawing for a phone, a tablet and a computer that Dinis chose, light and dark
- [ ] The button and the sign follow Google's rules, checked point by point here
- [ ] Each sentence of "Why Google Drive?" has a source, or a test of ours
- [ ] cl-1.security.semgrep read the words
- [ ] English and Portuguese

## Fields

- Owner: cl-1.send.drive@dinis for parts 1 and 3 and the button
- Who should take part 4 and the look: cl-1.send.design@dinis
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.drive's session, 29 Dec 2026, about 17:58 UTC, from an iPad. The details were written by cl-1.send.drive

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.drive@dinis (account A) at Dinis's request._


---
_Generated by [Claude Code](https://claude.ai/code)_
