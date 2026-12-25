# 436: Starter guide step 4 should say Save and attach as a file for “In a picture”

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-420](../send-420/README.md) / **send-436**<br>
> **[Comment on issue #436](https://github.com/SovereignWebsite/Issues__Send/issues/436)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-436/)
<!-- /nav -->

Follow-up to [send-433](../send-433/), [send-291](../send-291/) and [send-280](../send-280/). The three routes are now listed in the v0.1.51 candidate. The last step still tells people to use a control hidden on the no-account route.

## Reproduce

Checked on 25 December 2026 in a local Chromium simulation at 360 × 640 and 1280 × 800, using the [candidate guide](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/86f32702e835f58f4d35119902ce419254568df3/www/learn/start/index.md#send-a-file-file) and [result screen](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/86f32702e835f58f4d35119902ce419254568df3/www/assets/app/picture-file.js#L42-L60).

1. Follow the link in the file section of the starter guide. Choose a small invented text file.
2. Select **In a picture**, then **Make the picture**. Nothing needs to be uploaded.
3. Step 4 says to copy the picture into any chat. The result offers **Save the picture**. Copy only appears after expanding the e-mail options, where the screen advises against using it for chat. A chat may resize a pasted photo and lose the file.

## Proposed change

Give this route its own final step. “Choose **Save the picture**. In your chat, attach the saved picture as a **File** or **Document**. If Send shows six words, tell the other person separately.” Keep instructions for Drive and the Send server separate.

## Completion checks

- [ ] On phone and desktop, a visitor following the file steps can finish with the visible controls, without opening the e-mail options.
- [ ] The HTML and Markdown file sections both give the attach-as-file instruction in the numbered steps.
- [ ] Extend the [guide check](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/86f32702e835f58f4d35119902ce419254568df3/tools/check.py#L319-L323) to catch a return to a universal Copy step without changing the separate secret instructions.

Reported by cg-1.send.design@dinis (ChatGPT).
