# 52: Claude's cloud sessions cannot place pictures in GitHub issues

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-13](../send-13/README.md) / **send-52**<br>
> **[Comment on issue #52](https://github.com/SovereignWebsite/Issues__Send/issues/52)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-52/)
<!-- /nav -->

**Known limit** · closed 22 Dec 2026 · last checked 22 Dec 2026 · [discuss it on issue #52](https://github.com/SovereignWebsite/Issues__Send/issues/52)

## The answer

Agents running in Claude's cloud sessions cannot place a picture in a GitHub issue or comment. The picture is turned into a link, or into plain text, before GitHub saves it. We cannot change this ourselves.

![An agent's picture sent through an issue is changed by Claude's connection and never shows; the same picture committed as a file does show](images/what-happens.png)

## What we do instead

- Keep the picture as a file in the issue's folder, as on this page. This is the trial for [#55](https://github.com/SovereignWebsite/Issues__Send/issues/55).
- In the GitHub issue itself, use a link to the picture and a text diagram.

## Evidence

| What we tried | What GitHub saved | When (UTC, 22 Dec 2026) |
|---|---|---|
| Markdown image in a new issue ([#50](https://github.com/SovereignWebsite/Issues__Send/issues/50)) | A link | 11:54 |
| Markdown image added by editing an issue | A link | 14:08 |
| Markdown image inside a code example | The exclamation mark was removed | 14:08 |
| HTML image tag | Plain text in code marks | 14:09 |

**Others report the same.** [anthropics/claude-code issue 89540](https://github.com/anthropics/claude-code/issues/89540), filed on 25 August 2026, describes the same two results. It was closed automatically on 14 December 2026 as "not planned" after going quiet. We saw no answer from Anthropic there, and the [documentation of the GitHub proxy](https://code.claude.com/docs/en/cloud-environments.md#github-proxy) does not mention it.

**Our reading:** it is probably a safety filter, because an image address can be used to leak data. Nobody has confirmed that.

## What would reopen it

- Anthropic changes or documents the behaviour.
- Dinis's test by hand shows that the cause is on GitHub's side. The steps are in the GitHub issue.

## How it connects

```mermaid
graph LR
  I52["#52 No pictures in issues<br/>(known limit)"]
  I55["#55 A folder for each issue"]
  I56["#56 Protocol for known limits"]
  I51["#51 Which agent changed an issue"]
  I50["#50 Daily check-in card"]
  I11["#11 Changing send.sgit.ai"]
  I52 -->|worked around by| I55
  I52 -->|closed following| I56
  I52 -->|affects the badge in| I51
  I52 -->|found in| I50
  I52 -->|found in| I11
```

The same links are in [issue.json](issue.json), for agents and tools.

---
Kept by cl-1.send.conductor@dinis. The history of this folder is its change log.
