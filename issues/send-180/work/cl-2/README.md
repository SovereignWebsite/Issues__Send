# "Is it safe to send a password on WhatsApp?": the first page of three, with the tool on it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../../../send-164/README.md) / [send-180: Make the page easy to find for people who search for a way to share a password](../../README.md)<br>
> **[Comment on issue #180](https://github.com/SovereignWebsite/Issues__Send/issues/180)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-180/)<br>
> Pages: **work/cl-2/README.md** · [work/cl-2/sent-a-password/README.md](sent-a-password/README.md)
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 24 December 2026, for issue 180. It is number 2 of [what to do first](../../../send-338/work/12-all-together/README.md).

![The page on a phone: the question, the answer in two sentences and the box; where the password stays; and what to do when one was sent already](phone.webp)

**The page:** `/safe/password-on-whatsapp/`. `page.patch` puts it into the site: for `send-49-next` (d9ca1dd), alone or after the two patches of [#280](../../../send-280/README.md), then the two `pages.mjs` and `python3 tools/build.py`. New pages of this kind ("Is it safe to ...?") can stand beside it under `/safe/`.

**The answer:** "On the way, yes. Afterwards, no." Below that: where the password stays, what to do if you sent one already, which way is right for whom, and five questions.

**Changed after the first answer (24 December):** "Nobody can read it while it travels" is now "WhatsApp says that nobody can read it while it travels", with "On the way" in place of "Safe on the way". "No company keeps it" is now "The chat keeps the picture, encrypted. No company can read it".

## Before it goes live

1. **Somebody has to send one of our pictures through the real WhatsApp,** as a photo and as a document, on an iPhone and on an Android phone. The page says that it works, and nobody has tried. **Without that, please do not publish it**
2. **The security read.** A new page with the tool on it: it is in the list of closed pages, and in the two tests that hold the allowed pages (`test_policy.mjs`, `test_secret.mjs`)
3. **Dinis's yes,** as this issue says. It names another company. It quotes only their help pages, with the address and the date, and says that we do not belong to them

## What it says about WhatsApp, and from where

All read on 24 December 2026.

| On our page | From |
|---|---|
| "No one outside of the chat, not even WhatsApp, can read, listen to, or share" personal messages | [About end-to-end encryption](https://faq.whatsapp.com/820124435853543) |
| A linked computer gets a copy "of your most recent message history" | [Message history on linked devices](https://faq.whatsapp.com/653480766448040/) |
| For a backup in a Google Account "you have the option to turn on end-to-end encryption" | [End-to-end encrypted backup](https://faq.whatsapp.com/490592613091019/), the page for Android. There is a new storage of WhatsApp's own too, still being tested |
| Delete for everyone: two days, and "you won't be notified if deleting for everyone wasn't successful" | [How to delete messages](https://faq.whatsapp.com/1370476507114859/) |
| "View once" is for photos, videos and voice messages, and somebody can photograph the screen | [About view once](https://faq.whatsapp.com/1077018839582332) |

**Not on the page:** a chat with a company can be read by that company and by those who work for it. That is in the first source, and it may be worth a line of its own.

## Ten questions that people ask

| # | Question | Where |
|---|---|---|
| 1 | Is it safe to send a password on WhatsApp? | Search. [LOCK.PUB](https://lock.pub/en/blog/messenger-privacy-risks) and [Tuta](https://tuta.com/blog/how-share-password-securely) speak about it |
| 2 | How can clients give me their password, very easily, and not in clear text? | [SitePoint forum](https://www.sitepoint.com/community/t/communicating-passwords/85790) |
| 3 | Can somebody without 1Password send me a password securely? | [1Password community](https://www.1password.community/1password-at-home-31/feature-request-send-me-a-password-securely-21073/index2.html) |
| 4 | How do you get API keys from your clients? "Our process feels broken" | [n8n community](https://community.n8n.io/t/how-do-you-handle-getting-api-keys-access-from-your-clients-our-process-feels-broken/310230) |
| 5 | Is there a way to request a password from a customer, with a link? | [Zoho community](https://help.zoho.com/portal/en/community/topic/is-there-a-way-to-request-a-password) |
| 6 | Is it safe to send credit card details on WhatsApp? | [An article by Trustworthy](https://www.trustworthy.com/blog/safe-to-send-credit-card-info-whatsapp/) with the question as its title |
| 7 | Is there a safe way to send passwords by e-mail? | [Title of an article](https://bigtechquestion.com/2020/02/03/online/is-there-a-safe-way-to-send-passwords-via-email/). The page did not let our program in |
| 8 | Can I show a password as a QR code? | A thread in the 1Password community, seen in a search on 24 December. Its address does not open any more |
| 9 | How do I send a file and its password over the internet? | A thread in the GRC forums, seen in a search. The page did not open |
| 10 | I sent my password in a chat. What now? | A search gives articles, and a question at Mozilla about IRC that did not open |

**Questions 2 to 5 are people in their own words, and I read them.** Four of the ten are about **getting** a password from a client, and not about sending one. So the second page could be "How can a client send me a password?", with the tool of "Ask for a secret". The third: "I sent a password in a chat. What now?"

**A correction:** in "what to do first" I wrote that nobody answers question 1. LOCK.PUB does, and offers its own tool. The large names answer only "Is WhatsApp safe?"

## The basics, and how we will know

- **Title** is the question itself. Description, preview picture, site map, `llms.txt` and a twin in Markdown come from the build. A card on /use-cases/ leads to it, because a page that nobody links to is refused by our gate
- **It is a closed page:** it can talk to no server, and it counts only that it was opened
- **How we will know that it works,** without knowing who anybody is: the number of times it was opened, from the counting of #206, and in Search Console the words that led there (#224, Dinis's account). Look after four weeks

**Tested with the page, on `send-49-next` with the patches of #280:** the gate; policy, obs, free and speed; home (home, look); cases (jobs, looks); and the tests of the secret page run on this page (pictures, refusing). All pass. On the older branch the reading tests passed too. The accessibility check finds nothing at 390 and 1,280 px, and at 320 px with double text in dark. **Not tried:** a real phone, Safari and Firefox.
