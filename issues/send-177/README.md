# 177: Decide what the picture says about itself: its type, how it opens, its colours and a checksum

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../send-164/README.md) / **send-177**<br>
> **[Comment on issue #177](https://github.com/SovereignWebsite/Issues__Send/issues/177)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-177/)<br>
> Pages: [work/README.md](work/README.md)
<!-- /nav -->

Part of [send-164](../send-164/), which explains the idea.

## What to decide

**What does a picture say about itself, before anyone opens it?** The page reads this label first. Then it knows what to ask the person for: nothing, a passphrase, or their own key.

| Type | How it opens | Who can open it | Task |
|---|---|---|---|
| **Open** | Drop it on the page | Anyone who has the picture | [send-169](../send-169/) |
| **Passphrase** | Drop it, then type the passphrase | Whoever has the picture and the passphrase | [send-169](../send-169/) |
| **For one person** | Drop it where your key is | Only the person it was made for | [send-170](../send-170/) |

## What we have already

ChatGPT's cards carry [8 public bytes in a small strip](https://newsroom.sgit.ai/articles/the-image-is-the-invitation.html): id, version, design, theme, palette, size, label and a checksum. The newsroom's strip has the length, a checksum, error correction and the colours it uses.

```
 PUBLIC, read first                                        SEALED
 +------+---------+-----------+--------+---------+------+  +---------------------------+
 | mark | version | HOW IT    | design | colours | size |  | the secret, and what kind |
 |      |         | OPENS new |        |         |      |  | of secret it is           |
 +------+---------+-----------+--------+---------+------+  +---------------------------+
 and a checksum over all of it. Also public: until when it can be opened
```

**What is new is how it opens.** Neither of the two has it.

## Where to start

- **What kind of secret it is belongs inside.** The outside says only how to open it, unless the sender chooses to show more. ChatGPT's cards warn about this too, and offer a card that says nothing.
- **A checksum finds damage. It does not prove who made the picture,** and it does not show that nobody changed it. The encryption has to do that, and it has to cover the label too. So nobody can change "passphrase" into "open" without the picture failing to open.
- The label also has the end date, [send-181](../send-181/), and room for things that only a server can enforce.
- The label needs error correction like the rest. ChatGPT's strip has none.
- Leave room for types we do not know yet, and for new versions. An old page that meets a new type says so, and does not guess.
- The same label can go in front of a secret in a link, a QR code or a block of text, [send-68](../send-68/).

## Done when

- [x] One page lists every byte, with an example picture for each type
- [x] The code asks for the right thing for each of the three types
- [x] Tests cover a changed label, a damaged one, and a type that the page does not know
- Dinis looks at it after it is closed

## Not part of this

How the picture looks. That is [send-167](../send-167/).

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026: a type for the picture, next to the controls it has already, and two modes, with and without a passphrase. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
