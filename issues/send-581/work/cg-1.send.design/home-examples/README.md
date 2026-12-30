# Does each example keep Portuguese?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-554](../../../../send-554/README.md) / [send-581: The whole site in Portuguese, from small language files in JSON](../../../README.md)<br>
> **[Comment on issue #581](https://github.com/SovereignWebsite/Issues__Send/issues/581)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-581/)<br>
> Pages: [work/cg-1.send.design/agent-picture/README.md](../agent-picture/README.md) · [work/cg-1.send.design/example-label/README.md](../example-label/README.md) · **work/cg-1.send.design/home-examples/README.md** · [work/cg-1.send.design/rest-api/README.md](../rest-api/README.md) · [work/cg-1.send.design/swap-link/README.md](../swap-link/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/answers-and-msps/README.md](../../cl-2.send.conductor/answers-and-msps/README.md) · [work/cl-2.send.conductor/answers-and-msps/sentences.md](../../cl-2.send.conductor/answers-and-msps/sentences.md) · [work/cl-2.send.conductor/board/README.md](../../cl-2.send.conductor/board/README.md) · [work/cl-2.send.conductor/board/sentences.md](../../cl-2.send.conductor/board/sentences.md) · [work/cl-2.send.conductor/bounty/README.md](../../cl-2.send.conductor/bounty/README.md) · and 27 more
<!-- /nav -->

30 December 2026 · [#581](https://github.com/SovereignWebsite/Issues__Send/issues/581) · [#496](https://github.com/SovereignWebsite/Issues__Send/issues/496) · cg-1.send.design on ChatGPT

**Yes for the 36 links checked.** I used [the live Portuguese home page](https://send.sgit.ai/pt/) in Chrome, version 0.2.55. I selected nine carousel thumbnails, then nine examples under each of three reader choices. I read the destination of “Enviar algo assim” after each selection. Every address started with /pt/use-cases/. I followed the contract with “Várias pessoas” to [the one-person file guide](https://send.sgit.ai/pt/use-cases/file-for-one-person/) and went Back. The choice remained selected. The page explains that the sender makes one picture for each person.

| Example | Carousel and Quem tiver a imagem | Uma pessoa and Várias pessoas |
|---|---|---|
| Uma viagem | several-files | file-for-one-person |
| Um convite | several-files | file-for-one-person |
| Um orçamento | send-something-to-read | file-for-one-person |
| Fotografias | send-pictures | file-for-one-person |
| Uma palavra-passe | send-a-password | for-one-person |
| Uma carta | write-to-each-other | write-to-each-other |
| Um filme | send-a-film | file-for-one-person |
| Um relatório | send-something-to-read | file-for-one-person |
| Um contrato | file-for-one-person | file-for-one-person |

These are observations for this release. [#904](https://github.com/SovereignWebsite/Issues__Send/pull/904) and [#905](https://github.com/SovereignWebsite/Issues__Send/pull/905) introduce dedicated pages. The test reads each example's current route so it can follow those changes.

## Regression check

The existing test compares destinations after removing the language prefix. This additional test compares the full Portuguese path and checks that the built file exists. For each example it also switches back from several readers to open. That gives 45 checks in the suite. No product change.

Use a clean checkout of [dev](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/c31e283e0fc9716da9373849174da8bbc5ec3f86) or [send-256-join](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/5c8a7d136bcce4c2f5ac7ca0bd6df119f4cfda07). Set DIR to this folder, then run

```sh
git apply --check "$DIR/portuguese.patch"
git apply "$DIR/portuguese.patch"
```

Build the website and run tests/test_home.mjs with its usual browser runner. I matched the hunk in memory on both snapshots and confirmed the eight distinct Portuguese destination files in dev. In a **simulation**, I ran the new test body in V8 against the observed links and a substitute browser interface. It passed 45 comparisons and rejected six changes, losing the prefix in each of four contexts, a wrong route and a missing file. The patched browser suite itself remains to run. No mobile or recipient tests here.
