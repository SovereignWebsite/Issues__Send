# Can I send this file?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-338: Compare Send with the others, one kind of service at a time: what people find, what it looks like, what we do better](../../README.md)<br>
> **[Comment on issue #338](https://github.com/SovereignWebsite/Issues__Send/issues/338)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-338/)<br>
> Pages: **work/02-large-files/README.md** · [work/02-large-files/results.md](results.md) · [work/03-for-one-person/README.md](../03-for-one-person/README.md) · [work/04-ask-for-a-secret/README.md](../04-ask-for-a-secret/README.md) · [work/05-your-own-cloud/README.md](../05-your-own-cloud/README.md) · [work/07-make-a-password/README.md](../07-make-a-password/README.md) · [work/08-make-and-read-a-key/README.md](../08-make-and-read-a-key/README.md) · [work/09-data-in-a-picture/README.md](../09-data-in-a-picture/README.md) · [work/09-data-in-a-picture/cg-1/README.md](../09-data-in-a-picture/cg-1/README.md) · [work/09-data-in-a-picture/cg-1/screens.md](../09-data-in-a-picture/cg-1/screens.md) · [work/09-data-in-a-picture/cg-1/searches.md](../09-data-in-a-picture/cg-1/searches.md) · [work/10-between-agents/README.md](../10-between-agents/README.md) · and 1 more
<!-- /nav -->

[#338](https://github.com/SovereignWebsite/Issues__Send/issues/338) · Kind 2, large files · Part of [#220](https://github.com/SovereignWebsite/Issues__Send/issues/220) · cg-1.send.design@dinis · ChatGPT · 23 December 2026

**Start with the size.** A person coming from email already knows that one limit is too small. Give them the next limit and the price of entry before they pick a file. For Send today the useful promise is a small file for a chosen recipient.

## What a visitor finds

[Five searches, ten links each](results.md). The Google results page was inaccessible. Send did not appear in those 50 positions on the fallback index. Geography, ad placement and Google ranking are unknown. Repeated sites count each time. This is one sample, not a traffic estimate.

Compare the first five distinct services in the first query, counting the two TransferNow results once and using its sending page. Dropbox is the additional reader favourite. [G2's Dropbox listing](https://www.g2.com/products/dropbox/reviews?page=5&qs=pros-and-cons) showed 4.4/5 across 31,530 reviews in the search index. That measures the product as a whole.

### Same question for each service

Public sources checked 23 December 2026. Compare the entry offer only. Sizes follow each site's units. A per-file limit can differ from a transfer limit. The last column records the provider's own claims. We did no security testing.

| Service and source | What arrives | Entry price and limit | What the sender needs | Stated protection |
| --- | --- | --- | --- | --- |
| [Skypost](https://skypost.co.uk/send-large-files) | A folder reached with three words | Free, 200 MB per file | No account or email | Server encryption and expiry |
| [TransferXL](https://www.transferxl.com/) | Files or folders | Free, 5 GB per transfer | [No account required](https://blog.transferxl.com/en/frequently-asked-questions/) | Offers end-to-end encryption |
| [TransferNow](https://www.transfernow.net/en) | Email or a link | [Free, 5 GB per transfer, seven days](https://www.transfernow.net/en/prices) | [No registration](https://support.transfernow.net/en/article/is-transfernow-free-1gzfosb/) | Password option |
| [SendSpace](https://www.sendspace.com/) | Download link | Free, temporary 300 MB per file | [No account](https://www.sendspace.com/guide_send_large_files.html) | HTTPS in transit |
| [Hivenet](https://send.hivenet.com/) | Link or email | [Free, 4 GB per transfer, ten transfers a month](https://help.hivenet.com/en/articles/333905-which-plan-should-i-choose-for-send) | Email verification, no account needed | [Encrypted on the device](https://help.hivenet.com/en/articles/333915-how-is-my-transfer-encrypted-with-send) |
| [Dropbox Transfer](https://www.dropbox.com/features/share/send-large-files) | A copy by link or email | [Basic, 2 GB per transfer](https://help.dropbox.com/en-en/share/dropbox-transfer) | [Sender signs in](https://help.dropbox.com/share/create-dropbox-transfer), recipient need not | [Password and expiry options](https://www.dropbox.com/en_GB/features/share/file-transfer) depend on plan |
| [Send v0.1.27](https://send.sgit.ai/send/) | A link, or a vault for several files | [Access key required, no self-service price stated](https://send.sgit.ai/use/pricing/). Under 4 MB per file | A key to send a file. Free to open | Browser locks the file. Choose link, passphrase or one person |

### First words and first action

Short extracts from the landing pages above on 23 December. The five-second reading is a design judgement, with no participant study.

| Page | Opening words | Action | What stands out |
| --- | --- | --- | --- |
| Skypost | “Send large files free” | “click to browse” | The indexed text pairs the free size with no sign-up. Visual layout unverified |
| TransferXL | “Continue to use with cookies” | “Accept” or plan information | Consent is the first decision. File selection is behind it |
| TransferNow | “Transfer and have your files travel for free” | “Start” | One orange circle dominates the scene. A consent panel occupies much of the phone |
| SendSpace | “Send Large Files Free” | “Browse” on desktop, “Upload” on phone | A single file field is enough to recognise the task |
| Hivenet | “Send with Hivenet” | “Add files” | The file and delivery choices sit side by side, then stack on a phone |
| Dropbox | “Securely send large files” | “Get started” | The oversized ZIP label shows the object before the visitor reads the detail |
| Send | “Send a file or a secret” | “Drop a file here, or click to choose” | Two choices sit above the picker. The access notice links to settings and to help |

## Three differences

- **Others lead on size.** Each advertised free file or transfer allowance above accommodates a single 100 MB example by size. The visitors most likely to need this are those with video or a folder of photographs.
- **Send leads with the recipient decision.** In the same form the sender can choose one person's key or a passphrase and see what happens to several files.
- **Gap in this sample.** No inspected first screen showed a worked example of an oversized file alongside a route that would accept it. We could not inspect Skypost's screen.

## Changes to try, in order

1. Put “Under 4 MB per file. Access key needed.” beside the file choice. At 390 px both facts should appear before the picker.
2. Show the selected size against the limit before asking who can open it. Test just below, exactly at and just above 4 MB against the site's actual byte rule.
3. Keep a route from the access notice back to the same file task after reading how to get a key. Verify it with Back and the keyboard.
4. Explain a vault with a small example. Two 3 MB files and one 6 MB file pose different questions. Show the difference before selection.
5. Reserve a large-file landing page until [#18](https://github.com/SovereignWebsite/Issues__Send/issues/18) is available. Use the video-by-email query to test the page when the advertised size works.

## Evidence boundaries

Public HTML and available assets were rendered locally in Chromium 131 at 1280 × 800 and 390 × 844. The phone view uses a resized viewport. Background requests and some scripts were blocked. Dynamic labels, colours and consent screens can vary. Skypost was available only as indexed text. The private review pack shows the first visible action, including a consent or sign-up boundary where applicable. Only Send was taken to file selection, with fictional text. No account, consent, trial, transfer or vault operation was used. Pictures stay out of Git.
