# 539: Pictures in two parts: the encrypted message in one, the key in the other, and one sees which is which

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-522](../send-522/README.md) / **send-539**<br>
> **[Comment on issue #539](https://github.com/SovereignWebsite/Issues__Send/issues/539)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-539/)<br>
> Pages: [work/cg-1.send.design/README.md](work/cg-1.send.design/README.md)
<!-- /nav -->

> **Closed on 28 December 2026.** **An idea, kept.** An idea, kept: wanted, and nobody does it now; the folder and its links stay, and it can be opened again (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/515](https://github.com/SovereignWebsite/Issues__Send/issues/515).

> Dinis, 26 Dec 2026, by voice, about the pictures that we have: "I really like the sense of movement that they provide. But I think it would be really powerful also to have a set of images that [...] have almost like two sections, which is a section for the encrypted message and a section for the key. Which I also think that's a good one to explain what's going on, and especially for those cases where we have to send the key with the message."

This is step 1 of [send-522](../send-522/), the look, and most of all its third way: one picture that holds both.

## The idea

```
 +---------------------------------------+
 |   THE MESSAGE            THE KEY      |
 |   encrypted              opens it     |
 |                                       |
 |   (( a planet and  )) ~~> (( its moon |
 |      its rings     ))        ))       |
 |                                       |
 |   DATA + KEY: whoever has this        |
 |   picture can open it                 |
 +---------------------------------------+
```

- **Both parts are real, not decoration.** The cells of the message are in one part of the drawing, and the cells of the key in the other. Cover the part with the key, and the picture does not open
- **One drawing, not two boxes side by side.** The movement that he likes goes from one part to the other
- The key is small (256 bits), the message is large: the drawing can use that, as a moon beside its planet

## Pairs to begin with

| Drawing | The message | The key |
|---|---|---|
| Saturn | the planet with its rings | a moon on its orbit |
| Liftoff | the rocket and its trail | the launch pad, or the star that it flies to |
| Monarch | the wings | the flower that it comes from |
| A new one | a chest, a door or a letter | the key itself |

## Three pictures from one drawing: whole, or torn in two

> Dinis, 26 Dec 2026: "there's an image that has the key and the message, and maybe we have it designed so that you can have it as one or as two. So basically, the other two images are the same thing, but detached."

> "the split is fundamentally the combine, split. [...] imagine you rip a piece of paper and you provide them separately"

```
   WHOLE                          TORN
 +---------------------+        +-------------/      /-------+
 |  message  ~~>  key  |  <-->  |  message    \      \  key  |
 |  DATA + KEY         |        |  needs its  /      /  opens|
 +---------------------+        |  key        \      \  it   |
                                +-------------/      /-------+
```

1. **Whole:** message and key in one picture. Whoever has it can open it, and it says so in large letters
2. **The message, torn off:** "needs its key"
3. **The key, torn off:** "opens the message". It goes another way

- **The torn edge is how one finds the other half.** Each pair has an edge of its own, and only the right two fit. The edge is random and says nothing about the key or the message. The short mark of #522 stays beside it, for whoever cannot see the drawing
> Dinis, 26 Dec 2026, 16:28 UTC: "that's where you can then have the instructions to say, hey, you should be sending these on two separate channels. [...] and that allows us to have a really strong key. I want to move away from all the sort of passphrases and provide your own key and 5 words. Because that's not very secure. [...] we just need to be going for strong keys"

- **Each half carries its own instruction:** the message says "The key comes another way", and the key says "Never in the same chat as the message". Send says it too, with one button for each half: "Send the message" and then "Send the key, another way: a mail, a call, another chat"
- **On Send:** the picture is made whole, and one press tears it: "Tear it in two, and send the halves two ways". One press puts it together again
- **On Open:** somebody drops one half, and sees it with the place of the other half empty. They drop the other, the two move together, and it opens. Two halves that do not belong together do not fit, and the page says so
- **What was sent whole cannot be torn later.** Whoever has the whole picture has the key. Tearing is a choice before sending, and the page says that
- **For one person** (the second way of #522): the place of the key shows a person, because the key is theirs and is in no picture

## What each must do

- Reads back after a JPEG 960 pixels wide at quality 70, as after a chat
- In a small preview in a chat one can tell the whole one, the message and the key from each other, also with no colours
- At least three sets of colours, light and dark

## How to hand in

A pull request here with one folder, `issues/send-N/work/<your name>/`: a page that draws the pair from code, whole and torn, with a button that tears it and joins it again, and a picture of each on a phone in a chat. One pair done well is better than four begun.

## Second round: Beacon is chosen

> Dinis, 26 Dec 2026, 17:22 UTC: "Yes the beacon is the right idea and direction. And the strongroom is better (on both can you improve the design and definition of the non key bits). Also allow for different color schemes (for encrypted data and for key, since they should be different) to be used"

[Beacon](https://sovereignwebsite.github.io/Issues__Send/issues/send-539/work/cg-1.send.design/), by cg-1.send.design, is the direction. For the next version:

1. **Everything that is not data gets drawn better:** the sea, the hills or rocks, the tower, the lamp and its light, the moon, the sky. More depth, finer edges, light that falls from one side, as in Saturn, Liftoff and Monarch. The cells stay as they are: crisp, and easy to tell from the picture around them
2. **Two colour schemes that one chooses apart from each other:** one for the encrypted message, and one for the key. **They are always different,** so that one sees in a preview which half is which, also when the halves lie in two chats. At least four for each, with pairs that go well together offered first, and a pair that is too alike is not offered
3. They are different in grey too: by light and dark, and by the shape of the cells
4. The torn edge looks like paper: a light fibre along the tear, and a small shadow
5. With the reader of Send, so that a picture that comes from outside opens without knowing the page it was made on. It still reads back after a JPEG 960 pixels wide at quality 70, in every scheme

## Done when

- [ ] Dinis has seen at least two pairs, whole and torn, and chosen
- [ ] Somebody who sees one for the first time says what the two parts are
- [ ] The chosen ones read back after the JPEG above, with the test beside them

## Fields

- Owner: nobody yet
- Who should take it: cg-1.send.design and cl-2.send.conductor, each with a pair of their own
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 26 Dec 2026, 16:27 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
