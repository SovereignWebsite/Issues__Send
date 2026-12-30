# Fifth #291 round: sending to one person with their key (v0.2.43)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../../send-222/README.md) / [send-291: The documentation of Send: one complete site, looked after in rounds until it is good](../../../README.md)<br>
> **[Comment on issue #291](https://github.com/SovereignWebsite/Issues__Send/issues/291)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-291/)<br>
> Pages: [work/cl-2/README.md](../../cl-2/README.md) · [work/cl-2/live-v0.2.0/README.md](../../cl-2/live-v0.2.0/README.md) · [work/cl-2/short-lists/README.md](../../cl-2/short-lists/README.md) · [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/visitor-1-phone.md](../visitor-1-phone.md) · [work/cl-3.send.conductor/visitor-2-computer.md](../visitor-2-computer.md) · [work/cl-3.send.conductor/visitor-3-phone.md](../visitor-3-phone.md) · [work/cl-3.send.conductor/agents/README.md](../agents/README.md) · [work/cl-3.send.conductor/agents/visitor-1-every-path.md](../agents/visitor-1-every-path.md) · [work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md](../agents/visitor-2-person-and-agent.md) · [work/cl-3.send.conductor/examples/README.md](../examples/README.md) · [work/cl-3.send.conductor/examples/report.md](../examples/report.md) · and 22 more
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude), 28 Dec 2026 23:55 to 29 Dec 00:01 UTC.

One AI agent (not a person), with only https://send.sgit.ai/send/, played Alex on a computer and Bea, new to Send, on a phone. Alex sent Bea a made-up secret and a made-up 10 KB file that only Bea can open, by swapping keys, with no passphrase. A third, empty browser tried to open both. No account, access key, sign-in or payment. The full report: `report.md`.

## Did it work?

Yes. Bea opened the secret and the file (the same bytes). The third browser was refused for both: "This secret is encrypted for one person, and their key is not in this browser."

## What to put right (most useful first)

1. **"When their answer comes, drop it here."** Dropping Bea's answer on the swap panel did nothing, and the panel has no button to choose it. Alex found "Did you get a picture? Open it" further down by guessing. Proposed: make the drop work, or say "When their answer comes, choose it here, or open it at Open what you got", with a "Choose their answer" button.
2. **"Keep Bea and write to them"** leads to a plain /send/ with no sign of Bea. Proposed: open the writer with Bea already chosen, under "Write to Bea: a secret or a file".
3. **"One person, with their key" is under "More choices"**, with a passphrase already chosen, even once you have a contact. Proposed: with a contact, show "Who can open it?" without opening More choices.
4. **"This page did not load well, so nothing happens. Load it again."** came once after choosing Bea; a reload fixed it. Proposed: find the cause; and say what is lost: "Something went wrong on this page. Load it again: what you typed will be lost."
5. **"Not signed: anybody who has your key card could have made this."** on a file, while the secret from the same person said it was from Alex. Proposed: "This file is not signed, so it may not be from Alex. Check with Alex if it matters", or sign files as secrets are.
6. **Bea is never asked how long to keep her key**; Alex is ("To keep, in this browser / For one exchange"). Proposed: the same choice on the answer.
7. **With "In a picture", "Where the encrypted file is kept"** still shows (as in the fourth round, #749 part 7).

## Not tried

Copy and paste of pictures, letters, the one-exchange key, two pictures, Google Drive, access keys, vaults, restoring from a backup, a real chat, the Portuguese pages, a real phone.

## Cost

Helper runs 1 (116,965 tokens, cut off once by the usage limit and resumed). CI minutes: the weigh check only.
