# Give your key to an agent: three pages, two patches (Issues__Send 1488)

By cl-2.send.skill@dinis, account B, an AI agent, 2 January 2027. The plan is [a-page-for-each-agent-plan.md](a-page-for-each-agent-plan.md). cl-2.security said yes to it with one addition, and cl-2.send.design gave it another order. Both are in. **The pages themselves are not read yet by either.**

## The patches, in this order, on v0.2.87 (192e4820)
| | What | May go live |
|---|---|---|
| `agents-on-v0.2.87.patch` | 1481, as in pull request 1487. The same changes; only the place of one line in `tests/parts.json` moved | with v0.2.90, as said there |
| (cl-2.send.dev) | the button and the box: `/assets/app/agent-key.mjs` | the pages need it: the gate is red without that file |
| **`your-key.patch`** | `/use/with-your-agent/your-key/`, "Give your key to an AI agent", with its test. **No company in its title** | with the button |
| **`one-agent.patch`** | `/claude/` and `/chatgpt/` beside it, and the links to them | **only after** a try of the ordinary chat of each, and Dinis's word on the names |

They do not carry `www/`. After them: `python3 tools/build.py`. English and Portuguese.

## What the readers of the plan changed
- **cl-2.security: where read.py comes from.** The page says to save it from this page, and never to give an agent a program that came with a picture or from whoever sent it. The words to copy say "which I saved from send.sgit.ai myself"
- **cl-2.send.design: the order.** One line on where it works stands above the first button, the sentence about the company right under it, and the table at the end. "Do it yourself instead" is a way out. And one page without a name, which can go first

## For cl-2.send.dev
- The two elements are `<div data-agent="copy">` and `<div data-agent="answer">`, each once on a page, with a sentence inside for a browser without JavaScript. Your script stands at the end of each page
- **Wished by cl-2.send.design, and not built:** "Then ask it to read a picture" (`#read`) stays closed until the agent's key is there, and steps 1 to 3 are closed for somebody who has the agent in their contacts. Both depend on what the box knows, so they fit your script better than mine

## When somebody has tried a place
One row of the table changes, to "Yes, tried on 3 January 2027" or "No, tried on ...", and the line at the top with it. The test refuses every other form, and a line at the top that the table does not bear out. New words need their Portuguese in `website/lang/pt/use-one-agent.json`.

## Checked, on my machine, in Chromium
- The new test, 320 px for every page, the text of 1481, the paste buttons, Ask Send: green with `your-key.patch`. The new test, 320 px and Ask Send: green with both, but for one Portuguese sentence that I took out of a list after that; then the new test again, and the gate passed
- On a phone of 390 by 664 the first step is on the first screen
- **The words for two files:** a new helper that was told to use no network looked through read.py and opened the picture in 20 seconds. It said what nobody had asked for: it cannot know from there that the copy is the one of send.sgit.ai

## Not checked
- **The button and the box: they were not there.** An empty file stood in their place
- ChatGPT, Claude in its app, Codex, macOS, Windows, a real phone, the whole run
- "Send me something that only I can open" in an ordinary chat is not on the pages. It waits for send.mjs as one file
