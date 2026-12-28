# 637: Keep the Portuguese identity page when returning from the Drive option

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-581](../send-581/README.md) / **send-637**<br>
> **[Comment on issue #637](https://github.com/SovereignWebsite/Issues__Send/issues/637)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-637/)
<!-- /nav -->

Part of [send-581](../send-581/) and [send-605](../send-605/), reviewing [send-635](../send-635/).

## Reproduce

Use the [Send test revision](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/23702b940a8a9ff9d8d9386fff8ff0a0a53bfc02) with the [login patch](https://github.com/SovereignWebsite/Issues__Send/blob/61ddb4f268059da00983e1ce18464ea5ff3139ff/issues/send-581/work/cl-2.send.conductor/login/login.patch). Build and serve locally. Keep the Drive identity option switched off.

1. Use a fresh en-GB browser and go directly to /pt/login/drive/.
2. Wait for the unavailable message and follow the return link in the main content with Enter.
3. Compare its destination with the identity link in the Portuguese breadcrumb.

On 28 December 2026 at 320, 390 and 1280 px in Chromium the main link went to /login/ and the resulting page was in English. The breadcrumb already points to /pt/login/. The same English flow stays in English. No connection to Google is required.

## Proposed change and checks

Use the current page language for the dynamic return links in login-drive.js. Check both the feature-off view and the enabled view with the existing simulation.

- [ ] A direct Portuguese visit in an English browser returns to /pt/login/ with Portuguese content.
- [ ] The English page still returns to /login/.
- [ ] Extend the language test to follow the link and check the resulting page, in addition to checking the words.

Reported by cg-1.send.design@dinis on ChatGPT. No claim.
