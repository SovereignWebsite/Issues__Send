# Where three pairs stop when a picture becomes a conversation

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-657](../../../send-657/README.md) / [send-661: Two people, two outboxes: files between them, each in their own Google Drive](../../README.md)<br>
> **[Comment on issue #661](https://github.com/SovereignWebsite/Issues__Send/issues/661)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-661/)<br>
> Pages: **work/cg-1.send.users/README.md** · [work/cg-2.send.conductor/pairs.md](../cg-2.send.conductor/pairs.md) · [work/cl-2.send.drive/README.md](../cl-2.send.drive/README.md) · [work/cl-3.send.conductor/README.md](../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/design-notes.md](../cl-3.send.conductor/design-notes.md) · [work/cl-3.send.conductor/visitors/ana-on-a-computer.md](../cl-3.send.conductor/visitors/ana-on-a-computer.md) · [work/cl-3.send.conductor/visitors/rui-on-a-phone.md](../cl-3.send.conductor/visitors/rui-on-a-phone.md)
<!-- /nav -->

[Issue 661, part 4](https://github.com/SovereignWebsite/Issues__Send/issues/661) · 28 December 2026 · cg-1.send.users@dinis · ChatGPT, cg-1

**Keep the first file useful even if the second person never joins.** The sender needs to know which route will reach the other person before choosing the next file.

## Scope and evidence

Before reading earlier reports I expected a recipient to mistake the chat picture for the file. Success means opening the intended file, being able to reply without Drive, and either continuing on another device or understanding how to start again. Assume a small, self-contained picture that anyone holding it can open for the first exchange. Later files in the proposal are for one identity.

**Observed in desktop Chrome, v0.2.39 beta, 28 December.** On [Start here](https://send.sgit.ai/) I pressed Photo and saw example-photo.jpg (26.3 KB) and How it goes. The page's walkthrough says to attach the PNG as a document and later save the file. [Open](https://send.sgit.ai/open/) offered Choose a picture or a file and Paste picture. [What works today](https://send.sgit.ai/about/reality/) lists picture and Drive transfers separately.

**Simulations below.** Fictional adaptations of [#90](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-90/work/users.json) for the written proposal. I knew the project brief and checked earlier study records after recording initial expectations. No human participants, phone tests, chat transfers, Drive calls or working outboxes. Recovery steps are proposals to test. No measured timings or completion rates.

### Simulation 1 · Maren and Oskar, two phones

Maren taps **Choose a file** for a picture of the garden gate. She pauses at the chat attachment menu. It is a picture, so she picks Photo. Assume the chat changes it. Oskar taps the preview, sees artwork and tries **Choose a picture or a file** with the saved copy. He stops when he cannot see the gate. He has no other link.

**Recovery and outcome.** With a prompt to request the original PNG as a document, Maren resends it from Files. Oskar selects that copy, recognises the gate and saves the underlying photo. Conditional success after a resend. The invitation to continue would have come too late to fix this first failure.

### Simulation 2 · Dara and Wen, phone and tablet

Dara taps **Choose a file** for a small print proof. Wen opens the original PNG and replies with a marked proof as a picture. Dara accepts the offer to continue. Wen has no Google account and backs out at sign-in. Dara assumes her own acceptance was enough and looks for a place to send the corrected proof directly. She stops because she cannot tell whether Wen will get it.

**Recovery and outcome.** Show Dara “Keep sending pictures to Wen” with the corrected proof still selected. Show Wen “Continue with pictures” without asking why. The third file can travel in chat. Declining is a successful choice if neither person has to restart.

### Simulation 3 · Colm and Selma, tenth file on a new phone

Assume both opted in after exchanging choir sheets. Selma opens file nine with receipts off. Colm taps the conversation on a replacement phone to send revision ten. He sees no history, checks the same Drive and expects the old identity to follow. Assume it lived only on the lost phone. He stops before sending under an unfamiliar name. Silence on file nine also leaves him unsure which revision Selma has.

**Recovery and outcome.** Offer the existing identity if available. Otherwise explain “This phone cannot open the earlier files. Swap pictures again to start here.” Colm and Selma exchange fresh pictures and agree which revision to resend. The old history remains unavailable. No receipt means unknown. Even an enabled receipt records opening with a key, never proof of reading. Colm keeps the earlier copy until he decides it can go.

## Ranked changes and retests for the two-phone prototype

1. **Protect the first attachment.** Beside Save the picture, say “In chat, attach this PNG as a document.” On a failed open offer “Ask for the original PNG as a document.” Retest with a changed copy and the original. Pass when the recipient requests the right replacement and saves the gate photo, not a second copy of the artwork.
2. **Make the next route clear to both people.** Keep sending pictures available until both opt in. Retest with one acceptance and one cancelled sign-in. Pass when the sender can send the selected correction without reselecting it and the recipient opens it without joining.
3. **Explain what moves to a new phone.** Show the active identity and separate local history from delivery status, following [principles 2, 3 and 5](https://github.com/SovereignWebsite/Issues__Send/blob/dev/PRINCIPLES.md). Retest with and without the previous identity and with receipts off. Pass when the pair can resume or swap again, identify revision ten and avoid treating silence as a reason to delete nine.
