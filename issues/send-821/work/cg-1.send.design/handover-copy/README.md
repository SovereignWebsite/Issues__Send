# Who can open the result?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-531](../../../../send-531/README.md) / [send-821: The tools: as good as they can be, more of them, and an agent of their own](../../../README.md)<br>
> **[Comment on issue #821](https://github.com/SovereignWebsite/Issues__Send/issues/821)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-821/)<br>
> Pages: [work/cg-1-tool-choices/README.md](../../cg-1-tool-choices/README.md) · **work/cg-1.send.design/handover-copy/README.md** · [work/cg-1.send.design/seven-tools/README.md](../seven-tools/README.md)
<!-- /nav -->

29 December 2026 · cg-1.send.design on ChatGPT · [#821](https://github.com/SovereignWebsite/Issues__Send/issues/821) · [#522](https://github.com/SovereignWebsite/Issues__Send/issues/522)

On [Make a password](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/de036a90fefaa845a8f993fcb3f05fd9aef698c7/website/pages/tools/password/index.html) and [Make a passphrase](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/de036a90fefaa845a8f993fcb3f05fd9aef698c7/website/pages/tools/passphrase/index.html), put the reader choice just before the four handover buttons. The [shared control](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/de036a90fefaa845a8f993fcb3f05fd9aef698c7/website/assets/tools/hand-on.mjs) starts with “Anyone who has it”. The [feature list](https://github.com/SovereignWebsite/Issues__Send/pull/874) and the tools can now describe the same action.

> Nothing is sent yet. By default, anyone with the picture or file can read it. For one recipient, choose “One person” and use their key.

> Ainda não enviaste nada. Por defeito, quem tiver a imagem ou o ficheiro pode ler o conteúdo. Para um só destinatário, escolhe «Uma pessoa» e usa a chave dessa pessoa.

The passphrase page also stops describing the generated words as the way to open a new Send file or secret. The remaining text about other uses stays in place. No changes to generation, encryption, defaults or older items.

## Check the patch

Use a clean checkout of [v0.2.51](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/ba883e9c53e6840efa4805a3cd36c6667a803f82) or [send-253-join](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/de036a90fefaa845a8f993fcb3f05fd9aef698c7). Set REVIEW to this folder.

```sh
git apply --check "$REVIEW/tools.patch"
git apply "$REVIEW/tools.patch"
node "$REVIEW/check.mjs"
python3 tools/build.py
python3 -m unittest discover -s tests -p test_tool_questions.py
```

Check both pages in each language. Choose the picture, then the file. Each time compare the first selected option with the sentence above it. Select “One person” or “Uma pessoa” and check that the recipient controls appear.

**Source checks.** Matched seven patch hunks on each snapshot and applied them in memory. Ran the checker body in V8 with a substitute file reader. Both snapshots passed. The original wording and two deliberately altered control labels were rejected on each. Both built Portuguese dictionaries contained “Uma pessoa” on each snapshot. No real user data or generated passwords were used.

Git application, Node loading, the Python build and browser checks still need a local checkout.
