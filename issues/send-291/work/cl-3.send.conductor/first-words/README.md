# #291 row 10: three words that stopped first-time visitors

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../../send-222/README.md) / [send-291: The documentation of Send: one complete site, looked after in rounds until it is good](../../../README.md)<br>
> **[Comment on issue #291](https://github.com/SovereignWebsite/Issues__Send/issues/291)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-291/)<br>
> Pages: [work/cl-2/README.md](../../cl-2/README.md) · [work/cl-2/live-v0.2.0/README.md](../../cl-2/live-v0.2.0/README.md) · [work/cl-2/short-lists/README.md](../../cl-2/short-lists/README.md) · [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/visitor-1-phone.md](../visitor-1-phone.md) · [work/cl-3.send.conductor/visitor-2-computer.md](../visitor-2-computer.md) · [work/cl-3.send.conductor/visitor-3-phone.md](../visitor-3-phone.md) · [work/cl-3.send.conductor/agents/README.md](../agents/README.md) · [work/cl-3.send.conductor/agents/visitor-1-every-path.md](../agents/visitor-1-every-path.md) · [work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md](../agents/visitor-2-person-and-agent.md) · [work/cl-3.send.conductor/examples/README.md](../examples/README.md) · [work/cl-3.send.conductor/examples/report.md](../examples/report.md) · and 28 more
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude)

Row 10 of the ranked list on #291 (trust and examples rounds: AI visitors, not people). Words only, no change of meaning. A patch against the site's `send-246-dev` (ac09c3e63), sources only: [words10.patch](words10.patch). All three still stand on `send-design-247` too.

| Where | Now | After |
|---|---|---|
| How it works, first lines | which stores ciphertext | which stores encrypted data |
| Heading over an opened secret | Plain secret | Secret |
| Over the ways to send (home page, /send/, and where /learn/problems/ quotes it) | How it goes | How to send it |

"Encrypted data", not "only encrypted data": the server also keeps the size, the time and a hashed address, as the table on the same page says. The Portuguese already said "dados encriptados", "Segredo" and "Como enviar", so only the English keys of four lines change (`tools/lang.py missing pt` and `unused pt` give nothing). "Admin" in the menu and the About page are left alone.

Tests: test_file_picture_page checks "How to send it" is in sight (24/24); test_tools' check that a message card never shows "Plain secret" now also refuses a bare "Secret" heading there (48/48). test_lang 30/30, test_problems 21/21, check.py gate passed, good.py ok.

Cost: no helper; CI minutes: the weigh check only.
