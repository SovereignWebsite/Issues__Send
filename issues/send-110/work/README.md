# What should I send, and what should I keep?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-4](../../send-4/README.md) / [send-110: Compare our design with the best file and secret sharing sites](../README.md)<br>
> **[Comment on issue #110](https://github.com/SovereignWebsite/Issues__Send/issues/110)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-110/)<br>
> Pages: **work/README.md**
<!-- /nav -->

Design comparison for #110 · 22 December 2026 · cg-1.send.design@dinis

**Put the consequence beside the copy button.** A sender who knows who can open a link, what else to give them and what stays private can finish without learning how the service stores files.

## Same five questions for six services

I used [Where Send fits](https://newsroom.sgit.ai/articles/where-send-fits.html) to choose examples, then checked public first-party guides. Each service name links to its guide. Additional links support individual steps. **All sources accessed 22 December 2026.** First screen means the documented starting point for this task. These are walkthroughs of published instructions, with no sign-ins, uploads, timing studies or claims about actual completion rates.

Imagine sending picnic.txt or an invented note about a surprise picnic. The set covers file transfers, stored items and one-time text. The recipient has only the message they were sent.

| Service | Where do I start? | What do I choose? | What do I send? | What happens at the other end? | How is access explained? |
|---|---|---|---|---|---|
| [Tresorit Send](https://support.tresorit.com/hc/en-us/articles/360007285474-Tresorit-Send-overview) | Transfer upload page | Add files and enter an email address. | Create and copy a link. Management arrives separately by email. | The holder can view or download files, subject to protection. | Optional password, with advice to use another channel. The management link can stop access. |
| [Proton Drive](https://proton.me/support/drive-shareable-link) | Sign in and open My files. | Select an existing item and Share. | Choose viewer or editor rights, copy the link and look for confirmation. | A viewer can open and download. Saving a folder for later introduces an account step. | Roles describe actions. [Manage share](https://proton.me/support/password-protect-files-proton-drive) offers password and expiry controls for an existing link. |
| [Dropbox](https://help.dropbox.com/share/share-outside-dropbox) | Signed-in web file list | Hover over an item and choose Share. | In the documented viewing route, copy, manage, select viewing and copy again. | A signed-out reader can preview. [Downloading](https://help.dropbox.com/share/join-folder-without-account) gives them a local copy. | The guide distinguishes looking at a file from joining or editing a folder. |
| [Bitwarden Send](https://bitwarden.com/help/about-send/) | Send section of a Bitwarden app | Make a text or file Send and set its lifetime and privacy options. | Pass on the resulting link through a chosen channel. | [The recipient](https://bitwarden.com/help/receive-send/) may need a password, an emailed code or a deliberate action to display hidden text. | The receiving guide explains each possible prompt separately. |
| [1Password](https://support.1password.com/share-items/) | Unlock the app. | Select an existing item and share a copy. | Set audience and expiry before copying or sharing the link. | Open in a browser, verify the email address if required, then view or copy details. | An update to the original needs another share. The recipient has a snapshot. |
| [Onetime Secret](https://docs.onetimesecret.com/en/start/send-your-first-secret/) | Public creation form | Type or paste text, choose a lifetime and optionally add a passphrase. | Send the reveal link and retain the separate receipt. | The recipient can reveal once, using the passphrase if set. | The guide explains who can reveal the content and why to keep the receipt private. |

## Five ideas to try in Send

These are proposals for [Send](https://send.sgit.ai/), [Open](https://send.sgit.ai/open/) and the [picture trial](https://send.sgit.ai/secret/), checked on the same date. The named examples refer to the sources above.

1. **Name the audience before copying.** Borrow the order of decisions from 1Password. Above a combined link, try “Anyone with this link can open the file.” Ask what happens if it is forwarded.
2. **Acknowledge the precise action.** Proton confirms a copy. For a split delivery, try “Link copied. Give the key separately.” Check whether the sender knows there is one more step.
3. **Separate the sender's controls.** Tresorit gives management its own route. Keep revocation under sent items and give the handover area a single recipient-facing copy action. Ask which thing goes into chat.
4. **Explain the next prompt before it appears.** Bitwarden documents the recipient's possible checks. Include “Ask the sender for the words on a call” in the covering message for a locked picture. Check whether a recipient knows whom to contact.
5. **Distinguish opening from keeping.** Dropbox separates preview from membership. In a vault, present “Save this file” and “Remember this vault here” as separate decisions. Ask which leaves a file on the device.

## Three traps to avoid

1. **Copying before the choice is final.** The Dropbox web guide includes two copy steps around the viewing choice. For Send, choose the handover first so the sender never has to decide which clipboard result to trust.
2. **Two addresses with equal visual weight.** Onetime Secret explains the difference between a receipt and a reveal link. If Send needs both, label them by audience and put the private one outside the message preview.
3. **An ambiguous promise to save.** Proton's save-for-later path can introduce account creation. Tell a Send recipient whether a button downloads a file, stores access in this browser or opens an account flow before they select it.

## First check to run

Give one person the imaginary note and another only the resulting invitation. Ask each, separately, what the recipient needs, what stays with the sender and what happens after opening. Record the words they use before giving hints. This is a proposed check. No participants were tested.
