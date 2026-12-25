# 463: A file in a picture: the swift comes back over the waves, and one can choose between several designs

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-280](../send-280/README.md) / **send-463**<br>
> **[Comment on issue #463](https://github.com/SovereignWebsite/Issues__Send/issues/463)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-463/)
<!-- /nav -->

> Dinis, 25 Dec 2026: "did you see the design for the image send of large megabytes that had the swift in the middle of the image (we also need to support multiple designs)"

![Three pictures that each hold a made-up file of 5 MB: the folded swift over paper waves, in pale paper, at night and at dusk](https://raw.githubusercontent.com/SovereignWebsite/Issues__Send/dev/issues/send-280/work/waves.jpg)

He chose this look on 24 December ([send-280](../send-280/)): "I like the 5 megabyte ones with the origami. That actually is really cool". The code that went live draws the waves without the swift. Night, dusk and a person's own photo are in the code too, and no page offers them.

## What the person sees

- **The swift over pale paper waves is what one gets,** with nothing to choose first
- Beside the finished picture, **"Another design"**: small pictures of each one. A press makes the picture again with that design, in about a second. The file, the words and the key stay the same
- The designs to begin with: the swift on paper, at night and at dusk; the waves alone; and one's own photo
- The name of a design says nothing about the file or the sender

## How

- **A list of designs in one place:** a name, the colours of the card, and a function that draws. A new design is one entry and one test, and needs no change to the format: the reader never looks at the drawing
- The swift is drawn by arithmetic, as the waves are, from the shapes of the logo ([send-348](../send-348/)). No picture is loaded
- An own photo is drawn only as dots, so nothing hidden in that photo comes along ([send-450](../send-450/))
- The card keeps its two grounds, because the page that opens a picture knows by them that a chat made a photo of it

## Done when

- [ ] The picture that one gets has the swift, for a file of 1 KB, 1 MB and 20 MB, and opens again byte for byte
- [ ] One can choose another design after it was made, with the keyboard too, and at 320 pixels
- [ ] Each design is tested by the same test, which goes through the list
- [ ] /open/ still says it plainly when a chat made a photo of any of them
- [ ] The pages do not get heavier

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: cl-1.send.conductor@dinis
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 25 Dec 2026, 17:32 UTC, and 24 Dec, 17:40 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
