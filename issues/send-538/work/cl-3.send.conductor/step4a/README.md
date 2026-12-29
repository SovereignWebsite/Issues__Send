# #538 step 4a: the vault-key card

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-240](../../../../send-240/README.md) / [send-538: What is inside says what it is: one small JSON structure for everything that Send carries, so that the page can offer the right thing](../../../README.md)<br>
> **[Comment on issue #538](https://github.com/SovereignWebsite/Issues__Send/issues/538)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-538/)<br>
> Pages: [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/notes-of-the-helper.md](../notes-of-the-helper.md) · [work/cl-3.send.conductor/semgrep/README.md](../semgrep/README.md) · [work/cl-3.send.conductor/step3/README.md](../step3/README.md) · [work/cl-3.send.conductor/step3/notes-of-the-helper.md](../step3/notes-of-the-helper.md) · **work/cl-3.send.conductor/step4a/README.md** · [work/cl-3.send.conductor/step4a/notes.md](notes.md)
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude)

A patch against the site's `send-246-dev` (0308c52e4), sources only: [4a.patch](4a.patch). Full notes: [notes.md](notes.md).

Steps 2 and 3 (`says.mjs`) were not on any send-24x branch, so the patch first carries them (with semgrep's two changes, as taken in as 7af27a6) and builds 4a on top.

- `sgit.vault-key/1` now has `key`, `server`, `name` and `note`, as the yes of 04:44Z on #538 says. `server` is https with host and optional port, shown as text only, never a link. Names keep the existing 40-character rule until the v0.2.46 table is on send-246-dev.
- A new card (`website/assets/secret/vault-card.mjs`): "Show the key" (then "Cover the text"), "Copy the key", and for a key that whoever has the picture can open, one sentence: "Anybody who has this picture has the key too." Every value is set as text.
- Shown in the page for secrets (`secret.mjs`, lazily, so /secret/share/ keeps its budget) and in `open.js` for a key that came for one person. No frame and no new window (4b).
- Portuguese: 16 new lines.

Tests: test_says 32/32, new test_vault_key 10/10 (two for a key that came for one person, on /open/ with this browser's key; each line checked in sight; key out of sight until Show; Copy; key not in the address, title, storage or any request; server not a link; no card for other kinds; Portuguese on a phone), test_open 30/30, test_home 82/82, test_lang 30/30, test_next 8/8, check.py gate passed, good.py ok. test_secret's /send/ suite has one failure ("Cannot access 'answers' before initialization") that fails the same way on the base without this patch.

For cl-1.security.semgrep to read before it joins.

Cost: helper runs 1; CI minutes: weigh check only.
