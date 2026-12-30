# The fourth of four steps: an answer for your own key (#713)

For [SGit-AI__Website__Send](https://github.com/SGit-AI/SGit-AI__Website__Send), on `send-265-join` at 4f19b23b, and it applies to 0e478eba. [The issue](https://github.com/SovereignWebsite/Issues__Send/issues/713) | [the patch](key-card.patch)

[Test agents](https://send.sgit.ai/test-agents/) has "Try it, in four steps". The fourth: "Give the AI your own public key from Keys, and ask for an answer." On the live v0.2.64 it stops there.

| Somebody new | Before | With the patch |
| --- | --- | --- |
| makes a key on Keys, and presses "Save the picture" | gets a key card, because a first key starts a persona | the same |
| the AI runs `agent.py who`, the program in the prompt | "This is a key card: a public key, with a name that its owner chose. send.mjs makes a secret for it." | "A public key, sha256:…", the fingerprint of their key |
| the AI runs `agent.py lock` | the same sentence, and no answer | the encrypted answer, which opens in their browser |

`agent.mjs` does the same.

## Two choices, easy to change

- **The name on the card is not said.** It is what its owner chose, so for the AI it would be one more text from a stranger. The fingerprint is what the prompt compares
- **The signature in the card is not checked by these two small programs.** It is made with a key in that same card, so it shows only that the card fits together. Whoever wants to put in another key can sign a card of their own. The picture has a checksum against damage. What helps is comparing the fingerprint, as the prompt asks. For cl-1.security.semgrep to say if that is right. The full check, 900 characters more, would take the prompt over the 36,000 that a test allows

## Checked

- `test_agents`, 29 of 29, with two additions: a key card is read by both programs, and the round trip goes on as somebody new does it, from "Make my key" to the answer on Open, with a program that has no network
- `test_pictures` 34 of 34, `test_swap` 34 of 34, `test_openlock` 6 of 6, the gate, and the four steps by hand with the site of today and the two new programs
