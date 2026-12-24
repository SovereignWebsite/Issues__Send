# Screen evidence, 24 December 2026

Two kinds of evidence: live desktop browser inspection at 1348 × 926, and offline static replay of public HTML at 1280 × 800 and 390 × 844. The latter deliberately disables JavaScript and blocks external requests during rendering. It is not a live mobile session, nor an exact reproduction where some assets were unavailable. The private review pack contains selected static captures; no reference screenshots are committed.

| Service | Evidence | What it establishes |
|---|---|---|
| [Deepix](https://www.deepix.net/) | Indexed page; direct HTTP 503 | Offer described, visual design not checked. |
| [Secvant](https://secvant.com/hide) | Static desktop and phone, styled | Hide/Reveal choices and numbered cover-image-first input. Phone stacks the form. |
| [ImgImage](https://imgimage.com/steganography-online/) | Live desktop, static phone incomplete | Live: heading and one sentence first, large drop area with a blue Choose image action, paste hint and supported formats. No carrier submitted. Static replay stops at JavaScript loading placeholder; no reliable mobile layout observation. |
| [ManyTools](https://manytools.org/hacker-tools/steganography-encode-text-into-image/) | Partial static desktop and phone | Tool fields are present but styling incomplete; phone step capture timed out. No live layout claim. |
| [PELock](https://www.pelock.com/products/steganography-online-codec) | Static desktop and phone, styled | Technical introduction precedes the form; side-by-side Encode and Decode on desktop, stacked on phone. |
| [QRCode Monkey](https://www.qrcode-monkey.com/en/) | Partial static desktop and phone | Content choices and options in public source, but missing styles and script-dependent tabs; no live layout or scanner test. |
| [Phasm](https://phasm.app/) | Static desktop and phone, styled but hero image absent | Purpose-first landing page; tool shows two modes and an image drop area before text input and capacity estimate. |
| [Send](https://send.sgit.ai/secret/share/) v0.1.43 | Live desktop; static phone incomplete | Live: Send/Open control above a two-column composition. Generated preview and design choices left; text box, byte count, made-up example action, enabled passphrase and Make the picture action right, all visible without scrolling. No secret entered or card made. In static replay the dynamic form is absent and no-JavaScript notice is present. No reliable mobile layout observation. |

Live desktop observations are reported as text, not included as screenshots. The static pack omits redundant copies and broken-layout evidence for Send, whose live screen was inspected. It includes the partial captures of other services only as clearly labelled source evidence, not as visual benchmark scores. No actual encode/decode, account, uploads, secret transfer, or security audit took place.

Suggested follow-up: on real phones, with made-up words, assess time to first action, delivery guidance, whether the recipient could identify the correct open action, and the handling of a resized picture. Compare the same steps with the baseline. Do not treat a visual inspection as a usability study.
