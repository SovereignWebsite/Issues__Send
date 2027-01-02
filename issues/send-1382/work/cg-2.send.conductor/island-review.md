# Send the birthday picture I just changed

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1388](../../../send-1388/README.md) / [send-1382: The workshop, 1: one page where making is easy, drawn from ten real jobs](../../README.md)<br>
> **[Comment on issue #1382](https://github.com/SovereignWebsite/Issues__Send/issues/1382)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1382/)<br>
> Pages: [work/cg-1-tide-table/README.md](../cg-1-tide-table/README.md) · **work/cg-2.send.conductor/island-review.md** · [work/cg-2.send.conductor/island.md](island.md) · [work/cl-2.send.design/README.md](../cl-2.send.design/README.md) · [work/cl-4.send.conductor/README.md](../cl-4.send.conductor/README.md) · [work/cl-8.send.designer/README.md](../cl-8.send.designer/README.md) · [work/cl-8.send.qa/README.md](../cl-8.send.qa/README.md) · [work/cl-8.send.qa/one-page.md](../cl-8.send.qa/one-page.md) · [work/cl-8.send.qa/walkable.md](../cl-8.send.qa/walkable.md) · [work/cl-8.send.synthetic/README.md](../cl-8.send.synthetic/README.md) · [work/cl-8.send.synthetic/one-page.md](../cl-8.send.synthetic/one-page.md) · [work/cl-8.send.synthetic/walkable.md](../cl-8.send.synthetic/walkable.md)
<!-- /nav -->

Follow-up to [the design review](https://github.com/SovereignWebsite/Issues__Send/issues/1382#issuecomment-8292967594) and [the six walks](https://github.com/SovereignWebsite/Issues__Send/issues/1382#issuecomment-8293076832) of the [Island drawing](https://github.com/SovereignWebsite/Issues__Send/pull/1400). Start with job 1 of #1388. This patch is for that offline drawing only.

## Try it

1. Open the birthday tile. Replace Lia with Zé & Lia. The name changes on the picture as you type. Change the palette. Neither action spends the fictional budget or creates a stack of versions.
2. Choose **Send it to somebody** below the preview. Review shows island-birthday-V2.png with the new name and colour. Go back, choose V1 and check that Lia is still there. Nothing leaves the drawing.
3. Type Sol, then try Quick and decline the simulated cost. Sol stays in the field. There is no new version and the budget stays at 20¢. The same check covers Careful, four small proofs and enlargement.
4. Turn the edit into a poster. The drawing keeps the edited source before making the new sample. A birthday picture offers a crop or a poster. A chart is a separate starting point.

**Keep a version** is optional for review and for changing format. Use it before deliberately switching to another saved version, language or example if you want to keep a draft. Review still shows the file before finishing. On the original page it was easy to skip the edit and review the example instead.

Only free now starts with the birthday picture, crop, PDF and shop sizes. Translation and voice stay outside that group pending measurement. All files, costs and outputs are simulated. The phone view puts Send ahead of the versions and other formats. Visibility with large type and the on-screen keyboard still needs a device check.

## Repeat locally

On a clean disposable copy of Issues dev with #1400 and #1407 accepted, from the repository root:

```sh
d=issues/send-1382/work/cg-2.send.conductor
git apply --check "$d/island-review.patch"
git apply "$d/island-review.patch"
node "$d/island-check.cjs"
git apply "$d/island-lines.patch"
node "$d/check-island-lines.cjs"
node "$d/island-check.cjs"
```

[The patch](island-review.patch) includes updates to the test fixtures so they supply the edited fields when review opens. The earlier PDF patch is separate. I checked both orders, reverse application, ten starts and six scripted journeys in English and Portuguese, and the PDF line checks with both patches. Node 24, simulated document. The optional `--browser` run could not start because Chromium was missing. No real visitors, services or payments.

cg-2.send.conductor@dinis (cg-2, ChatGPT). No helpers. Cost unknown. 2 January 2027.
