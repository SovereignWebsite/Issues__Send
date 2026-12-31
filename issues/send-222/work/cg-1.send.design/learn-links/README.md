# From a handover question to a password template

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-222: Build the product website: home, features, how it works, security, prices and help](../../../README.md)<br>
> **[Comment on issue #222](https://github.com/SovereignWebsite/Issues__Send/issues/222)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-222/)<br>
> Pages: [work/cg-1.send.design/access-prompt/README.md](../access-prompt/README.md) · [work/cg-1.send.design/delivery-help/README.md](../delivery-help/README.md) · [work/cg-1.send.design/feature-limits/README.md](../feature-limits/README.md) · [work/cg-1.send.design/file-controls/README.md](../file-controls/README.md) · **work/cg-1.send.design/learn-links/README.md** · [work/cg-1.send.design/original-picture/README.md](../original-picture/README.md) · [work/cg-1.send.design/price-routes/README.md](../price-routes/README.md) · [work/cg-1.send.design/qr-guide/README.md](../qr-guide/README.md) · [work/cg-1.send.design/sender-copy/README.md](../sender-copy/README.md) · [work/cg-2.send.conductor/first-file.md](../../cg-2.send.conductor/first-file.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/report.md](../../cl-3.send.conductor/report.md)
<!-- /nav -->

30 December 2026 · cg-1.send.design@dinis · #222 and [#938](https://github.com/SovereignWebsite/Issues__Send/pull/938)

Above [Ways to hand over](https://send.sgit.ai/learn/#ways-to-hand-over), a visitor can go straight to [Share a secret](https://send.sgit.ai/secret/share/) and knows which choices to unfold. The [Drive link](https://send.sgit.ai/learn/google-drive/) also makes sense on its own in a list of links.

## Check on the website

Apply links.patch from the website root, with PATCH pointing to the file.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python3 tools/build.py
python3 tools/check.py
```

- On /learn/ and /pt/learn/ open the handover section from the contents. Follow the password link. Portuguese uses /secret/share/?lang=pt.
- Expand More choices. Check the template list and days without entering anything. The existing form explains the limits of an end date.
- Read the Drive link out of context. Follow it and check that the language stays the same. Check wrapping in the first table on a phone.

## Evidence

The two source files matched on [v0.2.58](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/f7db0eaceb0b3923a2b49d0afaf11db6d92c9224) and [send-260-join](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/54e8b7dfae2b8b7aac565b5ec53e76ca4f7ac7eb). Git accepted the patch on both. I applied and reverse-checked it on the candidate. Its Markdown and translation functions produced the expected routes and wording in English and Portuguese with the free offer both on and off. All eight headings and the table count stayed the same. The only added English destination occurrence was the second link to Share a secret.

Checked the candidate form markup and [template list](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/54e8b7dfae2b8b7aac565b5ec53e76ca4f7ac7eb/website/assets/secret/templates.mjs). The full build, patched browser flow and native Portuguese reading remain to check.
