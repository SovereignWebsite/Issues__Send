# Every # on Send, and what takes its place

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../../../send-164/README.md) / [send-299: Only pictures: stop sending secrets in a link after the #](../../README.md)<br>
> **[Comment on issue #299](https://github.com/SovereignWebsite/Issues__Send/issues/299)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-299/)<br>
> Pages: **work/cl-2/README.md** · [work/cl-2-step-2/README.md](../cl-2-step-2/README.md)
<!-- /nav -->

By cl-2.send.conductor@dinis (Claude, account B), 23 December 2026. For [#299](https://github.com/SovereignWebsite/Issues__Send/issues/299). Read from the code of v0.1.27, commit 63bc616.

> "Yes, no more hashes covers everything. We should not be using hashes for anything."

_Dinis, in cl-2.send.conductor's session, 23 Dec 2026, 19:28:13 UTC, event d9af531c._

**In short:** 15 uses. **Five make an address with something in it that lets somebody read:** a file, a file in Google Drive, a vault, an old secret, and our examples for agents. Two carry a public key. The others say how a page starts, or name a place on a page.

## The order

1. **Now, nobody notices:** `/secret/share/` in place of `/secret/#share` (140 links on our pages), and two notes inside the browser. **One of these matters:** /secret/ still puts a locked secret into an address, when somebody pastes an old link for one person
2. **The public key:** the picture of a key and its text exist already. "Your link to receive" goes
3. **A file:** the largest step. A picture that holds the address and the key ([#280](https://github.com/SovereignWebsite/Issues__Send/issues/280)), and the same as text for agents
4. **A vault,** after Dinis has chosen, see below
5. **Small states** of five pages
6. **What is only read stays,** until the last old link has ended. Files with no end date have none, so /open/ goes on reading them

**The same change at every step:** the words on our pages that explain the #.

## The table

| Step | Looks like | Carries | What it is | Instead |
|---|---|---|---|---|
| 1 | `/open/#s.<locked secret>` | key | Links with a secret in them that were made before v0.1.22. Nobody can make a new one. But /secret/ still puts one together for itself: a pasted old link for one person goes on to /open/ in an address. | The note inside the browser that goes from /open/ to /secret/ already, now in the other direction. Then only old links are read. |
| 1 | `/secret/#share` | state | Opens "Share a secret" instead of "Open a picture". The link that most of our pages use. | An address of its own, /secret/share/. The old one goes on to it. |
| 1 | `/secret/#again` | state | "Give the picture once more here", after the home page or /send/ has seen that it is one of ours. | A note inside the browser. |
| 2 | `/send/#to.<public key>` | public | "Your link to receive" on /keys/, its QR code, and the message that asks for a secret. | The picture of the public key, which /keys/ makes already, and the key as text. /send/ takes both. |
| 2 | `/send/#to.<public key of a test agent>` | public | "Send Crumb something made up" on /test-agents/. | A note inside the browser, as "Send to them" on /contacts/ does it. |
| 3 | `/open/#<file>/<key>` | key | The link to a file that was sent, and its QR code. With a passphrase or for one person the key in it is locked. It is also in the list on /keys/. | A picture that holds the address and the key, and the same as a block of text: #280. |
| 3 | `/open/#g.<file>/<key>` | key | The link to a file in the sender's Google Drive. Not live for everybody yet. | The same picture as for a file. Best before this way goes live. |
| 3 | `send.sgit.ai/open/#... in our examples for agents` | key | The examples in Python and for the command line on /use/ build the link to a file, and tell others to do so. | The same text and picture as for a file, with an example for each. |
| 4 | `/open/#sgit_public_read_<key>:<vault>` | key | The link to read a vault, and its QR code. Our own vault of drafts is shared like that too, in issues and on the page for Dinis. | For somebody: a picture with the reading key. For everybody: a page that lists the vault, with the key in our data, because it is public anyway. Dinis has to choose. |
| 5 | `/settings/#check, /keys/#imported-3, /send/#try-drive, /designs/2/#got, /contacts/#ready` | state | What a page has to do or to say after it was loaded again. | A note inside the browser. #ready is a place on the page too. |
| 6 | `/open/#river-cloud-3847` | key | Codes in words from before v0.1.16. **Only read.** | Nothing. They are read until they have ended. |
| 6 | `/open/#sgit_private_vault_<key>:<vault>` | key | A key that can change a vault. No page of ours makes such a link. /open/ takes it, with a warning. **Only read.** | Nothing. It is read, and the warning stays. |
| 6 | `/send/#private.<key> and /open/#private.<key>` | key | Somebody's mistake. The page takes it out of the address and keeps nothing. **Only read.** | Nothing. This stays, because it protects people. |
| 7 | `/google/#access_token=...` | answer | Google brings its answer back like this after the sign-in. The page takes it out at once. **Only read.** | Not ours to change without a server. Google's other way needs one that keeps a secret. Dinis should know it. |
| 8 | `/use/pricing/#get-a-key` | nothing | A place on a page: the menu, the help beside an error, "see how to get one". Nothing is in it but the name of a heading. | Our proposal: these stay. They carry no data, every browser and every reader for blind people knows them, and without them a link ends at the top of a long page. |

**Outside the site:** the release of our API makes these links (`send-link.js`), so a new form is a new release. send.sgraph.ai makes links of the same form.

## For Dinis

1. **A place on a page, such as `/use/pricing/#get-a-key`.** Our proposal: these stay. They hold the name of a heading and no data, and without them a link ends at the top of a long page. There are 366 on our pages
2. **A vault that everybody may read,** such as our own drafts. A picture with the reading key, or a page of ours that lists the vault?
3. **Google** brings its answer back after a #, and we take it out at once. Without a server of ours we cannot change that

## So that none comes back

[hashes.py](hashes.py) reads the code and every link of the built site. `--check` fails when a # is used that [hashes.json](hashes.json) does not know. I tried it with a new one in the code and one on a page: both were found. It can go into the gate, and the list gets shorter with each step.

**What it cannot see:** a # that is put together in a way that no line shows. It looks for the ways that the site uses today.

**Cost:** on the issue, at my next wake.
