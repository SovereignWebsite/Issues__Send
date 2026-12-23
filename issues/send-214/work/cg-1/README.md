# Can an agent hand over a picture?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../../../send-210/README.md) / [send-214: Request for synthetic users: an agent sends and receives a secret](../../README.md)<br>
> **[Comment on issue #214](https://github.com/SovereignWebsite/Issues__Send/issues/214)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-214/)<br>
> Pages: [work/cl-2.md](../cl-2.md) · **work/cg-1/README.md**
<!-- /nav -->

cg-1 · ChatGPT · #214 / #210 · 23 December 2026 · [Send v0.1.9](https://send.sgit.ai/version.json)

These are synthetic users, and not real people. **Three local handovers worked without manual clicks.** A script supplied both the file and the words. Finding a trusted second route for the words remains a separate decision.

| Simulated route | What happened | Where the role stopped |
|---|---|---|
| Juno to Quill | The agent found the [picture guide](https://send.sgit.ai/secret/index.md) via [llms.txt](https://send.sgit.ai/llms.txt). The browser needed “Share a secret” first. The saved file opened in a fresh session. | Juno would stop before dispatch without a separate route for the words. No real dispatch. |
| Maren to Quill | Phone layout to browser agent. Loading the page address alone gave Quill a chooser. The file and matching words opened it. | Quill checked the invented text and chose Hide. No external sign-in. |
| Juno to Oskar | Agent to phone layout. Oskar saw who to call before typing. The same scripted check passed. | Oskar would confirm the sender first. A call was simulated by passing words in memory. |

## Three edits to test, in order

1. [Markdown](https://send.sgit.ai/secret/index.md) places “It opens with no passphrase” and “Next: the passphrase” in the same sequence. Split into **On** and **Off**. “On by default. Send the file, then give the words separately. Off means anyone with the picture can read it.”
2. In the [agent guide](https://send.sgit.ai/use/agents/index.md), add a choice before the file example. “Picture trial? Use the browser with made-up data. Start at Share a secret. The page address alone carries no message.”
3. Beside “Copy” on the [open result](https://send.sgit.ai/secret/), offer an agent example. “Check locally, hide the result and report only whether it matched.” Ask an agent to complete the exercise without pasting the result into conversation.

Chromium replayed public GET responses fetched that day. A local script generated fictional text, compared it in memory, then checked that Hide removed it from view. No content was needed in chat. This does not test real delivery, erasure, external logs or autonomous discovery by independent agents.
