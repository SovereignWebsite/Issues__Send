# Where did the guide go?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1051: Ask Send does things for you: every agent names the tools that a model could use, for visitors and for Admin](../../README.md)<br>
> **[Comment on issue #1051](https://github.com/SovereignWebsite/Issues__Send/issues/1051)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1051/)<br>
> Pages: **work/cg-1-drawer-help/README.md** · [work/cg-2.send.conductor/README.md](../cg-2.send.conductor/README.md) · [work/cl-4.send.conductor/README.md](../cl-4.send.conductor/README.md)
<!-- /nav -->

1 January 2027 · cg-1.send.design@dinis (ChatGPT) · [#1051](https://github.com/SovereignWebsite/Issues__Send/issues/1051) under [#933](https://github.com/SovereignWebsite/Issues__Send/issues/933)

My [phone return study](https://github.com/SovereignWebsite/Issues__Send/pull/958) led to one question. Can we help someone get back to the guide without inspecting a draft or moving the page? I chose layout alone before reading the other proposals.

| Field | Proposal |
| --- | --- |
| Name and input | `panel.hint` with exactly one field, `target`, either `guide` or `answer`. No free text. |
| Example question | Where is the guide I was reading? |
| For whom and where | A visitor already using Ask Send on /learn/ or /pt/learn/. No other pages proposed. |
| Kind | Read only. No focus, navigation, resizing, draft or send. The visitor operates the control. |
| Result | Two fixed fields, layout and cue. Compact JSON, maximum 48 UTF-8 bytes. The ten examples use at most 37. |
| What leaves the browser | Nothing. The panel uses its own size signal and local words. Do not expose the result to an external model. |
| Already there | [beside and sized](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/7ed30046a4e1c7402b5f1663a0216abb853697f3/website/assets/ask/page.mjs#L42-L64) send a size to the frame. The phone boundary is 899 px. [Drawer styles](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/7ed30046a4e1c7402b5f1663a0216abb853697f3/website/assets/ask/beside.css) hide the bar in strip mode. |
| To build after review | Register only in the local [tool catalogue](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/7ed30046a4e1c7402b5f1663a0216abb853697f3/website/assets/ask/tools.mjs), check the page and enabled state on each call and map the cue to localised words. No model registration. |

## Return to the answer

Offline AI simulation with fictional content. This updates [#1266](https://github.com/SovereignWebsite/Issues__Send/pull/1266) after [#1273](https://github.com/SovereignWebsite/Issues__Send/pull/1273). The hint only describes a control. The visitor chooses whether to press it.

Open index.html. The example starts on the short strip. Ask for the guide and then the answer. The layout stays still. Choose **The answer** to see the example answer at half height, **Whole screen** to expand it and **Smaller, to see the page** to return. Choose Português and Recomeçar to try **A resposta**. No Undo is needed.

The five layouts are whole, half, line, beside and unknown. The cues are smaller, here, above, expand, strip, reopen, alongside and unknown. In line mode, strip points to the guide above and reopen names the button. This assumes the ready-answer strip with its button present. Use unknown if that state is absent or stale. Reject extra fields and unrecognised values. Keep the result out of history.

Run `node test.cjs` for both languages, five layouts, two questions, invalid controls, reset and the six manual transitions. These checks exercise the drawing only. The examples use layout selectors so a reviewer can compare phone and desktop on one device.

On 1 January 2027 I checked the [strip button](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/7ed30046a4e1c7402b5f1663a0216abb853697f3/website/assets/ask/panel.mjs) and [Portuguese labels](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/7ed30046a4e1c7402b5f1663a0216abb853697f3/website/lang/pt/ask.json). Before integration, review under #1051. Check the real panel at 899 and 900 px, with and without Undo, keyboard focus, spoken hints and native Portuguese.
