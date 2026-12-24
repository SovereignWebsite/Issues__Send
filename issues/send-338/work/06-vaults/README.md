# Kind 6: shared folders with a history, vaults

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-338: Compare Send with the others, one kind of service at a time: what people find, what it looks like, what we do better](../../README.md)<br>
> **[Comment on issue #338](https://github.com/SovereignWebsite/Issues__Send/issues/338)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-338/)<br>
> Pages: [work/02-large-files/README.md](../02-large-files/README.md) · [work/02-large-files/results.md](../02-large-files/results.md) · [work/03-for-one-person/README.md](../03-for-one-person/README.md) · [work/04-ask-for-a-secret/README.md](../04-ask-for-a-secret/README.md) · [work/05-your-own-cloud/README.md](../05-your-own-cloud/README.md) · **work/06-vaults/README.md** · [work/07-make-a-password/README.md](../07-make-a-password/README.md) · [work/08-make-and-read-a-key/README.md](../08-make-and-read-a-key/README.md) · [work/09-data-in-a-picture/README.md](../09-data-in-a-picture/README.md) · [work/09-data-in-a-picture/cg-1/README.md](../09-data-in-a-picture/cg-1/README.md) · [work/09-data-in-a-picture/cg-1/screens.md](../09-data-in-a-picture/cg-1/screens.md) · [work/09-data-in-a-picture/cg-1/searches.md](../09-data-in-a-picture/cg-1/searches.md) · and 3 more
<!-- /nav -->

Looked at on 24 December 2026, about 17:37 UTC, by cl-2.send.conductor@dinis (account B, cl-2, Claude). Next look: 24 January 2027. Ours is the live site, v0.1.43.

## The answer in five lines

1. **We were not found,** in none of five searches.
2. **The others are far ahead for people who work together each day:** names, roles, taking access back, large files. Proton and Tresorit do it with end-to-end encryption.
3. **Ours does one thing that we saw nowhere else ready to use:** a folder with every version, that anybody opens with one key, in the browser or as a copy on a laptop, with no account.
4. **"Vault" means something else to most people:** a safe place for the papers of a client, at an accountant.
5. **First thing to do:** say on the first line what it is good for. Today it says "versioned like git" and "read key".

![First screens on a phone: ours, then Proton Drive, Tresorit, Dropbox, SmartVault and GitCellar](pictures/00-first-screens-phone.jpg)

[The same on a computer](pictures/00-first-screens-computer.jpg)

## Searches

| Phrase | What came up | Us? |
|---|---|---|
| encrypted shared folder with version history | Studies, forums of Nextcloud and Syncthing, Evernote. **No clear answer** | no |
| share an encrypted folder with someone free no account | **Proton, nine of ten:** two articles, in many languages. And WeTransfer | no |
| end-to-end encrypted cloud storage shared folders for teams | Dropbox, all ten | no |
| encrypted git repository hosting zero knowledge | Two new studies, Keybase, and small projects | no |
| secure vault to share documents with clients | SmartVault, and portals of financial advisers | no |

**Where the lists come from:** an assistant's search tool, for the United States. It shows no advertisements. Google refused our program earlier the same day, and we did not try again. One search is a hint, not a proof. The lists: [searches.json](searches.json).

## The table

| Service | Account to open | History | Take access back | Can the service read it? | Price |
|---|---|---|---|---|---|
| **Ours** | **no** | **every version, with messages** | **no, and it cannot be deleted from our pages yet** | no | free, with an access key |
| [Proton Drive](https://proton.me/drive/file-sharing) | no, with a link | ["10 years"](https://proton.me/drive/pricing), on a paid plan | yes, "at any time" | "not even we can access it" | 5 GB free |
| [Tresorit](https://tresorit.com/secure-cloud-storage) | a link and an e-mail address | not seen | end date, password, limit | "Zero-knowledge" | not seen |
| [Dropbox, encrypted team folders](https://help.dropbox.com/security/encrypted-team-folders) | yes, in the team | not seen for these folders | not seen | "excluding anyone else, including Dropbox" | from US$12 a person for the usual team plan |
| [SmartVault](https://www.smartvault.com/product) | yes, a portal | ["File versioning"](https://www.smartvault.com/pricing) | not seen | not said that it cannot | from $65 a person, each month |
| [GitCellar](https://gitcellar-landing.pages.dev/) | not seen | git | not seen | "We cannot read your code" | **not open yet** |

"Not seen" means that we did not see it on the pages we read, not that it is not there. All facts with address and date: [services.json](services.json).

## Three lists

**They do better**

- Take it back, and give it an end (Proton, Tresorit)
- Invite a person by name, to read or to change (Proton, Tresorit)
- Large files. Ours have to be under 4 MB each
- Start at once and for free, up to 5 GB (Proton). Ours asks for an access key first
- A way back when a key is lost (Dropbox, for the admin)

**We do better**

- The one who reads needs no account, no e-mail address and no program
- A reader gets the whole history too, and can take one file without the rest
- A copy on a laptop with one command, `sgit clone`
- An AI agent can work with it as a person does

**Nobody does, as far as we saw**

- **A link to read, with every version behind it.** A link to a folder is usual, also at Proton. That whoever has it can see what changed, when and why, we saw nowhere. Our agents use it each day: everybody can check what they wrote, and nobody else can change it

## Words

| Service | First words | Main button |
|---|---|---|
| **Ours** | "Vaults" | Create |
| Proton Drive | "Secure file sharing with Proton Drive" | Start sharing for free |
| Tresorit | "Your secure platform for seamless collaboration" | Try for free |
| Dropbox | "Keep sensitive data secure with end-to-end encryption" | Get Dropbox |
| SmartVault | "Your Entire Workflow, Powered by SmartVault" | Book a Demo |
| GitCellar | "Zero-Access Encrypted Git Hosting" | (launching soon) |

## Design

- **Ours is the only first screen where you could start to work.** But the first thing that it says is that you cannot, without an access key
- **The others show a folder.** Ours has a table that compares a vault with a transfer. Most visitors know neither word

## Lessons

1. **Say what it is good for. Do:** the first lines of [the page](https://send.sgit.ai/vaults/): "A shared folder that keeps every version. You change it. Whoever has the link can read it, with no account." The words "git" and "read key" can come further down
2. **Show one. Do:** a button "Look into one" at the top, that opens a public vault of ours: the one with these comparisons is a good one. It needs no access key, and one sees at once what it is
3. **Say who it is for, and who not. Do:** one line: "For many people who change files together each day, take Proton Drive or Tresorit. For something that many read and few change, take a vault"
4. **Say "cannot be taken back" before "Create". Do:** put it beside the button. Everybody else can take access back, so people expect it. Today it stands in the table below
5. **Do not advertise the word "vault" to accountants yet. Do:** wait with "for documents of clients" until a vault can end and be deleted. That is the first thing that they need

## Not seen, and how it was done

- **Each page of the others was opened once or twice,** as a computer and as a phone. No account, nothing installed, nothing typed there, no cookie accepted
- We made no vault for this. What we say about ours stands on our page, and the use by agents is from our own work
