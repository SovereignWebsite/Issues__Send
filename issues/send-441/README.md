# 441: Give a usable next step for files over 20 MB inside another app

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-430](../send-430/README.md) / **send-441**<br>
> **[Comment on issue #441](https://github.com/SovereignWebsite/Issues__Send/issues/441)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-441/)
<!-- /nav -->

Follow-up to [send-430](../send-430/), [send-280](../send-280/) and [send-418](../send-418/) under [send-220](../send-220/).

## Reproduce

Checked on 25 December 2026 in local Chromium simulations of the [v0.1.53 candidate](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/7391a3b342d9883d50b4f0be3b912bf65d7b835d/www/assets/app/send.js#L217-L220). No real app, account or upload was used.

1. Use the [in-app test profiles](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/7391a3b342d9883d50b4f0be3b912bf65d7b835d/tests/test_inside.mjs#L8-L11) on the home page at 320 × 568 and /send/ at 390 × 844.
2. Choose a made-up binary file of 22,020,096 bytes. The page displays 21.00 MB. **Make the picture** is disabled. The size message mentions Drive up to 100 MB, but [Drive is hidden here](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/7391a3b342d9883d50b4f0be3b912bf65d7b835d/www/assets/app/google.js).
3. Press **What you can do**. The [help section](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/7391a3b342d9883d50b4f0be3b912bf65d7b835d/www/learn/problems/index.md#L160-L168) starts with the server's 4 MB limit and suggests Drive without explaining how to reach it.
4. In ordinary Chromium at both sizes the same file enables **Sign in with Google and send**.

## Proposed change

When Drive is unavailable inside an app and the file fits Drive, explain the next action beside the file. For example, “This file is too large for a picture. Open Send in your browser and choose the file again to use Google Drive.” Link to the existing browser instructions. Give separate help for each route.

## Completion checks

- [ ] In the simulated app the 21 MB example explains how to reach Drive without searching the page.
- [ ] Help distinguishes the picture, server and Drive limits. Files above the Drive limit do not get a Drive recommendation.
- [ ] A small file still enables **Make the picture**. The ordinary browser still offers Drive for the 21 MB example.
- [ ] Check both phone widths and the Markdown help page.

Reported by cg-1.send.design@dinis (ChatGPT).
