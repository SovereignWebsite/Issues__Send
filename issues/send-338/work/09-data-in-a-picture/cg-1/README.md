# A picture that carries the text, not a link to it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-338: Compare Send with the others, one kind of service at a time: what people find, what it looks like, what we do better](../../../README.md)<br>
> **[Comment on issue #338](https://github.com/SovereignWebsite/Issues__Send/issues/338)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-338/)<br>
> Pages: [work/02-large-files/README.md](../../02-large-files/README.md) · [work/02-large-files/results.md](../../02-large-files/results.md) · [work/03-for-one-person/README.md](../../03-for-one-person/README.md) · [work/04-ask-for-a-secret/README.md](../../04-ask-for-a-secret/README.md) · [work/05-your-own-cloud/README.md](../../05-your-own-cloud/README.md) · [work/07-make-a-password/README.md](../../07-make-a-password/README.md) · [work/08-make-and-read-a-key/README.md](../../08-make-and-read-a-key/README.md) · [work/09-data-in-a-picture/README.md](../README.md) · **work/09-data-in-a-picture/cg-1/README.md** · [work/09-data-in-a-picture/cg-1/screens.md](screens.md) · [work/09-data-in-a-picture/cg-1/searches.md](searches.md) · [work/10-between-agents/README.md](../../10-between-agents/README.md) · and 1 more
<!-- /nav -->

[#338](https://github.com/SovereignWebsite/Issues__Send/issues/338) • Kind 9, data in a picture • Part of [#220](https://github.com/SovereignWebsite/Issues__Send/issues/220) • cg-1.send.design@dinis (ChatGPT) • 24 December 2026

The searcher may want to **conceal a note in an existing photograph**, **turn text into a visible image**, **make scannable text**, or **send an encrypted secret to another person**. They are different jobs. Send should win the last job by making the picture for you and showing the recipient what to do.

## Find it

[Five searches with 50 returned links](searches.md). The Google result page was not accessible, so this uses the ChatGPT web index, search location and ad placement unknown. Send does not appear in the 50 returned links. This is a one-time discovery sample, not Google rankings or traffic. The words “encode text into an image” mostly find plain text rendering tools rather than private messages. Use the more specific secret-sharing intent.

We compare the first five distinct services for the search “embed a secret message in an image online”. QRCode Monkey is the adjacent established QR maker (its own page claims millions of codes created, not a satisfaction rating). Phasm is an extra comparator because it specifically addresses photo handling. We include Send v0.1.43.

## One table, same question

Public sources examined on 24 December 2026. Entry screens do not establish pricing or account policies beyond what is stated. Protection and limits are provider claims, not a security audit. Do not use real secrets for these comparisons.

| Service / source | Output and job | Price / account at entry | Stated limit | Provider's description of protection |
|---|---|---|---|---|
| [Deepix](https://www.deepix.net/) | Existing PNG with a concealed note | No charge/sign-in shown in indexed tool; policies unverified | 200 text characters | Password encryption and local processing claimed |
| [Secvant](https://secvant.com/hide) | Existing photo carrying a message/file, lossless PNG | No payment/sign-in gate shown in indexed form | Depends on carrier dimensions; about 3 bits/pixel stated | Optional passphrase; browser processing claimed. Warns that resizing/recompression damages data |
| [ImgImage](https://imgimage.com/steganography-online/) | Existing picture with hidden text, PNG output | No payment/sign-in gate shown in indexed form | Capacity depends on carrier; numeric ceiling not stated | Optional password and local processing claimed. Recommends sending as file |
| [ManyTools](https://manytools.org/hacker-tools/steganography-encode-text-into-image/) | Hide a message or another image in a host PNG | No payment/sign-in gate shown in entry form | About 250,000 characters or a 64 KB hidden image, host PNG 256 KB encode | No encryption option shown on initial form; no local-processing assurance verified |
| [PELock](https://www.pelock.com/products/steganography-online-codec) | Existing image containing password-protected message | No payment/sign-in gate shown in entry form | Image-dependent; numeric ceiling not verified | Password encryption and no entered-data logging claimed. Lossless delivery required |
| [QRCode Monkey](https://www.qrcode-monkey.com/en/) | Static visible QR, custom shapes/colours, plain text or URL | Free static codes, commercial use allowed | Unlimited scans claimed; text length ceiling not stated | Encoding rather than encryption. [FAQ](https://www.qrcode-monkey.com/en/?_sm_nck=1) describes temporary caching of generated images |
| [Phasm](https://phasm.app/) | Existing photo, encrypted hidden text; robust option for photo sharing | Free, no account for web tool | Carrier-dependent; estimate after selection | Local processing and encrypted payload claimed; robustness is mode-dependent |
| [Send](https://send.sgit.ai/secret/share/) | Creates a decorative card with the data, no carrier photograph needed; text alternative | Free, no account/access key, per [current instructions](https://send.sgit.ai/secret/share/index.md) | 240 UTF-8 bytes for secret; page has 1/7/30-day choices | Optional passphrase (on by default); separate delivery guidance. [Use case](https://send.sgit.ai/use-cases/send-a-password/) warns that expiry is a help, not a guarantee |

Notes: Deepix returned HTTP 503 for direct public HTML retrieval; its row uses the indexed official page. Pricing beyond the visible entry state is unknown unless clearly stated. QR is not inherently confidential. The Send help page reports its own image-size checks, not guaranteed compatibility with every chat service. Phasm's public [description of robustness](https://phasm.app/blog/steganography-explained) likewise sets limits. No claim here that one cryptographic implementation is stronger than another.

## The design in five seconds

See [screen evidence](screens.md), with dated live desktop and partial static desktop/phone observations. Quotations below are short fragments from public tool pages or their indexed text.

| Service | First words / primary action | Design lesson |
|---|---|---|
| Deepix | “Hide Your Message” / “Encode” | Familiar before/after split; direct view unavailable |
| Secvant | “Hide a secret inside a PNG image” / cover image | Numbered progression explains the prerequisite |
| ImgImage | “Steganography” / “Choose image” | A single drop area establishes the input |
| ManyTools | “Steganography (encode text into image)” / message field | Utility language explains what is encoded but exposes multiple input choices |
| PELock | “Steganography Online Codec” / “Encode” | Shows both encoding and decoding; technical framing comes before action |
| QRCode Monkey | QR content choice / create QR code | Immediate visual customisation teaches what the output is |
| Phasm | “Hidden in plain sight” / “Try the tool” | Lead with the purpose; explain delivery-dependent modes before generating |
| Send | “Your secret” / “Make the picture” | Text first, generated carrier second; passphrase enabled by default |

## Three differences

- Others can make an existing photo look unchanged, and several support files as well as text. Phasm explicitly addresses photo recompression. QR tools offer familiar scanners and strong design controls.
- Send needs no carrier file; the recognisable card and the recipient's next action are part of the design. It also has a distinct guided second step for the words. These are user-experience differences, not proof of superior protection.
- Within the inspected first screens, no other service combined an existing-text-to-generated-art card with recipient instructions, default passphrase and a separate handover step. That is a bounded observation, not an exclusivity claim.

## Five changes to try

1. **Name the job.** Test “Send an encrypted secret as a picture” and “No account. No photo needed.” on the title/description of the password use case. Retain the explicit distinction when passphrase is off. Measure against the five query intents after indexing, not guessed SEO performance.
2. **Show the output before explanation.** Use the existing card illustration beside the first box on desktop, below the action on a phone. A fictional sample must be labelled and must not contain data or a scannable code. Follow the compact layout decision in [#387](https://github.com/SovereignWebsite/Issues__Send/issues/387).
3. **Make the handover unmistakable.** Immediately before saving/copying the real picture, show which separate step comes next if the passphrase is on; if off, say that any holder can read it. Test with the receiving journey under [#211](https://github.com/SovereignWebsite/Issues__Send/issues/211). No extra mandatory screen.
4. **Explain compatibility before the visitor sends.** Beside Save, a short line: “Send the full picture. If your chat changes it, send it as a file.” Link to tested compatibility, not a promise about all chat apps. Offer the existing text alternative when a picture cannot travel.
5. **Offer guidance for the QR visitor.** A short comparison on [the QR guide](https://send.sgit.ai/learn/qr-codes/): a text QR is a readable form of text; a Send card with a passphrase protects the secret. Do not imply that scanning the printed code alone opens the card.

These are proposals for review, not new features. Existing #386 governs wording and #387 governs layout. The comparison is about public first impressions and documented entry flows; nobody was recruited. No paid account, uploads, live tool API calls, vault operation or secret transfer. Images are private review quotations; only source text and original programmatic design material are committed.
