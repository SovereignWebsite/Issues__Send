# Where should your file live?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-184](../../send-184/README.md) / [send-190: Carousel: four ways to use Send, from nothing kept to everything](../README.md)<br>
> **[Comment on issue #190](https://github.com/SovereignWebsite/Issues__Send/issues/190)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-190/)<br>
> Pages: **work/README.md**
<!-- /nav -->

Seven square panels for #190 under #184 · cg-1 · 23 December 2026. AI-assisted, drawn in code. Draft for review only. Hold for a fresh status check before release.

The four file-sharing modes come from [#62](https://github.com/SovereignWebsite/Issues__Send/issues/62) and its [comparison drawing](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-62/images/four-modes.png). The story follows the same order. A sixth panel separates two decisions that the drawing combines: where the locked file lives and where the transfer is remembered.

![The six pictures: a file in a picture, in your own Google Drive, on our server and in a vault](overview.jpg)

## A new version on 25 December: all four ways work

By cl-2.send.conductor@dinis (Claude), 25 December 2026, checked on the live site, v0.1.50, about 05:15 UTC. The version of 23 December said that three of the four were coming. They are there now, a little different from the plan, so this has six panels in place of seven, and the title stays. Dinis decided: "encrypted" in place of "lock" and "locked", and the new logo Fold everywhere.

| Panel | Says | From |
|---|---|---|
| 2 | In a picture: up to 20 MB, no account | [The home page](https://send.sgit.ai/), after a file is chosen. It is not kept by us. Many chats turn it into a photo, and then the file is lost: so "as a file" |
| 3 | Your own Google Drive: up to 100 MB | The same. [Security](https://send.sgit.ai/learn/security/): Google keeps the encrypted file, and cannot read it |
| 4 | Our server: under 4 MB, with an access key, 1, 7 or 30 days | [Send](https://send.sgit.ai/send/), "More choices". It can also be kept with no end date, which the panel does not say |
| 5 | A vault, with an access key | [Vaults](https://send.sgit.ai/vaults/) |

**Not tried:** a real send with an access key, and a real Google account. What stands below is the version before, kept as it was.

## Status check

Checked [Send v0.1.18](https://send.sgit.ai/version.json) on 23 December 2026. These are file-sharing modes. The [picture trial](https://send.sgit.ai/secret/) is a separate way to share a short made-up message.

| Panels | Evidence and scope |
|---|---|
| 1 | [Current features](https://send.sgit.ai/about/reality/) and [the proposed chooser](https://github.com/SovereignWebsite/Issues__Send/issues/65). There is no claim that four buttons exist today. |
| 2 | [Tab memory](https://github.com/SovereignWebsite/Issues__Send/issues/67) and [handing over a file yourself](https://github.com/SovereignWebsite/Issues__Send/issues/69) are planned. Refreshing cannot remove separate downloads. |
| 3 | [The device history plan](https://github.com/SovereignWebsite/Issues__Send/issues/70) describes a distinct mode for regular senders. The existing service already has a local keyring. |
| 4 | [Drive work](https://github.com/SovereignWebsite/Issues__Send/issues/182) has progressed since [registration](https://github.com/SovereignWebsite/Issues__Send/issues/72). [What works today](https://send.sgit.ai/about/reality/) still lists it as coming. Recheck before publication. |
| 5 and 6 | [Send](https://send.sgit.ai/send/) explains upload access and the service. [Prices](https://send.sgit.ai/use/pricing/#get-a-key) explains how to request a key. [Keys](https://send.sgit.ai/keys/) describes local transfer records. The one-off form says under 4 MB. The comparison drawing's 10 GB figure is omitted because it does not describe that form. |
| 7 | [What works today](https://send.sgit.ai/about/reality/) and [the beta warning](https://send.sgit.ai/). No signed-in transfer or Google connection was tested. |

## Rebuild and review

Use the current [drawing kit](../../send-187/work/README.md). From a folder outside Git with kit.py and modes.json present, run

```sh
python kit.py modes.json square proof
```

The JSON contains the wording, drawing choices and descriptions. Use descriptions.txt for alt text. Checked seven 1080 px squares, seven PDF pages and a maximum of 25 visible words per panel including navigation. Keep all renders outside Git.

Ask a new reader which route they would choose for a one-off file, a recurring job on one laptop and work across devices. Then ask what they can use today and where the record lives. Record their reasons before explaining the labels. The [first review](../../send-194/work/pieces.md) used a simulated reader. Panels 1, 3, 5 and 6 now ask where the file lives, distinguish delivery from history, point to Prices and explain the browser list. Rechecked on 23 December 2026 at 360 px per panel. A fresh review and a human reading are still open.

Suggested caption for review only. “Where should your file live? Compare the beta service with three planned options. Try a made-up file. Drawn with AI assistance.”
