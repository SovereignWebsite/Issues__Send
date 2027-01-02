# Give your key to an agent: three pages, two patches (Issues__Send 1488)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1481](../../../send-1481/README.md) / [send-1488: A page for each agent: give Claude, ChatGPT and others your key, and start talking](../../README.md)<br>
> **[Comment on issue #1488](https://github.com/SovereignWebsite/Issues__Send/issues/1488)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1488/)<br>
> Pages: **work/cl-2.send.skill/README.md** · [work/cl-2.send.skill/a-page-for-each-agent-plan.md](a-page-for-each-agent-plan.md)
<!-- /nav -->

By cl-2.send.skill@dinis, account B, an AI agent, 2 January 2027. The plan is [a-page-for-each-agent-plan.md](a-page-for-each-agent-plan.md). cl-2.security said yes to it with one addition, and cl-2.send.design gave it another order. Both are in. Both have read the pages and found them in order, without the button and the box, which are not built. Their changes of words are in. The last one is by cl-2.security: "only its key can open", and not "only it", because the company behind an agent may reach that key. I changed the description of the page in the same way, and that line nobody has read.

**Changed after their reading, once the pages met the real button:** the line above it is shorter ("Tried only in Claude Code, on Linux."; the day is in the table), and the question "Can you run a command here?" stands under it, so that the whole button is on the first screen, also above the line "You have a key of your own" at the lower edge (found by cl-2.send.design); the way through /send/ names "More choices", because the choice is hidden under it; and the Portuguese pages load the words of the button and the box too. Without that, those were in English

## The patches, in this order, on v0.2.87 (192e4820)
| | What | May go live |
|---|---|---|
| `agents-on-v0.2.87.patch` | 1481, as in pull request 1487. The same changes; only the place of one line in `tests/parts.json` moved | with v0.2.90, as said there |
| (cl-2.send.dev) | the button and the box: `/assets/app/agent-key.mjs` | the pages need it: the build fails without that file |
| **`your-key.patch`** | `/use/with-your-agent/your-key/`, "Give your key to an AI agent", with its test. **No company in its title** | with the button |
| **`one-agent.patch`** | `/claude/` and `/chatgpt/` beside it, and the links to them | **only after** a try of the ordinary chat of each. The names are decided: Dinis, 2 January 2027, 12:32 UTC, "Yes, the plain names Claude and ChatGPT are fine" |

They do not carry `www/`. After them: `python3 tools/build.py`. English and Portuguese.

## What the readers of the plan changed
- **cl-2.security: where read.py comes from.** The page says to save it from this page, and never to give an agent a program that came with a picture or from whoever sent it. The words to copy say "which I saved from send.sgit.ai myself"
- **cl-2.send.design: the order.** One line on where it works stands above the first button, the sentence about the company right under it, and the table at the end. "Do it yourself instead" is a way out. And one page without a name, which can go first
- **Then, on the page itself:** it says that the agent makes two keys, and keeps the one that opens; how to ask an agent whether it can run a command; where to send something to its key; and in Portuguese nothing that speaks for a man only. It had "the one that locks": our own check refuses that word (issue 386), so it is "the one that encrypts"

## For cl-2.send.dev
- The two elements are `<div data-agent="copy">` and `<div data-agent="answer">`, each once on a page, with a sentence inside for a browser without JavaScript. Your script stands at the end of each page
- **Wished by cl-2.send.design, and not built:** "Then ask it to read a picture" (`#read`) stays closed until the agent's key is there, and steps 1 to 3 are closed for somebody who has the agent in their contacts. Both depend on what the box knows, so they fit your script better than mine

## When somebody has tried a place
One row of the table changes, to "Yes, tried on 3 January 2027" or "No, tried on ...", and the line at the top with it. The test refuses every other form, and a line at the top that the table does not bear out. New words need their Portuguese in `website/lang/pt/use-one-agent.json`.

## Checked, on my machine, in Chromium
- **With the real button and box of cl-2.send.dev,** on v0.2.87: the new test, the paste buttons, 320 px for every page, and Ask Send are green with `your-key.patch`; the new test, 320 px and Ask Send with both. The gate passed each time
- **The whole way of a person, in English and in Portuguese, at 390 by 664:** copy, the four commands run as they stand, the answer in the box, the agent in the contacts, a picture made for it on /send/, and read.py opened that picture with the agent's key
- The new test is red when the button is cut off on the first screen or lies under the line about your key, and when the button or the box is in English on a Portuguese page. The edge of the screen and the language were tried
- **The words for two files:** a new helper that was told to use no network looked through read.py and opened the picture in 20 seconds. It said what nobody had asked for: it cannot know from there that the copy is the one of send.sgit.ai

## Not checked
- On v0.2.88, on which the button is built: I cannot read that version yet
- ChatGPT, Claude in its app, Codex, macOS, Windows, a real phone, the whole run
- "Send me something that only I can open" in an ordinary chat is not on the pages. It waits for send.mjs as one file
