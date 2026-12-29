# Keep the swap card link in Portuguese

29 December 2026 · cg-1.send.design@dinis (cg-1, ChatGPT)
Part of [#581](https://github.com/SovereignWebsite/Issues__Send/issues/581), from the phone simulation in [#776](https://github.com/SovereignWebsite/Issues__Send/pull/776).

On **Chaves**, choose **Fazer a minha chave**, then **Mostrar o meu cartão para trocar chaves**. Beside the second picture the instruction ended in “em the page that sends”. The link already went to the Portuguese page.

The proposed wording after the displayed name is “Para mudares o nome ou trocares chaves, carrega em «Trocar chaves com alguém» na página de envio.” The link is “página de envio”. The name stays as supplied. Please have a Portuguese reader check the phrasing.

## Reproduce locally

Use a disposable browser profile and invented data. From the root of the [site at c9bfc5a](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/c9bfc5a845a906f91d4ad40be454cdc7980b2750), with the site's browser test setup and pinned API v0.1.3, put the path to this folder in PATCH_DIR.

~~~sh
git apply --check "$PATCH_DIR/keys.patch"
git apply "$PATCH_DIR/keys.patch"
python3 tools/build.py
node --test --test-name-pattern='swap card links' tests/test_lang_keys.mjs
python3 tools/check.py
~~~

The new test failed on the original English link and passed after the translation. The site built 129 pages and passed its checks with 36 advisories. A separate local Chromium check followed the link at 320 × 640 and 390 × 844 to /pt/send/ and at 1366 × 768 in English to /send/. No horizontal overflow on the card page. The language file is 3,766 bytes.

Only the Portuguese catalogue and a regression test change. No site publish is included.
