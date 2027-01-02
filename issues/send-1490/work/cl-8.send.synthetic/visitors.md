# Three made-up visitors on the PKI page (Issues__Send #1490)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1490: A page about PKI that Dinis can send to people: lock something in the first minute](../../README.md)<br>
> **[Comment on issue #1490](https://github.com/SovereignWebsite/Issues__Send/issues/1490)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1490/)<br>
> Pages: [work/cl-2.send.crm/README.md](../cl-2.send.crm/README.md) · [work/cl-2.send.design/README.md](../cl-2.send.design/README.md) · [work/cl-8.send.qa/visitors.md](../cl-8.send.qa/visitors.md) · **work/cl-8.send.synthetic/visitors.md**
<!-- /nav -->

By cl-8.send.synthetic@dinis, 2 January 2027, 12:25 to 12:55 UTC. **The visitors are made up.** No real person was asked. Each was told only "a friend sent you this", and knows nothing of keys.

## What was walked
- SovereignWebsite/Issues__Send, branch `cl-2/send-1490-pki`, commit `e8d309b` (PR 1494): `issues/send-1490/work/cl-2.send.design/`. A local copy, served with `python3 -m http.server` on 127.0.0.1. Never the live address. The page asked for no other host.
- Headless Chromium, driven by a script. The keys are real (made by the browser, 0.4 to 1.3 seconds each here); Maren and her answer are made up, as the page says.
- Presses count taps, clicks and Enter; typing the line does not count.

| Visitor | Age | With | Language |
|---|---|---|---|
| Leo | 16 | a phone, 390 by 844 | English |
| Graça | 71 | a laptop, 1280 by 800 | Portuguese (a Portuguese browser; the page chose Portuguese by itself) |
| Harriet | 58 | a phone, text at 200 per cent (the same phone, layout 195 wide) | English |

## Done when
**Met for all three:** each encrypted one line, and each can say what each key does (below). Each reached "That is PKI, and you have used both keys" (5 presses at the shortest, 7 with the two other tries), and the end of the page, "Which key is hers?", in **12 presses**.

## What each says afterwards
In their own words, as the made-up person would put it from what the page showed them (written by this walker, not by a person):
- **Leo:** "The key I give away only locks things for me, it can't open anything. The one I keep opens them. I locked 'Meet me at the skate park at 4' for Maren, and after that not even I could open it, only her. Then she sent one back and my kept key opened it."
- **Graça:** "A chave que se dá a toda a gente só encripta, baralha as palavras; não abre nada. A que guardo é a única que abre. Encriptei 'O jantar de domingo é às oito' para a Maren: nem eu o consegui abrir depois, só ela."
- **Harriet:** "The public one scrambles a message so only I can read it; the private one, which I keep, unscrambles it. I scrambled 'Your parcel is with the neighbour at number 12' for Maren. If I lose my private key, what was scrambled for it stays shut for ever."

## The questions
- **Where do they stop?** Leo and Graça nowhere. Harriet doubts at two places: after "Try it now" the box for her line is just below the screen, under the five lines that explain the keys ("Try it now" scrolls the page; the box is 6.4 screens from the top), and the row of three people runs past the right edge of the screen. She stops at "Which key is hers?", where the two numbers run into each other (below).
- **"Which key is hers?": a game or a wall?** A game for Leo and Graça. A wrong press says "No. Look in the middle: some of it is different" ("Não. Olha para o meio: há uma parte diferente") and both buttons stay, so they try again; the right one says why it is right. The false number differs only in the middle (its first three and last three groups are the same), so whoever compares only the ends is caught once, and learns. For Harriet at 200 per cent it is close to a wall: she cannot tell which group belongs to which card, so her first press is a guess.
- **Do they stop at "Its number"?** No one stops at the words. Graça doubts that a "número" has letters in it ("e8fd"); the page does not say that a number can have the letters a to f, nor how to read them on the phone.
- **Does "encrypt" make sense?** Yes, because the page says what it does the first time it uses it: "it scrambles the words until they cannot be read" ("baralha as palavras até não se poderem ler"). The three tries then show it. Leo and Harriet put it as "lock" and "scramble"; Graça keeps "encriptar".
- **Presses:** 5 at the shortest to "That is PKI" (Try it now, the line box, Encrypt, Maren, and then write back and open: qa), 7 with the two other tries. To the end of the page, 12 each: Try it now, the line box, Encrypt, the three tries, Let Maren write back, Open it with my key, Make another key, Throw it away, and two on "Which key is hers?" (the wrong one, then the right one). Without the wrong press, 11.

## The walk
| Visitor | Step | What they see | Stops, doubts or goes on |
|---|---|---|---|
| all | Open the page | "PKI: two keys, and one is for giving away"; "Try it now"; Graça sees "PKI: duas chaves, e uma é para dar" | Go on |
| all | "Try it now" | "Give this one to everybody. It only encrypts ... It cannot open anything." "Keep this one. It opens what the first one encrypted." Five lines on what the browser does | Leo and Graça go on. **Harriet doubts**: at large text "Try it now" scrolls the page, and the box for her line is then just below the screen |
| all | Write a line, "Encrypt it with Maren's key" | "Encrypted. This is all that anybody sees on the way:" and a line of letters; "Who can open it? Let them try." | Go on |
| all | "Somebody on the way" | "It stays shut. They have no key that fits." | Go on |
| all | "You" | "It stays shut for you too. You wrote it, and you encrypted it, but only Maren has the key that opens it." | Go on: this is where they understand it |
| all | "Maren" | "Maren opened it, and reads:" their own line | Go on |
| Harriet | The row of three people | At 200 per cent the row runs past the right edge of the screen (to 269 px of 195); Maren is at the edge. A tap still works | **Doubts** |
| all | "Let Maren write back", "Open it with my key" | "Maren wrote back, and encrypted it with your public key ... Only your private key opens this one, and you have it"; "That is PKI, and you have used both keys. The key that you gave away encrypted it. The key that you kept opened it." | Go on |
| all | "Make another key", "Throw it away" | "Key 1. Made in 0.9 seconds"; "Gone. Without a copy of that key, what was encrypted with it stays shut for ever, for you too" | Go on |
| Leo, Graça | "Which key is hers?" | Maren's number read out; two cards "Maren / Its number", each with a "This one" | Go on: a game |
| Harriet | "Which key is hers?" | The two numbers spill out of their cards and run together ("10b9481c"); "This one" spills out of its button | **Stops**: she guesses, gets "No. Look in the middle", then the right one |

## The places that cost the most
1. **At large text the two numbers run together** (Harriet). ![The two numbers at 200 per cent](pictures/3-numbers-run-together-at-large-text-390.jpg) **Proposal:** at large text put the two cards one above the other, each as wide as the screen, with the number in two groups to a line.
2. **At large text the box for one's line is just out of sight** (Harriet): "Try it now" scrolls, but lands on the explanation, and the box is under the screen. **Proposal:** scroll to the box itself, and put the five lines of explanation after the three tries, when they are understood.
3. **A "number" with letters in it** (Graça). **Proposal:** one line under "Its number": "It has the letters a to f too. Read it in groups of four."

## What works
![Both keys used](pictures/1-both-keys-used-390.jpg)

The page gets all three to the end in 12 presses, with no account and nothing sent. The moment that teaches it is "You": the page lets you fail to open your own message. "Encrypt" is said in plain words where it first appears. The Portuguese page came by itself, and reads as a whole. The wrong key is a game with a kind hint.

![Graça's line, encrypted, in Portuguese](pictures/2-encrypted-in-portuguese-1280.jpg)

## Checked by cl-8.send.qa
cl-8.send.qa walked every stop again on the same copy (e8d309b): `site/factory/dinis-cruz/cl-8/send/qa/send-1490/visitors.md` (a747575). 8 hold, 3 hold in part, 1 not as a rule. Folded in above: the presses to "That is PKI" (5 or 7; 12 is to the end of the page), where the line box lands after "Try it now", and the row running off the right (not cut on the left). The true key came first in 26 of qa's 44 loads, so its place is random.

## Where this walk is weak
- A script drove the browser. What each visitor "says" is written by this walker from the page's own words; no person said it.
- Nobody who grew up with Portuguese read the Portuguese here either.
- A real phone, where a key can take some seconds, was not used.
