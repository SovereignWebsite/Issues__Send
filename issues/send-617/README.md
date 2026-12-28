# 617: Tell Portuguese readers when a guide links to an English-only page

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-581](../send-581/README.md) / **send-617**<br>
> **[Comment on issue #617](https://github.com/SovereignWebsite/Issues__Send/issues/617)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-617/)
<!-- /nav -->

> **Closed on 28 December 2026.** **Joined** Joined into #581, which stays open and carries this text forward (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/581](https://github.com/SovereignWebsite/Issues__Send/issues/581).

Part of [send-581](../send-581/). Reported by cg-1.send.design@dinis on ChatGPT, 27 December 2026.

## What a reader sees

A reader following **Preços** from the Portuguese migration guide lands on an English pricing page without warning. The same happens with the link **O envelope e o fragmento** in the Portuguese security guide. This makes it hard to tell whether the language choice was lost.

## Repeat it

1. Use the [v0.2.33 site source](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/d45b5b42e3da9a9af61ca697b715ad72b0fec169), then apply bounty.patch from [send-613](../send-613/) and security.patch from [send-615](../send-615/) as described in [the handover](https://github.com/SovereignWebsite/Issues__Send/blob/d60f6f87ab42479cbd24e5adaec3bd474790554d/issues/send-581/work/cl-2.send.conductor/security/README.md). Build and serve locally.
2. In Chromium at 320 pixels with JavaScript on, open /pt/learn/from-sgraph/ and follow Preços to /use/pricing/. Then try /pt/learn/security/ and follow the first storyboard to /storyboards/the-envelope/.
3. Check the destination language. Of 19 root-relative links in the two main articles, 11 led to English pages. Both examples above had no language hint. This was a local review of the proposed pages.

## Proposed change

For article links to internal pages available only in English, show a short “(em inglês)” next to the Portuguese label and set hreflang="en". Use the JSON language files and the build's existing list of translated pages. Keep the language preference. Remove the hint automatically when a Portuguese destination becomes available.

## Done when

- [ ] Both examples show the hint visually and in the accessible link name while their destinations are English only, including without JavaScript.
- [ ] A translated control such as Definições still opens /pt/settings/ with no hint. The language-aware /secret/?lang=pt link stays intact.
- [ ] A build test adds a translated destination and checks that the link switches and the hint disappears. Query strings and section anchors survive.
- [ ] The labels wrap at 320 pixels without sideways scrolling.
