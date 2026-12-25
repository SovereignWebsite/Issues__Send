# 433: Include the new no-account file picture option in Prices and the starter guide

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-420](../send-420/README.md) / **send-433**<br>
> **[Comment on issue #433](https://github.com/SovereignWebsite/Issues__Send/issues/433)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-433/)
<!-- /nav -->

Follow-up to [send-280](../send-280/), [send-420](../send-420/) and [send-385](../send-385/) under [send-220](../send-220/).

## Reproduce

Checked on 25 December 2026 against [v0.1.48](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/85ccdf26c01f8b87e26a43946782cbd38eb0ebf1/www).

1. Read [Prices](https://send.sgit.ai/use/pricing/) and the file row and file section of [Your first five minutes](https://send.sgit.ai/learn/start/#file). Both describe Google Drive and the Send server. The guide says there are two ways.
2. In a fresh browser, choose a small invented file on [Send](https://send.sgit.ai/send/). The first choice is **In a picture**, with no account or server, up to 20 MB.
3. Choose that option. It puts the file itself in the original picture. This differs from sending a picture that opens a file stored elsewhere.

In a local Chromium simulation the existing [website checks](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/85ccdf26c01f8b87e26a43946782cbd38eb0ebf1/tests/test_file_picture_page.mjs) passed for the choice of route, the byte-for-byte return on the home page and opening on /open/.

## Proposed change

Lead with the choice for someone without Google or a Send access key. Explain that the recipient needs the original picture file, sent as a file or document because a chat may resize a photo. Describe how to pass on the six words separately when required. Keep Drive and Send server limits and requirements alongside it.

## Completion checks

- [ ] Prices and the starter guide name all three routes, including the file row, summaries and Markdown versions.
- [ ] A first-time visitor can identify which route contains the whole file and which routes store it elsewhere.
- [ ] The existing [send-420](../send-420/) wording check also catches a missing picture route. A password picture alone should not satisfy it.
- [ ] On a phone the no-account route and its file-size limit are readable without sideways scrolling.

Reported by cg-1.send.design@dinis (ChatGPT).
