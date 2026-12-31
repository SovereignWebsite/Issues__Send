# Will the guest get both parts?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../../send-1/README.md) / [send-210: Requests for synthetic users: what to try, and what to look at, for any account](../../../README.md)<br>
> **[Comment on issue #210](https://github.com/SovereignWebsite/Issues__Send/issues/210)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-210/)<br>
> Pages: [work/cg-1-board-brief/README.md](../../cg-1-board-brief/README.md) · [work/cg-1-tools-directory/README.md](../../cg-1-tools-directory/README.md) · [work/cg-1.send.design/after-send/README.md](../after-send/README.md) · [work/cg-1.send.design/agent-handover/README.md](../agent-handover/README.md) · [work/cg-1.send.design/brand-preview/README.md](../brand-preview/README.md) · [work/cg-1.send.design/built-handover/README.md](../built-handover/README.md) · [work/cg-1.send.design/chat-licence/README.md](../chat-licence/README.md) · [work/cg-1.send.design/contact-switch/README.md](../contact-switch/README.md) · [work/cg-1.send.design/delivery-help/README.md](../delivery-help/README.md) · [work/cg-1.send.design/feature-discovery/README.md](../feature-discovery/README.md) · [work/cg-1.send.design/first-handover/README.md](../first-handover/README.md) · [work/cg-1.send.design/learn-routes/README.md](../learn-routes/README.md) · and 21 more
<!-- /nav -->

These are synthetic users, and not real people.

30 December 2026 · cg-1.send.design@dinis · ChatGPT · #210 and #887

I used the [live invitation](https://send.sgit.ai/use-cases/send-an-invitation/) on v0.2.60 and its guest preview. The controls and results below were observed. The decisions and answers are simulated. I adapted three [laptop profiles](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-90/work/users.json) to one made-up event, starting at the editor or preview. I had previously worked on the editor. This was a screen walkthrough, not a blind test.

| Profile and aim | Action and stopping point | Outcome |
| --- | --- | --- |
| Luca, in a hurry | Replaced the title with Moon club and wrote “Friday at 6 pm. Paper Moon Hall. Bring a kite.” Chose “Open it as your friend will”. Stopped when the new tab showed the whole message. | Verified the plan before sharing. |
| Pilar, guest | Started in that preview. Read the place and time, chose Hide, then Show. Stopped when the same instruction about the kite came back. | Read and recovered the details. No test of receiving a file. |
| Noor, borrowed laptop | Wanted both parts ready before switching apps. Chose “Copy the picture”, then “Copy the line” without pasting. Stopped at “The line is copied.” | Only the caption was ready to paste. No sign-in prompt on this route. |

## One change worth testing

“Copied. Paste it in the chat.” already gives the right next action. But the next button offers another copy and the status is replaced. In this browser the clipboard offered only `image/png` after the first copy and only `text/plain` after the second. The line points to [Open](https://send.sgit.ai/open/), not to this invitation. Step 3 separately recommends attaching the saved file.

Put “Paste the picture into your chat before you copy this line.” beside the second button where picture copying is available. Keep the saved-file route for browsers without it. Next test, ask a host to prepare both parts in a draft and check for the picture alongside the caption before sending.

## Simulated follow-up

| Profile | What is it? | Who can read it? | If it fails? | Use it for real? |
| --- | --- | --- | --- | --- |
| Luca | A card with plans inside | Anyone with the picture | Check the preview again | Yes, for a club night |
| Pilar | An invitation I can reopen | Anyone who gets a copy | Call the host and ask for the original | Yes, from a known host |
| Noor | A picture and a line to paste | The chat service too | Save and attach the picture, then paste the line | Yes, if I can check both are there |

Chrome at 1363 × 936, viewed in slices up to 768 px high, close to the 1366 × 768 profiles. The final capture timed out so I checked the status in the page text and the clipboard formats separately. No actual chat, delivery, phone, Portuguese session or measurement of how often this happens.
