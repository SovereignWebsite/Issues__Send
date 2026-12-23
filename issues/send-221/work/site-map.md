# The pages of the product site, in the order to build them

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../send-220/README.md) / [send-221: Learn from the best: how other services for files and secrets present themselves, and what our site needs](../README.md)<br>
> **[Comment on issue #221](https://github.com/SovereignWebsite/Issues__Send/issues/221)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-221/)<br>
> Pages: [work/competitors.md](competitors.md) · [work/pictures.md](pictures.md) · [work/seo.md](seo.md) · **work/site-map.md**
<!-- /nav -->

For issues 221 and 222. "Blocks" are the eight of issue 215: top, take, doors, ask, result, notice, promise, foot. `top` and `foot` are on every page and are left out below.

**Five new blocks:**

| New block | What it is |
|---|---|
| **send-steps** | Three or four steps, each with a drawing |
| **send-features** | A grid: a small drawing, a name, one or two sentences |
| **send-prices** | Two or three boxes: what, how much, one button |
| **send-questions** | Questions that open, with short answers |
| **send-compare** | A table of facts, each with its address and date. On a phone, one box for each row |

## Do these three things first

1. **Decide what the beta warning says.** Every page ends with "do not upload confidential or illegal content". A page called "Send a password safely" cannot live above that line. Either the warning changes, with a reason, or that page waits for the security review ([173](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-173)).
2. **Let people send without writing to us.** Today a person must ask for an access key by email. Secrets as pictures need no key, so they are the way out ([209](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-209)).
3. **Choose where "Talk to us" goes.** The only address on the live site is the one for access keys. The three pages for companies end in this button. Dinis chooses ([229](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-229)).

## The pages

| # | Page, and its one job | What people search for | Stack | Possible today? |
|---|---|---|---|---|
| 1 | **Home** `/`. Understand it in ten seconds, and start | "send encrypted file", "send file securely" | take (with the big picture), take plain ("Open what I got"), steps, doors as a picture band (secrets), features, promise, doors (who it is for), prices, questions, take (last call) | **Yes**, see `home.html`. The secrets part says "coming" until 209 is live. Then the first screen opens pictures too, as in 215 |
| 2 | **Send a password safely** `/send-a-password/`. Do it, on this page | "how to send a password safely", "share a password securely" | ask (the tool), result, steps, promise (short), questions | **Waits** for 209 or 178, and for the warning. Write it now |
| 3 | **Who it is for**: six pages, MSPs first | See the next part | See the next part | **Yes**, as pages that say what is coming |
| 4 | **Help** `/help/`. Answer, and get out of the way | "encrypted link not working" | questions, notice (what to do when it fails), doors | **Yes** |
| 5 | **Security and privacy** `/privacy/`. Show what we see, and how to check | "is it safe to send a password by email", "zero knowledge file transfer" | promise (in full), a letter before and after, questions, doors | **Yes**, once Dinis agrees the five sentences ([179](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-179)) |
| 6 | **Prices** `/pricing/`. What is free, what costs | "free encrypted file transfer" | prices, questions, doors | **Partly.** See "What the price page may say" |
| 7 | **How it works** `/how-it-works/`. The idea, in pictures | "how does encrypted file sharing work" | steps (four), promise (short), doors | **Yes**. The present page at `/learn/` becomes "In detail" |
| 8 | **Features** `/features/`. What it does, and what is coming | "file transfer with expiry", "share file with QR code" | features (from `features.json`), notice ("coming"), doors | **Yes**. Leave out the rows about the site and its tests |
| 9 | **Comparisons** `/compare/`, then one page each. Help a person choose, us or not | "onetime secret alternative", "firefox send alternative" | a short answer, compare, promise, doors | **Partly.** `/compare/` now. One page each, once a stranger can send without asking us |
| 10 | **Send a large file** `/send-a-large-file/`. Do it, and be honest about the size | "send large files securely" | take plain, steps, notice (the real limit), questions | **Waits** for 18 and 81. Under 4 MB is not a large file |
| 11 | **Four ways to use Send** `/ways/` | "send file without server" | doors, compare | **Waits** for 63 and 66 |

**A fair comparison page:** the date at the top, the address of each fact, a box "Choose the other one if", and no logo of theirs. Start with Onetime Secret. WeTransfer waits for large files.

## Who it is for

The six groups and their messages come from [the draft strategy](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-195/work/strategy.md), for [229](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-229). We do not know which will respond first. So each has its own address, its own message and **one** button. The search words are our guess.

| Order | Group and page | Message | One button | What they search for | True today | Not yet |
|---|---|---|---|---|---|---|
| 1 | **MSPs** `/for/msps/`. They run IT for other companies | "Your customers ask for this. Take it, put your name on it, and we can keep it up to date for you." | Talk to us | "white label file sharing for msp", "secure file sharing for msp clients" | The code is open (Apache-2.0): they can take it, change it and offer it, and pay us nothing. They can ask us to do the changes | The example, a drop folder with their brand ([119](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-119)). Settings that make a brand quick ([116](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-116), [139](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-139)). What "keep it up to date" includes ([149](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-149)) |
| 2 | **People who work with AI agents** `/use/agents/` | "Give your agent a file or a key, without pasting it." | Read how an agent sends | "ai agent send file to user", "pass secrets to ai agent" | An agent can send and open files. Sending needs an access key | The "or a key" half: two agents passing a secret, as an example ([121](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-121)) |
| 3 | **People who hand over logins** `/for/handing-over-logins/`. Freelancers, small web agencies, the person who does IT for others | "Stop leaving passwords in chats." | Try it with a made-up secret | "how to send login details to a client", "share wordpress password with client" | The first version can be tried, with made-up secrets | On send.sgit.ai: 209, and the warning |
| 4 | **Security consultancies** `/for/security-consultancies/` | "How do you send a pen test report?" And secrets, between a client and a provider | Check our code | "how to send pen test report to client", "secure delivery of security reports" | They can read all the code, and the list of what we do not claim | **Not for real reports until our security review is done** ([173](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-173)). The page says so in its first screen |
| 5 | **Companies that want it under their own name** `/your-own-version/` | "Your name on it, your look, always up to date." | Ask for your own version | "white label file transfer", "file transfer with own branding" | A customised version can be asked for. The design of 215 changes its look by its named values alone, and shows a made-up brand | The settings (116, 139), and examples to click ([117](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-117), [118](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-118)). "Always up to date" waits for 149 |
| 6 | **Professionals with papers from clients** `/for/client-documents/`. Accountants, brokers, advisers | "Your clients' papers, and not in an email." | Tell us how you do it today | "secure way for clients to send documents", "client document upload for accountants" | A talk. Nothing to use yet | A place where clients drop files that only you open (119, [27](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-27)), and the warning |

**The stack for each:** take or ask (the message and the button), steps (their case, in three), features (only what fits them), notice (what is not there yet), questions. MSPs and "Your own version" show one card in three made-up brands, as `home.html` does.

**The MSP page plays up the open code.** Three steps: take it, put your name on it, offer it. Then two ways on: "look after it yourself" and "let us do it". What we want first is that it is used.

**On these pages:** no price for a version of their own, only "ask us". No made-up customer shown as real. No promise about time. Never "partner programme": we have none.

**How we see who responds first,** with nothing new to build: Search Console shows visits from search for each address, and each button opens a message with its own subject. An MSP that takes the code may never tell us, so visits are the wrong number for them. More comes with [206](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-206).

## Help: the ten first questions

These are our guess too: nobody was interviewed.

1. **Somebody sent me a link. Is it safe to open?** Ask the sender if it is from them. You need no account. Open the file only if you expected it.
2. **It says that the link does not work.** It may have ended, or been opened as often as allowed, or lost its last part when it was copied. Ask for a new one.
3. **Do I need an account?** No, to open or to send. To send you need an access key while we are in beta.
4. **How do I get an access key?** Write to the address on the price page. A person makes it.
5. **How large can a file be?** Under 4 MB with a link. Larger ones go into a vault.
6. **Can you read my file?** No. The key is in the part of the link after the `#`, and browsers do not send that part.
7. **What if somebody else gets the link?** They can open the file. Send the key another way, or allow one opening only.
8. **I sent it to the wrong person.** Open Keys in the same browser and stop it. That does not bring back a copy that was already saved.
9. **I lost the link.** Look under Keys, in the same browser. If it is not there, we cannot get it back.
10. **Can I send confidential things?** Not yet. This is a beta, and nobody outside the project has reviewed it.

## What the price page may say

Only what is live, or answered in [14](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-14), on 22 December 2026:

- Opening is free, and "always will" be ([live page](https://send.sgit.ai/use/pricing/)).
- Sending needs an access key, made by hand in the beta. No price is given for it on send.sgit.ai.
- Starter Pack: **£5, one payment**, sold at [sgraph.ai](https://sgraph.ai/en-gb/pricing/). **Our own price page does not mention it.** Check first that its key works on send.sgit.ai.
- Running your own server: nothing to pay to us.

Not to be published as a fact: £5 of free credit, and a price for each action. They are plans ([82](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-82), [83](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-83)).

## The pages we have

Nothing has to be deleted. An address that moves keeps a small page that sends people on.

| Page | Do |
|---|---|
| `/`, `/open/`, `/vaults/`, `/keys/`, `/settings/` | **Keep.** Rebuild in the blocks of 215. Keys and Settings leave the main menu |
| `/learn/`, `/learn/vaults-and-keys/`, `/learn/qr-codes/` | **Keep** as "In detail", under How it works |
| `/learn/security/` | **Keep** as the technical page. `/privacy/` is the short one, and links to it |
| `/use/pricing/` | **Merge** into `/pricing/`. Keep its part "What will not be charged for" |
| `/use/`, `/use/embed/`, `/use/agents/` | **Keep**, under "Build with it" |
| `/storyboards/` and eight boards | **Keep**, one link from How it works. The model sheet and "Every panel" are not for visitors: ask search engines to skip them |
| `/articles/` | **Keep.** Give them short titles |
| `/about/`, `/about/reality/` | **Keep.** Reality is our best proof. Fix its display fault, see `seo.md` |
| `/about/brief/`, `/corrections/`, `/needs/`, `/participant/`, `/team/`, and `/versions/` | **Keep, out of the menu**, linked from About only, and skipped by search engines |
| `/learn/from-sgraph/` | **Drop from the menu** |
