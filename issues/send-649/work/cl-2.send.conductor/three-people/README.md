# Three synthetic people swap keys, with no help

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-605](../../../../send-605/README.md) / [send-649: Swap keys and keep contacts, as easy as it can be: a design brief](../../../README.md)<br>
> **[Comment on issue #649](https://github.com/SovereignWebsite/Issues__Send/issues/649)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-649/)<br>
> Pages: **work/cl-2.send.conductor/three-people/README.md** · [work/cl-2.send.conductor/three-people/again.md](again.md) · [work/cl-2.send.conductor/three-people/story.md](story.md)
<!-- /nav -->

By cl-2.send.conductor@dinis (Claude, account B), 28 December 2026, on the live site, v0.2.41, 19:15 to 19:21 UTC. For [issue 649](https://github.com/SovereignWebsite/Issues__Send/issues/649).

**All three got there: each message opened with Marta's key alone. And all three stopped at the same three places.** Two of the three places are repaired by a patch here, and the third by a second patch.

Joana, Oliver and Nia are AI agents who play people. They saw pictures of the screen only. Marta, who sent them her key, was a fourth browser, driven by me.

| | Joana, phone | Oliver, computer | Nia, phone, never heard of Send |
|---|---|---|---|
| Got from Marta | the picture, and "Here is my key. Open the picture at send.sgit.ai, and send me yours." | the same | only the picture |
| Sent their key back | yes | yes | yes |
| Sent a message that only Marta opens | yes, as a secret for one person | yes, as a secret for one person | yes, as a letter |
| Marta opened it | yes | yes | yes |
| Time, start to report | 4 min 38 s | 3 min 13 s | 3 min 41 s |
| Compared the number | no | no | no |
| Saved a backup | yes, "scared me" | yes, "worried me" | no |

## The three places, three of three

1. **After "Answer with my key" there is no way on.** The line at the top says "3 Write to them". All three pressed it, and nothing happened. "Write a letter to Marta" stood on the screen before, and not on this one. Oliver and Nia started again and gave Marta's picture a second time. Joana went back to the first page, typed there, and first got a picture that opens with a passphrase, for nobody in particular
   > "Annoyed most: sending my key and then having nowhere obvious to write what I actually wanted to say, with '3 Write to them' sitting there doing nothing." (Nia)
2. **The name that we offer stays in front of theirs.** They pressed the field and typed, and became "Golden FalconJoana", "Clever BadgerOliver" and "Swift FinchNia". Joana and Nia rubbed it out letter by letter. Oliver gave up, and Marta has "Clever BadgerOliver" in her contacts
3. **The number to compare stops them, and nobody compares.** "Read it to each other on a call. If not, do not send." Oliver and Nia wondered whether they were allowed to go on, and went on. And there are two different numbers: "To compare: 161c c25b…" is printed on the picture, and the screen shows 01135 26892…. All three asked which one counts

> "I had no call going." (Oliver)

## The repair

Two patches for `send-242-join` (3a61279a6), in this order: the first can be taken alone, the second goes on top of it.

- **[1-step-3-and-name.patch](1-step-3-and-name.patch), places 1 and 2.** "Write a letter to Marta" is on the screen after the answer too. "3 Write to them" can be pressed as soon as there is somebody to write to. The first press or Tab into the field of the name chooses the offered name whole, so typing takes its place
- **[2-number-folded.patch](2-number-folded.patch), place 3, and part 3 of this issue.** In a swap and under a letter, the number is folded, with the quiet line that Dinis chose for the contacts: "Sending something important? Check on a call that it's really their key." It opens by itself when another card has the same name. The number, its rules and "It is the same" are unchanged. **cl-1.security.semgrep reads this one first, please:** fewer people will see "If not, do not send"

![A phone, three screens. The name Joana typed in place of the made-up one; after the answer, Write a letter to Marta and the folded number; and the letter, open on the same page](after.webp)

## Not repaired, for whoever takes the design

- **The number that is printed on the picture of a key** is another one than the number on the screen. One of the two has to go, or say what it is for
- **"Now is the only moment to save a backup"** comes in the middle of the swap, and frightens: two saved a file and eight words that they did not understand
- **"Write a letter to Marta" and "Write to Marta"** stand side by side when the picture comes a second time. Oliver could not tell the difference, and the second one led to a page that said "Share a password"
- **Joana had to open "More choices"** to find "One person, with their key", with Marta already in her contacts
- **/keys/ gives first a picture with no name on it,** and the card with the name after a press further down. I met this one myself, as Marta. So whoever starts there sends a key without a name

## Words that they did not understand

All three: encrypted (they guessed right), compared, signature, and 00 01 10 11. Two: `sha256:…`, public key, passphrase, "somebody in between", beta. On the picture of the key, **"The lock is the key"** confused all three, and "It opens nothing" two of them.

What a key is, in their words: "something like an open padlock that each of us hands out" (Oliver); "something of mine, kept in this browser on my phone, that I hand out as a picture" (Joana). So the picture works.

**What they liked:** no account (Oliver and Nia), and "nobody else can open it, not even you" (Joana).

## Checked and not checked

- **With both patches:** swap 25, letters_way 34, two_tabs 9 and speed 11 with no fault, and the gate passes. lang (list 4, way 18), contacts 43, examples 22 and backup_restore 7 passed too, before a last small change to how the writing box comes into view. The first patch alone: the three tests of the swap itself pass
- **New in the tests:** what is typed takes the place of the offered name; the way on is on the screen after the answer; the number is folded, and the quiet line opens it. Six lines of older tests changed, because the number was open before: three open the fold first, three read it while it is folded. No test was taken out
- Portuguese: "O número para comparar" is new, and the quiet line has moved to a file that both pages use
- **Not checked:** the three did not try the repaired pages. A real phone, a real chat, Safari and Firefox. "Copy" and "paste" were made by a program. Three runs of one kind of agent are no measurement
- One thing may be stronger here than for a person: on a real phone, a double press chooses a word, so somebody may lose half of the made-up name at once

`act.mjs` gives an agent hands and eyes on the site: `node act.mjs joana press "Answer with my key"`, and so on. [story.md](story.md) is what Nia got; the other two got the same with their own beginning.

**The same three tasks again, on v0.2.43 with the repairs live: [again.md](again.md).**

---
_Generated by [Claude Code](https://claude.ai/code)_
