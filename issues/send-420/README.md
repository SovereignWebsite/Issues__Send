# 420: Prices and the starter guide should explain both file routes after the Google Drive release

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-278](../send-278/README.md) / **send-420**<br>
> **[Comment on issue #420](https://github.com/SovereignWebsite/Issues__Send/issues/420)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-420/)
<!-- /nav -->

Follow-up to [send-182](../send-182/) and [send-385](../send-385/), related to [send-278](../send-278/) and [send-220](../send-220/). Observed 24 December 2026 on [v0.1.45](https://github.com/SGit-AI/SGit-AI__Website__Send/commit/43e7435993a8193bb7eb73bae6f8820f522d194c).

## Reproduce

1. Read the file options on the [home page](https://send.sgit.ai/). The Google Drive option uses Google sign-in and requires no Send access key. The Send server route uses an access key.
2. Open [Prices](https://send.sgit.ai/use/pricing/). Its opening list says “Sending a file needs an access key.” It directs the visitor to request one.
3. Open [Your first five minutes](https://send.sgit.ai/learn/start/). The file row and later instructions also require a key. Neither guide mentions the Drive route in its main content.

A visitor who could use Drive may stop here to request an unnecessary key.

## Proposed change

Explain both routes beside the first file action on each page. Suggested wording: “Use your own Google Drive by signing in with Google. To send through our server, use a Send access key.” Keep the existing request link next to the server option. Scope the access-key advice in [Troubleshooting](https://send.sgit.ai/learn/problems/) to that route too. No new price or service commitment.

## Completion checks

- [ ] A signed-out visitor can identify the requirement for each route before requesting a key on both pages.
- [ ] The route to send a file and the access-key request link work at 320 and 1280 CSS pixels.
- [ ] Check the generated HTML, descriptions and Markdown twins against the live home page. Keep the free opening and secret guidance intact.
- [ ] Add a content check covering the distinction so a future edit cannot silently remove it.
