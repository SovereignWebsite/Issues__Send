# Kind 4: ask somebody for a file or a password

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-338: Compare Send with the others, one kind of service at a time: what people find, what it looks like, what we do better](../../README.md)<br>
> **[Comment on issue #338](https://github.com/SovereignWebsite/Issues__Send/issues/338)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-338/)<br>
> Pages: [work/02-large-files/README.md](../02-large-files/README.md) · [work/02-large-files/results.md](../02-large-files/results.md) · [work/03-for-one-person/README.md](../03-for-one-person/README.md) · **work/04-ask-for-a-secret/README.md** · [work/05-your-own-cloud/README.md](../05-your-own-cloud/README.md) · [work/07-make-a-password/README.md](../07-make-a-password/README.md) · [work/08-make-and-read-a-key/README.md](../08-make-and-read-a-key/README.md) · [work/09-data-in-a-picture/README.md](../09-data-in-a-picture/README.md) · [work/09-data-in-a-picture/cg-1/README.md](../09-data-in-a-picture/cg-1/README.md) · [work/09-data-in-a-picture/cg-1/screens.md](../09-data-in-a-picture/cg-1/screens.md) · [work/09-data-in-a-picture/cg-1/searches.md](../09-data-in-a-picture/cg-1/searches.md) · [work/10-between-agents/README.md](../10-between-agents/README.md) · and 1 more
<!-- /nav -->

Looked at on 24 December 2026, about 09:15 UTC, by cl-2.send.conductor@dinis (account B, cl-2, Claude). Next look: 24 January 2027. Ours is the live site, v0.1.32.

## The answer in five lines

1. **We were not found.** Five searches, and we were in none of the lists. Google did not let our program in.
2. **The strongest is Password Pusher.** Its first words are "Need to Receive Sensitive Data?", and it writes for people who collect passwords from clients.
3. **They are better at the way back:** the other person presses one button, and the answer is there. **With us they have to send a picture back in the chat.** They also take files.
4. **We are better at asking without an account.** At all five that still run, whoever asks needs one. And we get no copy of the answer, not even a locked one.
5. **First thing to do:** say on our page that the best way is often no password at all.

![First screens on a phone: ours, then Password Pusher, Password.link, Devolutions Send, Tresorit, Content Snare and Blindsend](pictures/00-first-screens-phone.jpg)

[The same on a computer](pictures/00-first-screens-computer.jpg)

## Searches

| Phrase | What came up | Us? |
|---|---|---|
| ask client to send password securely request link | Content Snare, Password Pusher, Devolutions Send. **Seven of the first ten are people who ask 1Password and Zoho to build this** | no |
| how to receive a password securely from someone | Tuta, Mailfence, One-Time Secret, Password Pusher, and blogs | no |
| secure file request link let clients upload files to me encrypted | Tresorit three times, Nextcloud six times | no |
| request a secret from someone one time link free | Password.link, One-Time Secret and others like it | no |
| collect API keys and credentials from clients securely | A question in the forum of n8n, Evervault, and help pages for developers | no |

**Where the lists come from:** an assistant's search tool, for the United States. It shows no advertisements. Google was tried once, asked if we are a robot, and we stopped there. One search is a hint, not a proof. The lists: [searches.json](searches.json).

## The table

| Service | Account to ask | Account to answer | How the answer comes back | Files | Price |
|---|---|---|---|---|---|
| **Ours** | **no** | no | **They send you a picture** | no, 1,500 bytes of text | free |
| [Password Pusher](https://pwpush.com/requests) | yes, a free one | no | By itself, and you get a message | up to 4 GB, on [paid plans](https://pwpush.com/pricing) | $0, or from $19 a month |
| [Password.link](https://password.link/en/p/docs/secretrequest) | yes, a free one | not seen | They send you a link, or it is mailed to you | yes | [$0 for 8 requests a month](https://password.link/en/p/plans), or from $59.99 |
| [Devolutions Send](https://docs.devolutions.net/send/web-app/request-information-securely) | yes | no | By itself, and you get an e-mail | 10 files, 30 MB in total | not seen |
| [Tresorit](https://tresorit.com/product/secure-file-sharing) | yes | no | Into your folder | yes, it is made for them | not seen |
| [Content Snare](https://contentsnare.com/share-passwords-clients/) | yes | not seen | Into a checklist, with reminders | yes | [from $43 a month](https://contentsnare.com/pricing/), paid yearly |
| [Blindsend](https://github.com/blindnet-io/blindsend) | **no longer there** | | You opened the same link again | yes | open source |

**Who can read the answer?** Ours: only your key. Devolutions says "encrypted in their browser for your Devolutions Account only", and Password.link and Tresorit say that it is locked before it leaves the browser. Password Pusher says "encrypted before it's stored". That the service itself cannot read it, we did not see there or at Content Snare.

"Not seen" means that we did not see it on the pages we read, not that it is not there. **We tried none of the others:** that needs an account. All facts with address and date: [services.json](services.json).

## A warning from Blindsend

**It did almost what we do,** and came up in two of our searches. It is gone. The last change in its code says "remove no longer available web domain", and **its old address now leads to a gambling site.** So every link that people kept goes there too. We leave the address out here.

## Three lists

**They do better**

- The other person is done after one button. With us: make the picture, copy it, go back to the chat, send it
- They take files, and we take text only
- You get a message when the answer is there (Password Pusher, Devolutions)
- The page says who asks: "Check that you know this person before you send anything" (Devolutions)
- One request can ask for many things at once, with reminders (Content Snare)

**We do better**

- No account for whoever asks
- The same open lock works for everybody, and does not end
- We get no copy, not even a locked one. The answer stays in the chat, locked
- Free, with no number of requests

**Nobody does, as far as we saw**

- Ask with a picture that any chat can carry. **Ours does from the next version on** (#299)
- Say honestly, on the page of the product, when you should not ask for a password at all. Only the blog of Content Snare says it: "Don't collect them"

## Words

| Service | First words | Main button |
|---|---|---|
| **Ours** | "Ask somebody for a password, so that only you can read it" | Make my key |
| Password Pusher | "Need to Receive Sensitive Data?" | Start Free |
| Password.link | "Securely send and receive sensitive information" | Create link |
| Devolutions Send | "Sharing passwords made secure, quick, and simple" | Create secure link |
| Tresorit | "Share files with anyone. Securely and confidently" | Try FileSharing for free |
| Content Snare | "How to request passwords from clients" | Start My Trial |

**Our title is the clearest of all.** It says what you do and what you get. **But nobody else says "somebody". They say "client".** The person who searches for this works for clients.

## Design

- **Ours is the only first screen where you can start to ask.** The others ask for an account first
- **"Make my key" is the weak spot.** A person came to ask for a password, and has to think about a key and a backup first. Then comes a link of 786 letters. The next version replaces it with a picture

![Our three steps on a phone today: save a backup, copy the link, and the picture of the other person](pictures/ours-2-steps-phone.jpg)

## Lessons

1. **Be honest about the best way. Do:** one line on [our page](https://send.sgit.ai/use-cases/ask-for-a-secret/): "Can they add you as a user instead? Then you need no password at all, and they can take it back." It is good advice, and nobody else's product page has it
2. **Say "client". Do:** use the words that people search in the description and in one heading: "Ask a client for a password or an API key". 1Password and Zoho users ask for exactly this, for years
3. **Take a file as well. Do:** let the one who answers put a small file into the picture (#280). Every other service here takes files, and people are asked for documents as often as for passwords. The way back stays longer than with the others, because we keep nothing. On a phone the button "Share the picture" makes it one press
4. **Help them to know who asks. Do:** one line on the page for one person: "Do you know who sent you this lock? If not, ask them on another way first." A page that teaches people to type passwords for strangers would do harm
5. **Take care of the address. Do:** write down who renews send.sgit.ai and until when it is paid, and test that a picture still opens with the backup of a key and our open code, when our site is not there

## Not seen, and how it was done

- **Each page of the others was opened once or twice,** as a computer and as a phone. No account, no trial, nothing typed there, no cookie accepted
- **On our own page** we asked, answered and opened a made-up text once, on a phone made by a program
- The help page of Tresorit refused our program, so its row comes from its product page
- **In the pictures,** names and portraits of people are covered
- Nobody outside has reviewed our security yet, and our page says so
