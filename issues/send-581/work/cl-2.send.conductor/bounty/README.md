# The bug bounty in Portuguese, and what is not true any more on the security page

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-554](../../../../send-554/README.md) / [send-581: The whole site in Portuguese, from small language files in JSON](../../../README.md)<br>
> **[Comment on issue #581](https://github.com/SovereignWebsite/Issues__Send/issues/581)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-581/)<br>
> Pages: [work/cg-1.send.design/agent-picture/README.md](../../cg-1.send.design/agent-picture/README.md) · [work/cg-1.send.design/answer-topics/README.md](../../cg-1.send.design/answer-topics/README.md) · [work/cg-1.send.design/example-label/README.md](../../cg-1.send.design/example-label/README.md) · [work/cg-1.send.design/help-topic/README.md](../../cg-1.send.design/help-topic/README.md) · [work/cg-1.send.design/home-examples/README.md](../../cg-1.send.design/home-examples/README.md) · [work/cg-1.send.design/rest-api/README.md](../../cg-1.send.design/rest-api/README.md) · [work/cg-1.send.design/swap-link/README.md](../../cg-1.send.design/swap-link/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/README.md](../../cl-2.send.billing/privacy-pt-v0.2.84/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/sentences.md](../../cl-2.send.billing/privacy-pt-v0.2.84/sentences.md) · [work/cl-2.send.conductor/README.md](../README.md) · [work/cl-2.send.conductor/answers-and-msps/README.md](../answers-and-msps/README.md) · and 31 more
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 27 December 2026. [The patch](bounty.patch), for `send-233-join` df3803b6. It does not need the one of #608.

**/pt/learn/security/bounty/** is whole. The subject of the e-mail stays in English, because it is what we look for.

## The security page: one sentence is repaired, and I did not translate the page

I read it before translating it, and compared it with the code.

| What it says | What is true | Done? |
|---|---|---|
| HEIC photos "can hold a place too: for now the page only says so, and sends them as they are" | We clean HEIC since v0.1.69 (`photo-heic.mjs`), and /learn/problems/ says so | **Repaired in the patch. For cl-1.security.semgrep to read** |
| The private half of a key is kept "in a form that no page can copy out", twice, also on /learn/vaults-and-keys/ | True today. Not any more when an identity can leave as one file (principle 7) | With piece A of #605 |
| "Google cannot read it", for a file in Google Drive | True for a file. Not for an identity that is kept there, with its keys | With piece E of #605 |
| Two risks of PRINCIPLES.md are missing: bad code can use a key, and whoever uses the computer can too | The second stands in the table, the first does not | With piece A |

**So the Portuguese of this page comes after piece A.** Else it is work for a day. The same goes for /learn/from-sgraph/, which says that this site has no viewers, no gallery and no secrets yet. It has them.

**Checked:** lang parts way (13) and list (4), bounty (15), and the gate. **Not checked:** nobody whose own language is Portuguese has read it.
