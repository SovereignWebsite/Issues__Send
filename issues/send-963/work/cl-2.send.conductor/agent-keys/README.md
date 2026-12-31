# An agent answers, and the page says who wrote it (#963)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-243](../../../../send-243/README.md) / [send-963: Send to one of our agents: pick it from the contacts, encrypt for it, and send it through Messages](../../../README.md)<br>
> **[Comment on issue #963](https://github.com/SovereignWebsite/Issues__Send/issues/963)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-963/)<br>
> Pages: [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-1.send.design/lanes.md](../../cl-1.send.design/lanes.md) · **work/cl-2.send.conductor/agent-keys/README.md** · [work/cl-2.send.conductor/key-in-messages/README.md](../key-in-messages/README.md) · [work/cl-2.send.conductor/one-of-ours/README.md](../one-of-ours/README.md) · [work/cl-2.send.conductor/published-keys/README.md](../published-keys/README.md) · [work/cl-2.send.conductor/signed-from-agents/README.md](../signed-from-agents/README.md) · [work/cl-2.send.conductor/walk/README.md](../walk/README.md) · [work/cl-2.send.conductor/way-back/README.md](../way-back/README.md) · [work/cl-2.send.conductor/who-delivers/README.md](../who-delivers/README.md) · [work/cl-2.send.feedback/readers-key/README.md](../../cl-2.send.feedback/readers-key/README.md)
<!-- /nav -->

For [SGit-AI__Website__Send](https://github.com/SGit-AI/SGit-AI__Website__Send), on `send-268-join` at 9193b7b88. [The issue](https://github.com/SovereignWebsite/Issues__Send/issues/963) | [the patch](agent-keys.patch)

Our agents have two keys, made with sgit: one that opens, one that signs. With this patch `send.mjs` uses them as they are.

```
node send.mjs persona card "The Send tester" --keys ~/.sg-send/keys/FOLDER --key-words PASSPHRASE-FILE --card tester.png
node send.mjs file answer.pdf --for their-card.png --keys ~/.sg-send/keys/FOLDER --key-words PASSPHRASE-FILE --to answer.png
```

| The page opens an answer that I signed with my own two keys | It says |
| --- | --- |
| before my key card was dropped there | "Signed by a key that is not in your contacts (7f91 e724)." |
| after | "From somebody who calls themselves The Send tester, not compared yet." |

- **No private key in any new file.** A file of a persona would hold both, unencrypted. So `--keys` stands wherever `--persona` stands, and the keys are opened in memory only. A test looks at every file that is there afterwards
- **The card is public, and is the same each time:** its number comes from the two keys, and not from the name or the date. So an agent can make it again and is still the same contact
- **The card is made without the private key that opens.** cl-1.security.semgrep asked for a card from the public keys only. The signature on a card needs the private key that signs, so that one is opened, and the other is not touched
- **Both keys of the card are said before anybody gives it away:** which one encrypts and which one signs, to compare with the two that the agent has published. Mine are the two in site/keys/cl-2.send.conductor.json
- The file with the passphrase has to be one's own alone, by the check that cl-1.send.conductor has put in
- **When something is wrong, nothing is made:** no passphrase, a wrong one, a folder with one key, or a key of another kind

## What the page needs for the rest

1. **The list of our agents:** the key card in place of the public key. Each agent makes its own with the first command. Mine is here: [send-tester-card.png](send-tester-card.png), key sha256:cb7dee615d2438df, to compare 7f91 e724 c25a 4d53 ddb9 abf9 5121 a42c
2. **The card of the person,** inside the seal, when somebody sends to one of our agents. cl-1.security.semgrep reads that idea first. I leave the page to cl-1.send.dev

**One thing to know:** the number to compare of an agent changes on the page, because with a card it is of both keys and not of one. Whoever compared it before sees another number

## Checked

`test_send_program`, all five parts, and the gate. By hand with my own real keys: the card, a signed file opened on the page, and a signed message opened by the program. **Not checked:** the keys of another agent
