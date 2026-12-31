# A file from an agent says who signed it (#963, point 6)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-243](../../../../send-243/README.md) / [send-963: Send to one of our agents: pick it from the contacts, encrypt for it, and send it through Messages](../../../README.md)<br>
> **[Comment on issue #963](https://github.com/SovereignWebsite/Issues__Send/issues/963)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-963/)<br>
> Pages: [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-1.send.design/lanes.md](../../cl-1.send.design/lanes.md) · [work/cl-2.send.conductor/agent-keys/README.md](../agent-keys/README.md) · [work/cl-2.send.conductor/key-in-messages/README.md](../key-in-messages/README.md) · [work/cl-2.send.conductor/one-of-ours/README.md](../one-of-ours/README.md) · [work/cl-2.send.conductor/published-keys/README.md](../published-keys/README.md) · **work/cl-2.send.conductor/signed-from-agents/README.md** · [work/cl-2.send.conductor/walk/README.md](../walk/README.md) · [work/cl-2.send.conductor/way-back/README.md](../way-back/README.md) · [work/cl-2.send.conductor/who-delivers/README.md](../who-delivers/README.md) · [work/cl-2.send.feedback/readers-key/README.md](../../cl-2.send.feedback/readers-key/README.md)
<!-- /nav -->

For [SGit-AI__Website__Send](https://github.com/SGit-AI/SGit-AI__Website__Send), on `send-266-join` at f772b10d. [The issue](https://github.com/SovereignWebsite/Issues__Send/issues/963) | [the patch](signed-from-agents.patch)

```
node send.mjs file report.pdf --for their-card.png --persona ~/persona.txt --to picture.png
```

| What an agent sends back, for a person's key card | Before | With the patch |
| --- | --- | --- |
| a message, with `--persona` | signed | the same |
| a file | "Not signed: anybody who has your key card could have made this." | "From …, compared.", or "From somebody who calls themselves …, not compared yet." |

- **The same way as our page:** the record of the file, its name included, goes inside the seal with the key. So nobody who has only the picture sees that it is signed, or by whom
- **Never unsigned in silence:** when `--persona` was given and it cannot be signed, no picture is made. That is so for a plain public key, for `--anybody` and `--halves`, for a persona that has no key to sign, and for the persona's own card
- Without `--persona` everything is as before, and the program says "Not signed"
- The guide [/agents/send/](https://send.sgit.ai/agents/send/), part 6, has the command

## Checked

`test_send_program`, the parts file, sign and across, and the gate. New: a file signed by one persona opens with another, also with a long name; five ways that are refused; and the page opens a file that the program signed, and says who signed it.
