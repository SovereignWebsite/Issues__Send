# A file from an agent says who signed it (#963, point 6)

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
