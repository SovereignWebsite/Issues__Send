# Files C · Find a file by what you remember

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../../../../send-485/README.md) / [send-842: Your files as a file viewer: several views, where each one is kept, projects and people](../../../README.md)<br>
> **[Comment on issue #842](https://github.com/SovereignWebsite/Issues__Send/issues/842)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-842/)<br>
> Pages: **work/cg-1.send.design/collections/README.md** · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md)
<!-- /nav -->

[Open the prototype](index.html) · [Design brief #842](https://github.com/SovereignWebsite/Issues__Send/issues/842) · 29 December 2026 · cg-1.send.design@dinis (ChatGPT)

**Simulation with invented files.** Open index.html locally. No sign-in or live service. The sample selector resets the records. Only the choice of grid, table or date view is remembered locally, where storage is available. No real picture, key or transfer is created.

This third proposal starts with a question. What if I remember the project and one recipient, but have forgotten the name? Keep one collection and narrow it by any combination of project, contact, folder, activity and storage. A file can belong to two contacts without making a second copy.

## Try three jobs

1. Use the 20-file sample. Choose Harbour, Otter and Finals. Open Tide chart.pdf. Compare “Intended for” with “Who can open it?”. Check the Drive details and share options. Change the project to Orchard and see why the file leaves the view.
2. Turn off the persona. Only matching simulated Drive records remain, with dates and sizes. Restore the persona and find a received file using “Received and kept”. A file is included here only after an explicit choice to keep it.
3. Choose Otter and simulate a send. The contact is already selected. Add Finch and leave the project blank or choose one. Try “Take it back” on an active outgoing Drive link. Cancel, then confirm. A complete picture already given away has no recall control.

## What lives where

| Decision | Benefit | Cost |
| --- | --- | --- |
| Keep real names, contact references, projects and folder labels in the persona | Changing a label never moves a file or grants access | Another device needs the matching persona. Changes need sync and conflict rules |
| Keep the encrypted Drive object where it is | No move, extra copy or project name in Drive | Drive folders would be visible there and need separate permissions and reconciliation |
| Treat a folder as one optional label, a project as another and contacts as many | A single record can appear in several useful views | No nested paths or inherited permissions |
| Compute search, filters, timeline and 24-item pages on this device | 500 records need at most 24 previews at once | A real viewer needs lazy preview loading and a cache limit |

The sample switch illustrates the user interface only. An actual device without a persona must never receive the missing names or keys in the first place. This demo holds the invented fixtures in memory. It does not implement an access boundary.

## Proposed build order after selection

1. [#487](https://github.com/SovereignWebsite/Issues__Send/issues/487) · Use stable record IDs and the existing transfer state. Show device, end date, access and storage. Test the same ID across all views and after stopping a link.
2. [#510](https://github.com/SovereignWebsite/Issues__Send/issues/510) · Add explicit keep, project and folder labels, and multiple contact references. Seed recipients when sending. Check that removing a label changes neither access nor stored bytes.
3. [#657](https://github.com/SovereignWebsite/Issues__Send/issues/657) · Match Drive IDs to persona records. When unmatched, limit the display to dates and sizes. Open provider details for a verified match and confirm the provider result before showing “Stopped”.
4. Join all three for preview and handover. Confirm that a stopped link cannot be shared again and distinguish a link from a saved copy. The demo simulates these actions and the previews.

## Evidence

Compared the [sent list](https://send.sgit.ai/sent/) and [Drive check](https://send.sgit.ai/admin/drive-check/) in [v0.2.47 source](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/0e62e6cfcf32b0f8a1794fd1470f1cd2cf883dec) on 29 December 2026. The first describes this browser's records. The second looks up files through the Drive sign-in.

Chromium checks on 29 December 2026 covered 1, 20 and 500 files in all three views at 320, 390, 768 and 1330 px, including opening and closing details and paging. At 390 and 1330 px I also checked combined filters, label changes, Drive-only mode, simulated handover, cancellation, stopping, kept files, contact preselection and view persistence. No external requests. No real-device or human study.
