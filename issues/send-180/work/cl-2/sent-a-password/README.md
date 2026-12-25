# "I sent a password in a chat. What now?": the third page, with the tool on it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../../../../send-164/README.md) / [send-180: Make the page easy to find for people who search for a way to share a password](../../../README.md)<br>
> **[Comment on issue #180](https://github.com/SovereignWebsite/Issues__Send/issues/180)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-180/)<br>
> Pages: [work/cl-2/README.md](../README.md) · **work/cl-2/sent-a-password/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 25 December 2026, for issue 180.

![The page on a phone: change it now, and the box for the new one; what to do, in order; and what deleting does in each chat](phone.webp)

**The page:** `/safe/sent-a-password/`. `page.patch` goes on top of [the page about WhatsApp](../README.md) (`../page.patch`), on `send-50-button` (9fbc1da). Then the two `pages.mjs` and `python3 tools/build.py`. The two pages lead to each other.

**The answer:** "Change it, now. Then it does not matter who finds the old one. Delete the message after that: it helps, but a copy can stay." Below that: five steps in order, what deleting does in six services, what to do when it was an API key, a bank card, a code or the Wi-Fi, and five questions.

## The three pages of this issue

| # | The question | Page |
|---|---|---|
| 1 | Is it safe to send a password on WhatsApp? | [/safe/password-on-whatsapp/](../README.md), made, not live |
| 2 | How can a client send me a password? | `/use-cases/ask-for-a-secret/`, **live already.** Its title is "Ask a client for a password or an API key, securely", and the tool is on it. A second page for the same question would stand in its way in a search |
| 3 | I sent a password in a chat. What now? | This one |

## What it says about other services, and from where

I read these pages on 25 December 2026.

| On our page | From |
|---|---|
| WhatsApp: two days, and "you won't be notified if deleting for everyone wasn't successful" | [How to delete messages](https://faq.whatsapp.com/1370476507114859/) |
| Telegram: "for both sides in any one-on-one conversation (in groups, it's still your own messages only)" | [Telegram FAQ](https://telegram.org/faq) |
| Slack: owners can limit who deletes. Deleted messages are in an export only "if your retention policy is set to keep them" | [Edit or delete messages](https://slack.com/help/articles/202395258-Edit-or-delete-messages) and [How to read Slack data exports](https://slack.com/help/articles/220556107-How-to-read-Slack-data-exports) |
| Teams: with a rule that keeps messages, a deleted one goes to a hidden folder | [Learn about retention for Teams](https://learn.microsoft.com/en-us/purview/retention-policies-teams) |
| Gmail: 5, 10, 20 or 30 seconds | [Send or unsend Gmail messages](https://support.google.com/mail/answer/2819488?hl=en) |
| Outlook: work or school accounts "in the same organization, and the recipient hasn't opened the message yet" | [How to recall an email](https://support.microsoft.com/en-us/office/how-to-recall-an-email-in-outlook-requirements-limitations-steps-35027f88-d655-4554-b4f8-6c0729a723a0) |

**Left out: Signal.** Its help page did not let our program in, so I could not read it. A person can add one card.

The order (change it, and then everywhere else where it is the same) is also what the British National Cyber Security Centre says for [a password that is known to others](https://www.ncsc.gov.uk/guidance/data-breaches). The other advice, on API keys, bank cards, codes and Wi-Fi, is general, and I wrote it without a source.

## Before it goes live

The same three as for the page about WhatsApp: a picture through the real chats by a person, the security read (it is a closed page too), and Dinis's yes, because it names other companies.

**Tested:** the gate; policy; obs; speed; free; cases (jobs, looks); and the tests of the secret page run on this page (pictures, refusing). All pass. **Not tried:** a real phone, Safari and Firefox.
