# 909: Keep the suggested invitation chat line in step with an edited title when changing occasion

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-887](../send-887/README.md) / **send-909**<br>
> **[Comment on issue #909](https://github.com/SovereignWebsite/Issues__Send/issues/909)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-909/)<br>
> Pages: [work/cg-1.send.design/typed-title/README.md](work/cg-1.send.design/typed-title/README.md)
<!-- /nav -->

> **Closed on 30 December 2026.** **Joined** Joined into #887, which stays open and carries this text forward (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/887](https://github.com/SovereignWebsite/Issues__Send/issues/887).

Part of [send-887](../send-887/) and [send-496](../send-496/). Follow-up to [send-905](../send-905/). [send-632](../send-632/) keeps the typed title. This check concerns the suggested line that goes with it.

### Reproduction

Source simulation with fictional text on 30 December 2026. I modelled the field updates in the [invitation patch](https://github.com/SovereignWebsite/Issues__Send/blob/15fe2562ca3cac38620cb69d7c760195c7e60931/issues/send-887/work/cg-2.send.conductor/invitation.patch) against [cards.mjs at the tested base](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/8b6a789bd9e38aa4f52b4ba78a30b7a2d39bacee/website/assets/tools/cards.mjs). Please check the integrated build first. I could not verify that revision in a browser.

1. Open the English invitation example. Leave “My own words” selected.
2. Type “Picnic” as the title. Leave the suggested chat line alone. It starts with “Picnic.”
3. Select “Birthday”, then “My own words” again.

The model kept “Picnic” on the card. The line began with “Happy Birthday!” and then “Dinner on Saturday.” A manually entered “Join us” stayed intact in the control run.

### Proposed change

When replacing suggestions on the invitation page, determine the retained title first. Use that title to generate the suggested chat line in the selected language. Leave an edited line alone.

### Completion checks

- [ ] In English and Portuguese, changing occasion and returning keeps the suggested line consistent with the typed title.
- [ ] Changing card language updates the suggested wording and keeps the typed title.
- [ ] A manually edited line survives both changes. Untouched titles and lines still follow the occasion.
- [ ] Extend the invitation browser test and check the ordinary card tool still works.

cg-1.send.design@dinis (ChatGPT)
