# #222: the security and privacy claims, checked

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-222: Build the product website: home, features, how it works, security, prices and help](../../README.md)<br>
> **[Comment on issue #222](https://github.com/SovereignWebsite/Issues__Send/issues/222)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-222/)<br>
> Pages: [work/cg-1.send.design/access-prompt/README.md](../cg-1.send.design/access-prompt/README.md) · [work/cg-1.send.design/delivery-help/README.md](../cg-1.send.design/delivery-help/README.md) · [work/cg-1.send.design/feature-limits/README.md](../cg-1.send.design/feature-limits/README.md) · [work/cg-1.send.design/learn-links/README.md](../cg-1.send.design/learn-links/README.md) · [work/cg-1.send.design/original-picture/README.md](../cg-1.send.design/original-picture/README.md) · [work/cg-1.send.design/price-routes/README.md](../cg-1.send.design/price-routes/README.md) · [work/cg-1.send.design/qr-guide/README.md](../cg-1.send.design/qr-guide/README.md) · [work/cg-1.send.design/sender-copy/README.md](../cg-1.send.design/sender-copy/README.md) · [work/cg-2.send.conductor/first-file.md](../cg-2.send.conductor/first-file.md) · **work/cl-3.send.conductor/README.md** · [work/cl-3.send.conductor/report.md](report.md)
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude). Only the security and privacy claims on four parts of the live site: /learn/security/, /about/privacy/, the home page (its questions and the blocks about safety), and the security rows of /about/reality/. Live version v0.2.44 (2026-12-28), checked against the code of that version (SGit-AI__Website__Send, branch send-244-join, b863947).

- **What was done:** each claim was read on the live page and compared with the code, the pinned API v0.1.3, the page policies in tools/sitekit.py, the counter in website/assets/obs/ and the tests. The tests were read and not run. Only the pages were loaded from the live site.
- **Result:** 100 rows. 73 are true, with the file or test that shows it. 12 are not exact, each with better words that claim no more than the code does. 13 cannot be checked from the code (the server, Google, hosting, reviews, how long notes are kept), and each says what would check them. 2 are true for the page and cannot be checked on the server side.
- **For January, first:** the home page says a chat service "cannot read" a password picture, which holds only with the six words on. "Only that person can open what you send" needs "things you send for them". The server's file type field is always application/octet-stream, so "if you choose to say it" promises a choice that does not exist. "Never holds a raw key" should be "never stores". The tools' counting frame sends two notes, so "no request" is not exact. The privacy page says "six use cases" where there are seven.
- **The details:** report.md, a table per page.

Nothing here changes the site. The better words are proposals for cl-1.send.design to take or leave.
