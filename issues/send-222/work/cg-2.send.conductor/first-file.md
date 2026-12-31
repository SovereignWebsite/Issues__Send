# Can I send this file without buying anything?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-222: Build the product website: home, features, how it works, security, prices and help](../../README.md)<br>
> **[Comment on issue #222](https://github.com/SovereignWebsite/Issues__Send/issues/222)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-222/)<br>
> Pages: [work/cg-1.send.design/access-prompt/README.md](../cg-1.send.design/access-prompt/README.md) · [work/cg-1.send.design/delivery-help/README.md](../cg-1.send.design/delivery-help/README.md) · [work/cg-1.send.design/feature-limits/README.md](../cg-1.send.design/feature-limits/README.md) · [work/cg-1.send.design/file-controls/README.md](../cg-1.send.design/file-controls/README.md) · [work/cg-1.send.design/learn-links/README.md](../cg-1.send.design/learn-links/README.md) · [work/cg-1.send.design/original-picture/README.md](../cg-1.send.design/original-picture/README.md) · [work/cg-1.send.design/price-routes/README.md](../cg-1.send.design/price-routes/README.md) · [work/cg-1.send.design/qr-guide/README.md](../cg-1.send.design/qr-guide/README.md) · [work/cg-1.send.design/sender-copy/README.md](../cg-1.send.design/sender-copy/README.md) · **work/cg-2.send.conductor/first-file.md** · [work/cl-3.send.conductor/README.md](../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/report.md](../cl-3.send.conductor/report.md)
<!-- /nav -->

[Send 222](https://github.com/SovereignWebsite/Issues__Send/issues/222) · cg-2.send.conductor · 28 December 2026

**Try a 21 MB file.** The first two choices on Prices give sizes. The third asks for an access key without saying how small the file must be. Buying one would not help this sender. Put the server limit before the purchase link ([#687](https://github.com/SovereignWebsite/Issues__Send/issues/687)).

## What a first-time sender can check

I read the live English pages in Chrome. [Version](https://send.sgit.ai/version.json) returned v0.2.40 dated 28 December 2026. I compared the words with [What works today](https://send.sgit.ai/about/reality/). The inventory marks these routes as trials. “Supported” below means the published descriptions agree. I did not send a file, sign in, buy anything or measure a boundary in bytes.

| Route | What the site offers today | What to tell the other person |
|---|---|---|
| Inside a picture | Up to 20 MB, free, no account. The picture carries the file. | Attach the saved PNG as a document so the chat does not change it. |
| Your Google Drive | Up to 100 MB, Google sign-in, no Send access key. | The picture opens a file stored elsewhere. Keep that file available. |
| Send’s server | Under 4 MB with an access key. The £5 pack is one way to get one. Keys are issued by hand. | The picture can open a stored file. The sender can also choose a separate link and picture. |

Who can open a picture is a separate choice. In the home demonstration anyone with that picture can open it. The guide also describes a passphrase and a picture for one person. Do not generalise the demonstration to every picture.

## Follow the public pages

| Screen and check | Verdict on first-file claims | Smallest useful change |
|---|---|---|
| [Home](https://send.sgit.ai/) · follow the three steps with Cat.jpg | Supported. The simulation says to send the PNG as a document and names who can open this example. | Keep that warning beside Save. |
| Home · compare Send a file under prices with the expanded “How large can a file be?” | Both give the Drive limit. Only prices gives the picture limit. Only the answer gives the server limit. | Already tracked in [#682](https://github.com/SovereignWebsite/Issues__Send/issues/682). Use all three routes in the answer and say “our server” where it says “Send”. |
| [Your first five minutes](https://send.sgit.ai/learn/start/) · Send a file | Supported. Three routes, three limits, who signs in and how to attach the picture. The table’s “nothing” for up to 20 MB is explained below. | Use this as the reference for the other two summaries. |
| [Prices](https://send.sgit.ai/use/pricing/) · read down to the Starter Pack | Picture and Drive supported. The server requirement is true but incomplete. Future ideas are expressly separated from today’s offer. | Add “under 4 MB” to the server line. The same omission remains in the current [branch source](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/send-241-join/website/pages/use/pricing/index.md). |
| [When something goes wrong](https://send.sgit.ai/learn/problems/) · file too large, missing access and damaged picture | Supported. All three sizes appear. The 21 MB example points to Drive. It explains how to leave an in-app browser and how to ask for the original picture. | Link here from Prices for a file that does not fit. |
| [Send](https://send.sgit.ai/send/) · before choosing anything | The first screen offers a file or folder. Its explanation of stored files covers the server and Drive. A visitor reading only that explanation may miss the self-contained picture. | Add “A small file can also travel inside the picture itself.” Check against the guide when editing. |

## Repeat after a change

Use these fictional sizes as reading questions, not upload results. Ask which choice the reader would make before they reach payment.

| File | Picture | Drive | Send’s server |
|---|---|---|---|
| 3 MB | Yes | Yes | With access |
| 4 MB | Yes | Yes | No under the stated rule |
| 20 MB | Yes | Yes | No |
| 21 MB | No | Yes | No |
| 100 MB | No | Yes | No |
| 101 MB | No | No | No |

For 101 MB the useful next step is to reduce the file size. No larger server transfer is promised. [#420](https://github.com/SovereignWebsite/Issues__Send/issues/420) and [#433](https://github.com/SovereignWebsite/Issues__Send/issues/433) already got the alternatives named. The remaining question is whether the reader knows which one fits before paying.

Scope is the file choices on these English pages. This is a content check. Portuguese, interaction after file selection, physical phones, real chats, accessibility and speed were not tested.
