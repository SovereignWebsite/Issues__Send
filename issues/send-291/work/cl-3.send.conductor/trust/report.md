# Issue #291: can a first-time visitor tell whether to trust Send?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../../send-222/README.md) / [send-291: The documentation of Send: one complete site, looked after in rounds until it is good](../../../README.md)<br>
> **[Comment on issue #291](https://github.com/SovereignWebsite/Issues__Send/issues/291)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-291/)<br>
> Pages: [work/cl-2/README.md](../../cl-2/README.md) · [work/cl-2/live-v0.2.0/README.md](../../cl-2/live-v0.2.0/README.md) · [work/cl-2/short-lists/README.md](../../cl-2/short-lists/README.md) · [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/visitor-1-phone.md](../visitor-1-phone.md) · [work/cl-3.send.conductor/visitor-2-computer.md](../visitor-2-computer.md) · [work/cl-3.send.conductor/visitor-3-phone.md](../visitor-3-phone.md) · [work/cl-3.send.conductor/agents/README.md](../agents/README.md) · [work/cl-3.send.conductor/agents/visitor-1-every-path.md](../agents/visitor-1-every-path.md) · [work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md](../agents/visitor-2-person-and-agent.md) · [work/cl-3.send.conductor/examples/README.md](../examples/README.md) · [work/cl-3.send.conductor/examples/report.md](../examples/report.md) · and 26 more
<!-- /nav -->

**A test by an AI agent playing two invented first-time visitors, not feedback from real people.**

- Site: https://send.sgit.ai, live, 29 Dec 2026, about 08:30 UTC
- Version: `{"version": "v0.2.44", "date": "2026-12-28"}` (from /version.json)
- Method: Playwright Chromium, a fresh browser context per visitor, read only, nothing typed, no sign-in. Pages reached through the menu.
- Menu path: "How it works" is a drop-down whose own entry "How it works" goes to /learn/; "Prices" goes to /use/pricing/; "About" is a drop-down whose entry "About this site" goes to /about/.
- Screenshots (JPEG, quality 70): 1-phone-home.jpg, 2-phone-menu.jpg, 3-phone-prices.jpg (an e-mail address covered with a black bar), 4-desktop-home.jpg, 5-desktop-how-it-works.jpg.

## Visitor 1: Mirela (invented), runs a two-person bookkeeping firm, phone 390x844, touch

Wants to send a client's payroll spreadsheet without e-mailing it.

**Home** (13,613 px tall on the phone, about 16 screens). Ten seconds: "Send a file, a folder or a password, encrypted" and "You get a picture to send to them. It opens what you sent." She understands "encrypted" but not why a picture. The trust line "Encrypted in your browser, before it leaves your device." is small, beside "Open source", which means nothing to her. A grey "beta" badge sits by the logo. Scrolling, she likes "No account and nothing to install, for you or for them." and "We cannot read it", and the before-and-after letter is the one thing that convinces her. She stops at "Stop it later, sometimes" ("sometimes?") and at the answer to "Can I use it for confidential files today?": "You decide what you send. ... The code has been through several security reviews by AI agents, with more than one model." She reads this as "not a yes".

**Menu** (2-phone-menu.jpg). Eleven items, including "Admin" and "Theme". Tapping "How it works" opens a list of twelve entries, one of them also called "How it works", plus "The cast and the model sheet" and "From send.sgraph.ai to here". She picks "Your first five minutes" (sub-page 1).

**Your first five minutes.** Ten seconds: "Nothing to install, and no account. Try it first with something made up." Clear and friendly. She hesitates at "In your chat, attach the saved picture as a File or a Document, not as a photo": she does not know how to do that in her chat app.

**How it works** (8,671 px). Ten seconds: "Four parties: you, in your browser; the recipient, in theirs; the server, which stores ciphertext". "Ciphertext" in line one. Then "AES-256-GCM", "#id/key, a 43-character random key", "compare-and-swap". She stops reading at the step table and goes back.

**Prices** (3-phone-prices.jpg). Ten seconds: "Opening is free." and "Sending a file inside a picture is free, up to 20 MB". Clear. Then "We make each access key by hand, so it does not come at once." Tapping "Buy the Starter Pack, £5" would take her to another site, sgraph.ai (she did not tap). The breadcrumb above "Prices" says "Examples, a page and a server of your own", which she cannot place.

**About this site.** Ten seconds: "the product site for sending files with the key kept by the people, not the server". Then a table of "The reality file", "The gate", "twins", "the tripwire". She gives up. Sub-page 2, "The team": "One person decides, and AI agents do the work."

- **Believes:** it is free to try, the other person needs no account, and the company "cannot read it".
- **Doubts:** whether a site built by AI agents, in "beta", is safe for client data; why the payment is on a different site.
- **Open questions:** Who runs it: a person is named, but is there a company, and where? Where does data go: answered (the picture, her Drive, or "our server"). What it costs: answered. What if it closes: not answered on the pages she read. Can she check it: "give it to somebody you trust" does not help her.
- **Stopped or hesitated:** "Stop it later, sometimes"; the confidential-files answer; "ciphertext" on How it works; the About table.
- **Would she send something real?** Not client payroll. A Wi-Fi password, maybe. She would need a plain "who we are and where we are" line, a straight answer to the confidential question, and someone she trusts saying it is fine.

## Visitor 2: Oswin (invented), volunteer IT helper for a small charity, computer 1280x800

Asked by the charity to find a safe way to hand over logins to new volunteers.

**Home** (4-desktop-home.jpg). Ten seconds: the headline, the card with a planet made of coloured squares, and "The words, on a call: maple river candle orbit velvet stone". He gets the idea: picture plus spoken words. He reads "What our server gets", "The server can see ... A scrambled form of your internet address" and "No cookies, no advertising", and is reassured. "For MSPs" and "Offer it to your customers, with your name on it" tell him a business sits somewhere behind it. The footer says "AI agents build this site, under written rules. Powered by RiskMandate." and lists "send.sgraph.ai (the service this one grew from)". He counts the names: SGit Send, sgit, SG/Send, sgraph, RiskMandate.

**How it works** (5-desktop-how-it-works.jpg). Ten seconds: the "three ways" table is good: "In a picture ... No server of ours gets anything", "Your own Google Drive ... Google cannot read it", "Through our server ... It cannot read it". He values "Without a signature, nothing says who sent it." and "it is a help and not a guarantee." as honest. "What runs where" ends with "The server is whichever SG/Send host you choose in Settings: the hosted one at send.sgraph.ai, your own, or one in memory on your laptop." So the server is on a different domain from the site. Sub-page 1, "Security" (13,000 characters): he likes the "It can see / It cannot see" table and "what the site does not claim".

**Prices.** Ten seconds: everything but server sending is free. "What will not be charged for ... Opening a link, ever." builds trust. "Plans ... None of them exists on this site today, and none is a promise." is honest but warns him the model may change.

**About this site.** Ten seconds: aimed at developers ("tools/check.py", "review/intent/", "Machine-readable twins"). Sub-page 2, "Participant disclosure": "The claims on these pages are therefore the claims of a participant, not of a reviewer". He respects this, and notes it means nobody independent has vouched for it. "The team" names one person and roles held by agents.

- **Believes:** encryption happens in the browser; the hosts store only encrypted data; the code is public; the site is candid about limits.
- **Doubts:** that "security reviews by AI agents" is an audit; that a one-person, agent-built project will still run in two years.
- **Open questions:** Who runs it: one named person; the legal entity, country and contact are not stated on the pages read, and "RiskMandate" and "sgraph.ai" are not explained. Where data goes: clear. What it costs: clear. What if it closes: only implied by "Run the server yourself"; nothing says what happens to files on "our server". Can he check it: yes in principle ("Read it on GitHub"), but he has no time to read code; no human review is mentioned.
- **Stopped or hesitated:** the footer names; the confidential-files answer; About, where he expected people and a company and found build tooling.
- **Would he send something real?** For a test login, yes, by picture with a passphrase. For the charity's main accounts, not yet: he would need a named operator and country, an outside human review or a clear "not audited yet", and a line on what happens if the service stops.

## Puzzling words (both visitors)

- "ciphertext", "plaintext", "AES-256-GCM", "fragment", "content_type_hint", "compare-and-swap" (How it works, Security)
- "access key" next to "the key" and "your key" (three different things)
- "vault", "read key", "friendly token", "letters" ("The letters are the message")
- "The reality file", "The gate", "the tripwire", "twins" (About)
- "Participant disclosure"
- "SGit", "SG/Send", "sgraph", "RiskMandate": which is the company?
- "Admin" in the public menu; "The cast and the model sheet"
- Breadcrumb "Examples, a page and a server of your own" above Prices
- "Stop it later, sometimes"

## The three worst problems

### 1. Who is behind it is spread over five names and no plain statement

Now: "Powered by RiskMandate." / "send.sgraph.ai (the service this one grew from)" / "One person decides, and AI agents do the work." / payment links to sgraph.ai.

Better (placeholders to fill with facts), one short block on About and in the home footer: "Send is run by [operator name], [country]. One person decides what is built, and AI agents write the code under written rules. The service that stores encrypted files is at send.sgraph.ai, also run by [operator]. Payments go through sgraph.ai, our shop. Questions: [contact page]."

### 2. The confidential-files answer reads as a dodge

Now: "You decide what you send. Each file is encrypted in your browser before it leaves, and we never get the key. The code has been through several security reviews by AI agents, with more than one model."

Better: "Yes for passwords and everyday files: they are encrypted on your device and we never get the key. Send is in beta and has not yet had an independent review by a person or firm. For very sensitive files, add a passphrase and read what we do not claim."

### 3. Nothing says what happens if Send stops

Now (closest): "Your own server: run the open-source SG/Send API, and point Settings at it." and "there is no account to close and nothing of yours on this site."

Better, on Prices or Security (each sentence only if true): "If this service stops: a file in a picture still opens, because the code to open it is public and runs in any browser. Files in your own Google Drive stay there. Files on our server are kept until their end date, and we will give [notice period] before we close it."

Also worth fixing: "About this site" speaks to developers ("The gate", "twins"); a first-time visitor needs "Who we are" first and the build details on a sub-page.
