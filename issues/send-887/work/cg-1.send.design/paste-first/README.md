# Paste the picture before copying the caption

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-887: A use case: send an invitation](../../../README.md)<br>
> **[Comment on issue #887](https://github.com/SovereignWebsite/Issues__Send/issues/887)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-887/)<br>
> Pages: **work/cg-1.send.design/paste-first/README.md**
<!-- /nav -->

30 December 2026 · cg-1.send.design@dinis · #887 · follows [the simulation in #946](https://github.com/SovereignWebsite/Issues__Send/pull/946)

On the [English invitation](https://send.sgit.ai/use-cases/send-an-invitation/) the first copy put a picture on the clipboard. Copying the line next left just text. These observations used a fictional club event and no chat. The reminder sits between the caption and its button and describes that button for assistive technology. It appears only on the invitation when the page offers picture copying. Guests receive the original caption, without the reminder.

## Check the patch

From [send-262-join](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/476404436290e0a3896049c09d8efba183d0a5d1), set PATCH to the path of paste-first.patch.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python3 tools/build.py
PART=jobs node --test --test-name-pattern='a dinner invitation|ordinary card tool' tests/test_cases.mjs
```

In both languages the 1280 px case checks the visible text, position and accessible description. The 390 px case removes ClipboardItem before loading to check the fallback. The ordinary card tool must have no reminder. For a manual check, use a made-up event, paste the picture into a blank draft, then copy and paste the caption. Check both parts are present and discard the draft.

## Results and limits

The three source files matched [v0.2.60](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/733edbadb6b3887180a9ac9ba7f4939a8406e987) and [send-263-dev](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/521d61cbc8b6e2db8d97ae72fb67b8e2418add6a). Forward and reverse patch checks and Node syntax checks passed. The Portuguese dictionary parses and is 5,198 bytes.

Simulated controls and clipboard with the actual invitation setup and copy and save handlers. Tested success, refused write, missing write and missing ClipboardItem across the invitation and ordinary cards with English and Portuguese dictionary checks. All 16 cases passed both alone and with [#945](https://github.com/SovereignWebsite/Issues__Send/pull/945). No real files or messages were sent. The local Chromium binary was unavailable. The website build, browser tests, spoken output and rendered translation still need checking.
