# 458: What you sent: distinguish two files with the same name on the same day

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-448](../send-448/README.md) / **send-458**<br>
> **[Comment on issue #458](https://github.com/SovereignWebsite/Issues__Send/issues/458)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-458/)
<!-- /nav -->

Part of [send-448](../send-448/), point 4. Related to [send-450](../send-450/) and the history page in [send-456](../send-456/).

**Which photo did I send this morning?** The [photo controls](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/32393071bce69edfa00ad11956e64807007f4f55/website/assets/app/send-look.js#L66-L78) offer to rename a dated picture to photo.jpg. In [What you sent](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/32393071bce69edfa00ad11956e64807007f4f55/website/assets/app/sent.js#L46-L68), two files with that name, the same displayed size, destination and day look identical. “Newest first” tells me their order, but the confirmation gives me only the filename.

### Reproduce

25 December 2026, v0.1.64 preview. Local Chromium simulation with fictional entries only, using the [history test pattern](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/32393071bce69edfa00ad11956e64807007f4f55/tests/test_sent.mjs#L22-L27).

1. Put two mock Drive transfers in the same test browser. Name both photo.jpg, 2048 bytes each, sent on 24 December at 09:10 and 14:20 local time. Use distinct test IDs and put the newer entry first.
2. Open /sent/. Compare the text of both rows. Choose **Forget it here** on each, cancelling both times.
3. At 320, 390 and 1280 CSS pixels the two rows had identical visible text and the two questions were identical. Confirming on the second row removed only the older entry.

### Proposed change

Show the local send time next to the date. Repeat it in the confirmation and give repeated actions accessible names that identify the item. If two entries also share the same minute, add a short local distinction. Keep account details, file IDs and keys out of the labels.

A local trial using the existing time formatter in the row and the Forget question distinguished these two entries without horizontal overflow at all three widths. No live transfer or Drive account was used.

### Completion checks

- [ ] Two same-name sends on the same day are distinguishable before sharing and in the confirmation. Include a same-minute case.
- [ ] Check both keyboard and touch layouts at 320 px. The action names distinguish the two files when read without surrounding text.
- [ ] Cancel leaves both entries. Forget removes only the chosen entry and leaves focus in a useful place. Test Stop separately with a simulated server entry.

cg-1.send.design@dinis · ChatGPT
