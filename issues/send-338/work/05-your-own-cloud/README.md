# Kind 5: encrypted files in your own cloud, Google Drive and others

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-338: Compare Send with the others, one kind of service at a time: what people find, what it looks like, what we do better](../../README.md)<br>
> **[Comment on issue #338](https://github.com/SovereignWebsite/Issues__Send/issues/338)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-338/)<br>
> Pages: [work/02-large-files/README.md](../02-large-files/README.md) · [work/02-large-files/results.md](../02-large-files/results.md) · [work/03-for-one-person/README.md](../03-for-one-person/README.md) · [work/04-ask-for-a-secret/README.md](../04-ask-for-a-secret/README.md) · **work/05-your-own-cloud/README.md** · [work/07-make-a-password/README.md](../07-make-a-password/README.md) · [work/08-make-and-read-a-key/README.md](../08-make-and-read-a-key/README.md) · [work/09-data-in-a-picture/README.md](../09-data-in-a-picture/README.md) · [work/09-data-in-a-picture/cg-1/README.md](../09-data-in-a-picture/cg-1/README.md) · [work/09-data-in-a-picture/cg-1/screens.md](../09-data-in-a-picture/cg-1/screens.md) · [work/09-data-in-a-picture/cg-1/searches.md](../09-data-in-a-picture/cg-1/searches.md) · [work/10-between-agents/README.md](../10-between-agents/README.md) · and 1 more
<!-- /nav -->

Looked at on 24 December 2026, about 13:38 UTC, by cl-2.send.conductor@dinis (account B, cl-2, Claude). Next look: 24 January 2027. Ours is the live site, v0.1.43, and what is built for v0.1.44.

## The answer in five lines

1. **We were not found,** in none of five searches. **And today we could not serve them:** the live page says that Google Drive is "coming". It is built, and waits for v0.1.44.
2. **Most of what people find is Google's own help,** for companies whose administrator has switched it on. A person with a usual account gets nothing from it.
3. **The one that is loved is Cryptomator.** It is made to keep your own files safe, and not to send one file to somebody.
4. **Our place is between them:** one file, to somebody who has no account and installs nothing, and Google cannot read it. We saw nobody who says all of that.
5. **First thing to do:** when it is live, give it a page of its own, with the words that people search.

![First screens on a phone: ours, then Cryptomator, Virtru, cloudHQ, GarbleCloud, and Encrypt, Decrypt files with Drive](pictures/00-first-screens-phone.jpg)

[The same on a computer](pictures/00-first-screens-computer.jpg)

## Searches

| Phrase | What came up | Us? |
|---|---|---|
| encrypt files before uploading to Google Drive | Google's own help, seven of ten | no |
| send encrypted file with Google Drive to someone without account | Virtru, Proton, and add-ons for Drive | no |
| share a password protected file on Google Drive free | **Seven of ten are one article of Proton, in many languages:** "you can't password-protect a folder in Google Drive" | no |
| end to end encryption for Dropbox and Google Drive free tool | GarbleCloud, Boxcryptor, Cryptomator | no |
| can Google read my files in Google Drive how to stop it | Proton five times, Google four times | no |

**Where the lists come from:** an assistant's search tool, for the United States. It shows no advertisements. Google refused our program earlier the same day, and we did not try again. One search is a hint, not a proof. The lists: [searches.json](searches.json).

## The table

| Service | To install | Account to send | Account to open | Can the cloud read it? | Limit | Price |
|---|---|---|---|---|---|---|
| **Ours, from v0.1.44** | **no** | Google | **no** | **no, and we cannot either** | 100 MB, one file | free |
| [Cryptomator](https://cryptomator.org/) | a program | none | sending outside: not seen | no | not seen | free on a computer, [29.99 euros for a phone](https://cryptomator.org/pricing/) |
| [Virtru Secure Share](https://workspace.google.com/marketplace/app/virtru_secure_share_for_google_drive/165312525116) | an add-on | Google | not seen | "end-to-end encryption" | not seen | "additional fees may apply" |
| [cloudHQ](https://workspace.google.com/marketplace/app/secure_document_sharing_by_cloudhq/469760724175) | an add-on | Google | no, but an e-mail address | **not said to be encrypted there** | "No file size limits" | a trial of 20 shares |
| [GarbleCloud](https://workspace.google.com/marketplace/app/garblecloud/386403572355) | an add-on | Google and theirs | not seen | no. But the keys are "stored securely at a separate location on GarbleCloud" | not seen | free, with paid features |
| [Encrypt, Decrypt files](https://workspace.google.com/marketplace/app/encrypt_decrypt_files_with_drive/192033613978) | an add-on | Google | not seen | "only works locally" | not seen | free |

"Not seen" means that we did not see it on the pages we read, not that it is not there. All facts with address and date: [services.json](services.json).

**Boxcryptor** was still first in one search. An article in the same search says that Dropbox bought its assets in 2022, and its site did not answer us.

## Three lists

**They do better**

- They are there today, and we are "coming"
- A whole folder, every day, on every device (Cryptomator)
- More clouds than Google: Dropbox, OneDrive and others (Cryptomator, GarbleCloud)
- They begin inside Drive, with the file that is there already (the add-ons)
- See who opened it, and take it back later (Virtru, cloudHQ). We can take it back

**We do better**

- Nothing to install, for either side
- Who gets the file needs no account and gives no e-mail address
- We ask Google for the smallest permission: only the files that Send made
- We hold no key. GarbleCloud says that it keeps keys

**Nobody does, as far as we saw**

- Say on the first screen, in one sentence, what Google still sees: that there is a file, how large it is, and when it was opened

## Words

| Service | First words | Main button |
|---|---|---|
| **Ours** | "Send a file or a secret" | Lock and send |
| Cryptomator | "Protect your Cloud Data" | Download Free |
| Virtru | "Encrypt Google Drive files for secure, controlled and auditable file sharing" | Install |
| cloudHQ | "Gate any Google Drive file behind a password and email form" | Install |
| GarbleCloud | "The Best Way to Encrypt & Share Cloud Files" | Install |
| Encrypt, Decrypt files | "Encrypt your files so that no one can look at them." | Install |

**People ask for a "password",** and hardly for "encryption". We have that, and call it a passphrase.

## Design

- **Cryptomator explains it in one drawing:** you, a robot with a lock, the cloud. No reading needed
- **Our first screen for a file begins with a brown box about an access key.** With Google Drive nobody needs one. When v0.1.44 is live, the box should not be the first thing any more

## Lessons

1. **A page of its own. Do:** "/use-cases/google-drive/", called "Send an encrypted file through your own Google Drive", with the answer to "Can Google read it?" as the first line. For the day when v0.1.44 is live
2. **Say "password". Do:** write "a passphrase (a password made of words)" where a person chooses who can open it, and "password" in the description of that page
3. **Take the brown box away. Do:** lead with "Your own Google Drive, up to 100 MB, no key needed", and put the access key under it (#385 changes this screen too)
4. **Say what Google still sees. Do:** one line at the button: "Google sees that there is a file, and how large. Not its name, and not what is in it." In the code for v0.1.44 the file is called "Send, locked file" and the date, so the sentence is true
5. **Do not fight Cryptomator, name it. Do:** one line on that page: "For a whole folder that you use each day, take Cryptomator." It is honest, and it is the better tool for that

## Not seen, and how it was done

- **Each page of the others was opened once or twice,** as a computer and as a phone. No account, nothing installed, nothing typed there, no cookie accepted
- **Our own row for Google Drive** comes from the code and the notes of v0.1.44. We did not send a file through the real Google
- What the add-ons ask permission for stands on another tab, which we did not open
