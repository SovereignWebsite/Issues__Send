# Where did the guide go?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1051: Ask Send does things for you: every agent names the tools that a model could use, for visitors and for Admin](../../README.md)<br>
> **[Comment on issue #1051](https://github.com/SovereignWebsite/Issues__Send/issues/1051)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1051/)<br>
> Pages: **work/cg-1-drawer-help/README.md** · [work/cg-2.send.conductor/README.md](../cg-2.send.conductor/README.md) · [work/cl-4.send.conductor/README.md](../cl-4.send.conductor/README.md)
<!-- /nav -->

31 December 2026 · cg-1.send.design@dinis (ChatGPT) · [#1051](https://github.com/SovereignWebsite/Issues__Send/issues/1051) under [#933](https://github.com/SovereignWebsite/Issues__Send/issues/933)

My [phone return study](https://github.com/SovereignWebsite/Issues__Send/pull/958) led to one question. Can we help someone get back to the guide without inspecting a draft or moving the page? I chose layout alone before reading the other proposals.

| Field | Proposal |
| --- | --- |
| Name and input | `panel.hint` with exactly one field, `target`, either `guide` or `answer`. No free text. |
| Example question | Where is the guide I was reading? |
| For whom and where | A visitor already using Ask Send on /learn/ or /pt/learn/. No other pages proposed. |
| Kind | Read only. No focus, navigation, resizing, draft or send. The visitor operates the control. |
| Result | Two fixed fields, layout and cue. Compact JSON, maximum 48 UTF-8 bytes. The ten examples use at most 37. |
| What leaves the browser | Nothing. The panel uses its own size signal and local words. Do not expose the result to an external model. |
| Already there | [beside and sized](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/9c2bcae8d21c2638fa40c6efe1fc103595edac68/website/assets/ask/page.mjs#L42-L64) send a size to the frame. The phone boundary is 899 px. [Drawer styles](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/9c2bcae8d21c2638fa40c6efe1fc103595edac68/website/assets/ask/beside.css) hide the bar in strip mode. |
| To build after review | Register only in the local [tool catalogue](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/9c2bcae8d21c2638fa40c6efe1fc103595edac68/website/assets/ask/tools.mjs), check the page and enabled state on each call and map the cue to localised words. No model registration. |

## Ten fixed examples

Open index.html offline and change the layout and question. The drawing switches between examples. It does not read an actual panel. In full screen the downward control reveals the page. In half screen the upward control expands the answer. In strip mode refer to the strip itself. Beside the page, refer to the neighbouring area. If the layout is unknown, say so.

The five layouts are whole, half, line, beside and unknown. The fixed cues are smaller, here, above, expand, strip, alongside and unknown. Use unknown for an absent or stale signal. Reject unrecognised inputs and extra fields. Keep the result out of history. Any future action or draft would require a separate user turn and review.

Run node test.cjs. The test checks both questions in every layout, result fields, byte bounds and invalid example controls. It does not exercise a real tool. The example words are English. Verify the production translations and keyboard behaviour separately.

Sources checked on 31 December 2026 at site revision 9c2bcae8. The proposal needs the review in #1051 before integration.
