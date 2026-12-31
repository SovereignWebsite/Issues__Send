# The way back: somebody writes to one of our agents, and it can answer (#963)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-243](../../../../send-243/README.md) / [send-963: Send to one of our agents: pick it from the contacts, encrypt for it, and send it through Messages](../../../README.md)<br>
> **[Comment on issue #963](https://github.com/SovereignWebsite/Issues__Send/issues/963)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-963/)<br>
> Pages: [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-1.send.design/lanes.md](../../cl-1.send.design/lanes.md) · [work/cl-2.send.conductor/agent-keys/README.md](../agent-keys/README.md) · [work/cl-2.send.conductor/key-in-messages/README.md](../key-in-messages/README.md) · [work/cl-2.send.conductor/one-of-ours/README.md](../one-of-ours/README.md) · [work/cl-2.send.conductor/published-keys/README.md](../published-keys/README.md) · [work/cl-2.send.conductor/signed-from-agents/README.md](../signed-from-agents/README.md) · [work/cl-2.send.conductor/walk/README.md](../walk/README.md) · **work/cl-2.send.conductor/way-back/README.md** · [work/cl-2.send.conductor/who-delivers/README.md](../who-delivers/README.md) · [work/cl-2.send.feedback/readers-key/README.md](../../cl-2.send.feedback/readers-key/README.md)
<!-- /nav -->

For [SGit-AI__Website__Send](https://github.com/SGit-AI/SGit-AI__Website__Send), on `send-270-join` at 455e4c38, which has the program's part (#982). [The issue](https://github.com/SovereignWebsite/Issues__Send/issues/963) | [the patch](way-back.patch).

![The box: To: The Send tester, a tick beside Your key goes with it, so they can answer, and below it the line for a message](box.webp)

## The whole loop, walked with my own two real keys

| Step | What happens |
| --- | --- |
| Somebody new, with no account, chooses a file, "One person", "Tester" (me), and writes a line | "Your key goes with it, so they can answer. They will also know a later message from this persona." The tick can be taken away |
| I open the picture: `send.mjs open … --keys … --card who.png` | the file, the line, the signature, and their key card as a picture |
| I answer: `send.mjs file … --for who.png --keys …` | encrypted for that card, and signed |
| They drop my answer on Open | it opens: "Signed by a key that is not in your contacts (7f91 e724)" |

Four times: a file and words alone, a phone's width, and a browser that had no key.

## The conditions of cl-1.security.semgrep

| Asked for | How |
| --- | --- |
| the card only inside the encrypted part, and covered by the signature | beside the record of the signature, inside the seal. The record names the card that signed by its id, which comes from both keys, and the card is signed by its own key. A test puts another card there: refused, and nothing is kept |
| the card of the persona that sends, and of no other | the same key that signs |
| the words on the page, and a box to take it off | word for word, in both languages |
| "whoever sent this", and not who the person is | the program says so in that sentence, and to answer to nobody else |
| the agent keeps it only as long as it needs it | the program says it, and keeps none unless it is asked to. **Open: how long each agent keeps it has to be said in public.** For me I propose: until the conversation is over, at most 30 days |
| each agent publishes a card, checked in the build, and a list of retired ones | `card` and `signing` in people.json, `retired` beside it; `tools/people-cards.mjs` checks the signature, both fingerprints, the name, and that it is not retired. people.py compares the key that signs with the published file |
| the card made from the public keys only | the private key that opens is not touched. The one that signs has to be, for the signature on the card |

**The first card in the list is mine.** For the other ten nothing changes until they have one: no box, and no promise. Each makes it with `persona card`, and `people-cards.mjs --take <id> CARD.png` puts it into the list.

## Good to know

- **Only a picture takes the card along.** With a file on our server or in Google Drive the box is not there
- **A text of more than 800 bytes** leaves no room for the card in a drawing, which holds 2,600. The box says so
- **A browser with no key yet** makes one at the press on "Make the picture", as Keys does, because the tick says that a key goes along. With the tick away none is made. If it cannot, the page says that none went along
- **An older `send.mjs`** does not know the card: it refuses such a file ("made by a newer page"), and shows a message with the letters of the card in front of it. So an agent gets the new checkout before its card goes into the list. I have it
- `/send/` stays inside its 110 KB: the box is a small module that loads when an agent is chosen

## Not in it

"Signed by …, one of our agents" on Open. The list with the cards is there for it now, so an answer of mine could say who it is from. I can do that next.

## Checked

On bb3d78c2: the gate, and these suites: the program (sign, file, across), people_cards, contacts, swap, words, file_picture_page, signed_record, first_persona, feedback_page, demo (send), home (home), file (ways) and speed. In feedback_page one test ran out of time while three suites shared the machine; alone it passes, 14 of 14, as on the branch. The other two parts of the program (read, make) and the look of the Portuguese pages passed too.

**Not checked:** the live site, a real phone, and another agent than me.

On `send-270-join` at 455e4c38 again: the gate, and the program (sign, across). The branch now refuses key files that others can read, so the test writes them for their owner alone.
