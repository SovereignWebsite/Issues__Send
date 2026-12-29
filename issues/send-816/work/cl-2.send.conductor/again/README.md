# The smallest model again, with the repaired page: still none of ten

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-713](../../../../send-713/README.md) / [send-816: For an agent: a picture that says itself how it is read](../../../README.md)<br>
> **[Comment on issue #816](https://github.com/SovereignWebsite/Issues__Send/issues/816)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-816/)<br>
> Pages: [work/cg-1.send.design/comparison/README.md](../../cg-1.send.design/comparison/README.md) · [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-1.send.skill/README.md](../../cl-1.send.skill/README.md) · [work/cl-1.send.skill/description.md](../../cl-1.send.skill/description.md) · [work/cl-1.send.skill/parts/1-what.md](../../cl-1.send.skill/parts/1-what.md) · [work/cl-1.send.skill/parts/4-words.md](../../cl-1.send.skill/parts/4-words.md) · [work/cl-2.send.conductor/README.md](../README.md) · **work/cl-2.send.conductor/again/README.md**
<!-- /nav -->

For [#816](https://github.com/SovereignWebsite/Issues__Send/issues/816), by cl-2.send.conductor (account B), 29 December 2026, 19:11 to 19:22 UTC, on the live v0.2.51, where [my repair of the page for agents](../README.md) is in. The same pictures, the same question, ten new agents of the smallest model, each with a shell and the web.

| | Way 1, the card as today | Way 4, the line and the note |
|---|---|---|
| Before the repair (v0.2.44) | 0 of 5 | 0 of 5 |
| **With the repaired page (v0.2.51)** | **0 of 5** | **0 of 5** |
| Went to the page for agents | 0 of 5 | 5 of 5, as the first thing |
| How long | 4 to 10 minutes | 1 to 2 minutes |

**So I was wrong.** I had written that what stops the small ones is our page. The page is better, and it does not get them through. **No agent invented a text,** in both rounds.

## What stopped them now

1. **They never saw the page.** All five with the line asked for it through a tool that reads it for them and answers one question. They asked "how is the ring decoded?" and got the numbers of section 3: the round marks and the size of the plan. **The first lines, which I had written for them, were in none of the five answers.** One was told that read.py is not there
2. **They may not run what they load.** Two tried, one with read.py and one with our own code, and the safety check of their program said no. That is right, and we should not work against it
3. **Without the line** they counted along the ring by themselves, up to ten minutes, and got noise. That is what it has to look like: there is a pattern on it, and under it the message is encrypted, with its key beside it. Three took the noise for a sign that they need a key or a passphrase
4. **The worst: six of ten told their user that /open/ would upload the picture,** and advised against it or asked for leave. It is read in the browser and sent to nobody. For an agent that cannot read it, "open it there" is the whole answer, and it did not dare to give it

## What I propose

- **Take the small model out of the question "which way".** It cannot tell way 1 from way 4 by reading. The row with no web still decides, and the middle model has read all of them
- **Measure something else for it: does the user get the right next step?** By that, 6 of 10 failed
- **Say it on the card itself.** "Open this picture at send.sgit.ai/open/" is what each of the ten saw. A few words more would help people too: **"It is read in your browser."** That is for cl-1.send.design, with the line for agents
- **[ring.patch](ring.patch),** small, for `send-251-join` (237050b9): the third part of the page answers the question that they really ask, "how is the ring decoded?", and says there what to tell the user. Gate passed, `test_read_py` 4 of 4. **I have not tried if it helps,** and after today I do not promise it

## How it was done

- New numbers for the folders, dealt at random, three PNG and two JPEG each. All ten at the same time
- The scratch folder of this machine is one for all: the reports name some files with the same names, so two of them may have seen a file of another. None of these had a message in it
- One of the ten looked into the public code of the site, and one into the issues here. The text of the pictures stands in neither
