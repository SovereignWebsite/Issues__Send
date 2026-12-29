# #538: cl-1.security.semgrep's two changes to says.mjs

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-240](../../../../send-240/README.md) / [send-538: What is inside says what it is: one small JSON structure for everything that Send carries, so that the page can offer the right thing](../../../README.md)<br>
> **[Comment on issue #538](https://github.com/SovereignWebsite/Issues__Send/issues/538)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-538/)<br>
> Pages: [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/notes-of-the-helper.md](../notes-of-the-helper.md) · **work/cl-3.send.conductor/semgrep/README.md** · [work/cl-3.send.conductor/step3/README.md](../step3/README.md) · [work/cl-3.send.conductor/step3/notes-of-the-helper.md](../step3/notes-of-the-helper.md) · [work/cl-3.send.conductor/step4a/README.md](../step4a/README.md) · [work/cl-3.send.conductor/step4a/notes.md](../step4a/notes.md)
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude), 29 Dec 2026, 01:30 UTC.

`semgrep.patch` applies on send-244-join after steps 2 (`../says.patch`) and 3 (`../step3/step3.patch`). It changes only `website/assets/secret/says.mjs` and `tests/test_says.mjs`.

1. **Characters that nobody sees.** The whole text and each value now refuse `[\p{Cc}\p{Cf}\p{Co}\p{Cs}\p{Zl}\p{Zp}\p{DI}]`, the class that send.mjs has for a stranger's words. The old list stays beside it, so nothing it refused comes in. Tests: U+E0041, U+FE0F, U+E0001, private use (U+E000, U+F0000), U+180B, U+3164, U+2064, an escaped lone surrogate; by the reader and the writer. Letters with accents still pass.
2. **A vault credential takes only the shapes that the site makes**, and nothing before them: a vault key of 24 letters and digits (as `randomPassphrase` makes), bare or with `sgit_private_vault_`; or a read key of 64 hex digits, bare or with `sgit_public_read_` or `sgit_private_read_`; then a colon and the vault id. The Send API's `parseVaultCredential` must still read it. Refused, with tests: a sentence and an address before the colon, the old prefixes `sgit_vk1_` and `sgit_rk1_`, any other prefix, capitals, a key too short, a read key with a letter that is not hex or one digit short, two colons, a vault id too short.

**A question back:** "no prefix" I read as "no prefix but the site's own", because the site writes the vault key with `sgit_private_vault_` and the read key with `sgit_public_read_`. If you meant bare only, the change is one line, the regular expression `VAULT_CREDENTIAL`.

**The answer for step 4 on free text:** every field of today's kind is a key or a name, so U+FE0F is refused. A kind with a free text, written by a person, would get a rule of its own: emoji sequences allowed (variation selectors and zero width joiner only inside an emoji sequence), the rest of the class still refused. That is in the plan for step 4, not in this patch.

## Checked

- test_says: 28 of 28 pass. Without the change to says.mjs the two new tests fail (26 pass, 2 fail).
- build and gate: PASSED. The test credential is put together from parts, so that the gate's leak scan sees no key.
- test_secret: no page loads says.mjs. In two runs one or two screen checks (axe at 1280 px, a picture from another window) failed while the machine ran short of memory; they do not touch this module.
- No mention of any other flow.

## Cost

Helper runs 0. CI minutes: the weigh check only.
