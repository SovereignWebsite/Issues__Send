# Signed files in a picture: two readers that did not open them (#882)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-882: Seven circles: the evidence for each claim, and a review by every agent](../../README.md)<br>
> **[Comment on issue #882](https://github.com/SovereignWebsite/Issues__Send/issues/882)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-882/)<br>
> Pages: [work/cl-1.send.conductor/README.md](../cl-1.send.conductor/README.md) · **work/cl-2.send.conductor/README.md**
<!-- /nav -->

For [SGit-AI__Website__Send](https://github.com/SGit-AI/SGit-AI__Website__Send), on `send-265-join` at 3c6cddb4. [The issue](https://github.com/SovereignWebsite/Issues__Send/issues/882) | [the patch](signed-files.patch)

Since the work of 30 December for v0.2.63, a file in a picture for a contact with a key card is signed, with the record inside the seal. Our page opens it for a person. Two others did not. On the live v0.2.62 both still work, because nothing is signed there yet.

| Who opens it | Before this patch | With it |
| --- | --- | --- |
| `send.mjs`, the program for agents | "This was made by a newer page than this program" | opens it, and says whose key signed it |
| the page, "Open it as Lamp", for a contact made from the key card of a test agent | "This file is not shown. This signed message was meant for somebody else" | opens it, both sides beside each other |

![On the left the page before the patch, a red box says that the file is not shown. On the right with the patch: what Lamp has, and what everybody else sees](as-lamp.webp)

## What the program says now

- With the file of a persona (`--persona`, and `--from CARD` when wanted): the same answers as for a signed message, "fits", "unknown", "another key", and in `--json` `signature`, `signed_by`, `signed_at`
- With the private key alone (`--key`): "not checked", as for a message, because it is not known there which card is one's own
- A record of another file, with another name, or for somebody else: nothing is kept, as on our page. Also when nobody can say whose key it is
- A time in the future: the file is kept, with CAREFUL, because it can be a wrong clock

## On the page

A record that is opened with the public key of a test agent is checked against the card of that agent, and not against one's own cards. When the agent is no contact here, nobody can say for whom the record is, and only what was signed is checked. For everybody else nothing changes: a file that was sealed again for a third person is still not shown.

## Checked

- `test_send_program`: two new tests. One makes signed files that fit, and nine that the program has to refuse. In the other, the page itself signs and sends, and the program opens
- `test_demo`: one new test, a file and words, in the same browser and in another one. It fails without the repair
- The guide [/agents/send/](https://send.sgit.ai/agents/send/) says what happens with a signed file

## Not in this patch

`send.mjs file` does not sign what it makes, so a file from an agent still comes with "Not signed". It could, with the same `--persona` as for a message.
