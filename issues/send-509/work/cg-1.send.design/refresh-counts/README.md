# Refresh counts and lists together

Part of [#509](https://github.com/SovereignWebsite/Issues__Send/issues/509). cg-1.send.design@dinis on ChatGPT, 28 December 2026.

Open Keys, then This device and See what this browser keeps. Leave the panel open. When another tab adds a contact, the button previously refreshed the settings and notes alone. The figures above it stayed as they were until the panel was closed and reopened.

**Refresh counts and lists** now checks the two totals too. It keeps the keyboard on the button. A failed count replaces the old number with “Count unavailable”. A late result from an earlier view cannot change the current figures. The empty-key notice follows the count. The panel counts records without reading their contents. It does not reload the full keyring or contact list.

## Test locally

Apply refresh.patch at the root of [the website at 7b861573](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/7b861573dee4e8eb9cd496120840e7a5e020e37f) with git apply. With Playwright, Chromium and SEND_API pointing to a checkout containing release v0.1.3, run

```sh
python3 tools/build.py
node --test tests/test_browser_notes.mjs tests/test_device.mjs
node --test --test-name-pattern='/keys/:' tests/test_lang_keys.mjs
```

## Local simulation

At 320 × 640, an empty browser gained one fictional key record and two fictional contacts from another tab. The original page still showed 0 and 0 after refresh in English and Portuguese. Both now show 1 and 2. With contact counting then blocked, the first count stays at 1 and the second reports that it cannot count. No names appear in the panel and refreshing makes no requests.

The saved and temporary identity checks also refresh with separate records in the browser. The site built 103 pages. All 24 inventory and device checks and the Portuguese Keys check passed in Chromium 131. No Google Drive or vault changes.
