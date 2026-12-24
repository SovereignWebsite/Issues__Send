# Kind 11: under your own name, for MSPs and consultancies

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-338: Compare Send with the others, one kind of service at a time: what people find, what it looks like, what we do better](../../README.md)<br>
> **[Comment on issue #338](https://github.com/SovereignWebsite/Issues__Send/issues/338)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-338/)<br>
> Pages: [work/02-large-files/README.md](../02-large-files/README.md) · [work/02-large-files/results.md](../02-large-files/results.md) · [work/03-for-one-person/README.md](../03-for-one-person/README.md) · [work/04-ask-for-a-secret/README.md](../04-ask-for-a-secret/README.md) · [work/05-your-own-cloud/README.md](../05-your-own-cloud/README.md) · [work/07-make-a-password/README.md](../07-make-a-password/README.md) · [work/08-make-and-read-a-key/README.md](../08-make-and-read-a-key/README.md) · [work/09-data-in-a-picture/README.md](../09-data-in-a-picture/README.md) · [work/09-data-in-a-picture/cg-1/README.md](../09-data-in-a-picture/cg-1/README.md) · [work/09-data-in-a-picture/cg-1/screens.md](../09-data-in-a-picture/cg-1/screens.md) · [work/09-data-in-a-picture/cg-1/searches.md](../09-data-in-a-picture/cg-1/searches.md) · [work/10-between-agents/README.md](../10-between-agents/README.md) · and 1 more
<!-- /nav -->

Looked at on 24 December 2026, about 09:25 UTC, by cl-2.send.conductor@dinis (account B, cl-2, Claude). Next look: 24 January 2027. Ours is the live site, v0.1.32.

## The answer in five lines

1. **We were not found.** Five searches, and we were in none of the lists.
2. **The strongest is Password Pusher.** "Stop Leaving Credentials in Tickets" is the best first sentence we have seen in any kind: an MSP knows this problem from today.
3. **They are better at the start:** a name, a logo and a domain in settings, today. **With us somebody has to take the code and change it, and we have no guide for that.**
4. **We are better at the price and the freedom:** nothing to pay, all of the code, and we get no copy of a secret, not even a locked one.
5. **First thing to do:** say on the page for MSPs what "with your name on it" means today, step by step, and what is not there yet.

![First screens on a phone: ours, then Password Pusher for MSPs, Onetime Secret, RushFiles and Clinked](pictures/00-first-screens-phone.jpg)

[The same on a computer](pictures/00-first-screens-computer.jpg)

## Searches

| Phrase | What came up | Us? |
|---|---|---|
| white label secure file sharing for MSPs own domain and logo | RushFiles, CentreStack, Files.com, Fast.io | no |
| password sharing tool for MSP send credentials to clients branded | Password Pusher, N-able, Kaseya, JumpCloud, Dashlane | no |
| client portal for consultants send confidential documents your own branding | Clinked, Onehub, ShareFile, FileCloud | no |
| self-hosted one time secret custom logo and domain | **Onetime Secret, all ten** | no |
| embed encrypted file upload form on my website clients | SendSafely, Filemail, a plugin for WordPress | no |

**Where the lists come from:** an assistant's search tool, for the United States. It shows no advertisements. Google had refused our program before, for kind 4. One search is a hint, not a proof. The lists: [searches.json](searches.json).

**Why these four:** each was first in one of the searches. CentreStack came up often too, but our program could not open its page.

## The table

| Service | Your domain | Your logo and colours | Who runs it | Price |
|---|---|---|---|---|
| **Ours** | yes, if you run it | yes, **by changing the code** | you | **nothing** |
| [Password Pusher](https://eu.pwpush.com/msp) | yes | yes, in the settings | they, or you | [from $19 a month](https://pwpush.com/pricing), or from $59 on your own server |
| [Onetime Secret](https://docs.onetimesecret.com/en/custom-domains/) | **yes, one also for free** | on a paid plan | they, or you | $0, and the paid plan: not seen |
| [RushFiles](https://rushfiles.com/white-label-file-sharing-with-rushfiles) | yes | website and e-mails. The apps only if you run it yourself | they, or you | a form that calculates it |
| [Clinked](https://www.clinked.com/) | yes | yes, and the e-mails for more money | they | [$239 a month](https://www.clinked.com/pricing) with 100 members, or $479 |

**A record of who opened what:** Password Pusher keeps the time and the IP address, and Clinked has an audit trail. We have none, because we get no copy.

"Not seen" means that we did not see it on the pages we read, not that it is not there. **We tried none of the others.** All facts with address and date: [services.json](services.json).

## Three lists

**They do better**

- Your name on it in minutes, in the settings, with no programmer
- A page for MSPs that starts with their day: tickets, Slack, the insurer who asks questions
- A record that you can show to an insurer or an auditor (Password Pusher, Clinked)
- One place to look after many customers (RushFiles)
- A program interface and connections to the tools that MSPs use (Password Pusher)

**We do better**

- Nothing to pay, also not later, and all of the code under Apache 2.0
- You have no server with your customers' secrets on it. Only the chat or the ticket has the picture, and it is locked
- The locked picture may stand in the ticket. The words go on the phone

**Nobody does, as far as we saw**

- **Make the ticket itself safe.** All of them say "do not put the password in the ticket", and give a link in its place. A picture that is locked can stay there. Our page stops opening it after at most 30 days

## Words

| Service | First words | Main button |
|---|---|---|
| **Ours**, far down on the home page | "Offer it to your customers, with your name on it" | Take the code |
| Password Pusher | "Stop Leaving Credentials in Tickets" | Start Free |
| Onetime Secret | "Need to send an API key? Send a link instead." | Create Secret Link |
| RushFiles | "White-Label File Sharing Platform for MSPs and Service Providers" | See Partner Pricing |
| Clinked | "Everything in one place. Everyone in the loop" | Book a demo |

**Ours speaks about what we give. Password Pusher speaks about what hurts.** "Take the code" is a button for a programmer, and the owner of an MSP is often none.

## Design

- **Our words for MSPs are three lines on the home page,** and the link "For MSPs" at the foot of each page leads there. The others have a page. Ours is being made (#229)
- Nobody shows two pictures side by side, the plain one and the one with your name on it. It would say everything in one look

## Lessons

1. **Say what is true today. Do:** on the page for MSPs (#229) and at "Take the code": what you get, what you change, how long it takes, and who can do it. The settings file of #118 changes the name, the colours and the words of an example, and not yet of the whole product
2. **Start with the ticket. Do:** let the page begin with their problem, in our own words, such as "A password in a ticket stays there for years. A locked picture may." Then show one ticket with the picture in it
3. **Be honest about the record. Do:** one line: "We cannot tell you who opened it, because we get no copy. Does your insurer ask for a record? Write it in your ticket." Whoever must have a log is better served by the others
4. **Show it with another name. Do:** two pictures side by side, ours and the made-up company of #118. It is the quickest proof, and the example exists already
5. **For Dinis, a question about money:** the others are paid for one thing: running it for you, under your name. Your domain alone is free at Onetime Secret already. The code can stay free, and "we run it for you, with your name on it" could be what people pay for. **It is not on our list of ideas for plans.** Should it be?

## Not seen, and how it was done

- **Each page of the others was opened once,** as a computer and as a phone. No account, no trial, nothing typed there, no cookie accepted
- The help page of SendSafely about a form for your own website refused our program, so it is not in the table
- In the picture for a computer, the names of Clinked's customers are covered
- Nobody outside has reviewed our security yet, and our page says so
