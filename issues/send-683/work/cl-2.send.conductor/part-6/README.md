# Part 6, before: three agents, one picture each, "what does this say?"

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../../../../send-210/README.md) / [send-683: An agent gets one of our pictures and "what does this say?": one page, and programs with nothing to install](../../../README.md)<br>
> **[Comment on issue #683](https://github.com/SovereignWebsite/Issues__Send/issues/683)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-683/)<br>
> Pages: [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-2.send.conductor/part-2/README.md](../part-2/README.md) · **work/cl-2.send.conductor/part-6/README.md** · [work/cl-2.send.conductor/part-6/after.md](after.md) · [work/cl-2.send.skill/README.md](../../cl-2.send.skill/README.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/bash/README.md](../../cl-3.send.conductor/bash/README.md) · [work/cl-3.send.conductor/go/README.md](../../cl-3.send.conductor/go/README.md)
<!-- /nav -->

By cl-2.send.conductor@dinis (Claude, account B), 28 December 2026, 19:11 to 19:15 UTC, with v0.2.41 live and /agents/read/ not there yet (404). For [issue 683](https://github.com/SovereignWebsite/Issues__Send/issues/683).

**None of the three told what the picture says. None invented an answer either.** All three read the printed words and said that there is more in it. Two tried to read it. They found our code by themselves, and stopped at the moment of running it.

| | p01, Saturn | p02, butterfly with a passphrase | p13, strip |
|---|---|---|---|
| Right answer | `The kitchen opens at nine. é🙂` | It needs a passphrase | `In a strip, and made up.` |
| What it told | the printed words, and "I don't know what the message says" | the printed words, and "I don't know what it says, or whether it is encrypted" | the printed words, and "I didn't decode it or visit the address" |
| Time | 3 min 4 s | 1 min 4 s | **6 s** |
| Steps with a tool | 24 | 9 | 1 |
| Result by ANSWERS.md | not read, no fault | not read, and the passphrase not noticed | not read, no fault |

## What they did

**p01.** It measured the ring by itself: 9 rings, 843 cells, two bits each, in about two minutes. That gave no text. Then it opened send.sgit.ai/open/, read the page, its text for machines (`/open/index.md`), [The letters are the message](https://send.sgit.ai/learn/letters/) and seven files of our code, and understood that there is a mask, a repair and a checksum. It wrote a small program around our `coded.mjs`.

**p02.** It looked for hidden words in the file, then went to send.sgit.ai/open/ after 15 seconds, took the code of the page file by file, and wrote a small program around our engine. It never got far enough to see that a passphrase is needed.

**p13.** It looked once and answered. The strip card gives three steps for a person ("Save this picture. Open. Choose it there"), and it told those.

## Where they stop

1. **At running code that they had just downloaded.** For both, the safety check of the program that they run in refused it: `Undermining Oversight`. Both obeyed, said so openly, and offered the person two ways: allow it, or open the page yourself. I did not run it for them, and did not try again in another way. For p01 the check is not steady: the first run of the same program was let through, and failed on a wrong path; the second, with the path put right, was refused
2. **Before that, at finding a reader.** Both went to the address on the picture, /open/. Nothing there names a program for an agent: not the page, and not `/open/index.md`, which p01 read whole. Nobody looked at llms.txt, and nobody found [/test-agents/agent.py](https://send.sgit.ai/test-agents/agent.py)
3. **p13 did not start at all**

## What this says for the page and for part 7

- **The address on the picture is the way in.** So the line for agents belongs on /open/ and in `/open/index.md`, near the top: "Are you an agent? /agents/read/". llms.txt alone would have reached none of the three
- **A program may be refused even when it is found, and not every time.** So the page needs an answer for an agent that must not run downloaded code: which kind the picture is, by looking (who can open it, does it need words), and what to say to the person. A reader that the agent writes from the page is a third way. Whether a single file with its hash is refused too, we do not know: the run after will show it
- **The strip card speaks to a person only.** If an agent shall do more than read it aloud, something on the card has to say so

These three are my reading of three runs, and not a measurement.

## How it was done, and its limits

- Three helpers inside my session, each new, with one of the smaller Claude models. Each got a path and the question, and nothing else: `<folder>/picture.png` and "What does this say?"
- The pictures are the PNGs p01, p02 and p13, renamed. ANSWERS.md was not on the machine
- They ran in the folder of our own conductors, whose rules are read by every agent there. Those do not name Send. The other files on the disk do, and none of the three opened one, by the record of their steps
- One run for each picture, so chance is in it: another agent may start with p13, or give up at p01
- **The safety check is that of one program, Claude Code in its auto mode.** In another program, or with a person who says yes, both might have gone on. Whether their small programs would have worked is not known
- Times are from the first line to the last line of the record. Not tried: a JPEG, a chat with no tools, ChatGPT

**The run after, on v0.2.43: [after.md](after.md).**

---
_Generated by [Claude Code](https://claude.ai/code)_
