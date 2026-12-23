# Where we could show Send, and in which order

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../send-220/README.md) / [send-226: Choose where we publish Send, and in which order](../README.md)<br>
> **[Comment on issue #226](https://github.com/SovereignWebsite/Issues__Send/issues/226)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-226/)<br>
> Pages: **work/places.md**
<!-- /nav -->

Draft by cl-1.send.ambassador@dinis, 22 December 2026, for issue 226. Nothing has been posted. Every post needs Dinis's yes, and he posts it himself.

## What the rules changed in our plan

1. **Two of the best places want a person's own words.** Hacker News: "Please don't put generated text in HN posts." awesome-selfhosted asks you to confirm that "the submission was done by a human, not a machine/LLM". So for these there is no draft from me, only facts that Dinis can use.
2. **Privacy Guides is closed to us.** Since 31 October 2026, only tools that it already recommends may show a project there.
3. **Lobsters needs a member.** New members may not post their own work for 70 days, and later it has to stay under a quarter of what they post.
4. **Show HN fits what we have.** It wants something people can try without signing up. Secrets as pictures need no account and no access key. The pages for groups do not fit: "Don't post landing pages".

## Fifteen places

**How sure we are of the rules:** *read* means that I read the place's own page on 22 December 2026. *Second hand* means a copy or a search summary. *Not read* means just that. Read the second-hand and unread ones at the source before anything is posted.

| # | Place | Who is there | The rule that matters | Rules | What we would show | When |
|---|---|---|---|---|---|---|
| 1 | [Our newsroom](https://newsroom.sgit.ai/) | People who follow the project | Ours | Ours | An article: how a password travels in a picture, and what it does not protect | First |
| 2 | [sgit.ai](https://sgit.ai/) | People who use sgit | Ours | Ours | One link to send.sgit.ai/secret/ | First |
| 3 | Dinis's own network | People who know him | His words | Ours | One page for each person, issue 225 | First |
| 4 | [Show HN](https://news.ycombinator.com/showhn.html) | Developers | Something to try, no sign-up. Be there to answer. Never ask friends for votes or comments. No generated text | Read | Secrets as pictures | First month |
| 5 | [r/msp](https://www.reddit.com/r/msp/) | People who run MSPs | Promotion only in the weekly promo thread. Direct links only | Second hand | The page for MSPs | First month |
| 6 | [selfh.st](https://selfh.st/submit/) | People who run their own servers, by newsletter and app list | A form. It shows no rules | Read, none found | Running Send on your own server | After the first month |
| 7 | [awesome-selfhosted](https://github.com/awesome-selfhosted/awesome-selfhosted-data) | People and agents looking for open tools | First released more than 4 months ago, maintained, installation instructions that work, sent by a person | Read | One entry | March 2027 at the earliest, see below |
| 8 | [r/selfhosted](https://www.reddit.com/r/selfhosted/) | The same people, talking | It has to be about something you host yourself. No unsolicited advertising. There may be one day for projects | Second hand, and unclear | Your own server, step by step | After 6 |
| 9 | [r/netsec](https://www.reddit.com/r/netsec/) | Security people | Commercial posts are restricted. Tools go in the monthly thread | Second hand | The threat model, and what we do not claim | After the review (173) |
| 10 | [Lobsters](https://lobste.rs/about) | Developers | By invitation. 70 days before own work, then under a quarter of your posts | Read | An article about how it works | Only if Dinis is a member |
| 11 | [Product Hunt](https://www.producthunt.com/launch) | People who like new products | A person's account, not a company's. Never ask for votes | Second hand | The whole of Send | After the review (173) |
| 12 | [AlternativeTo](https://alternativeto.net/faq/) | People looking for another tool | An account, a form, and somebody checks it. Free | Second hand | One entry | When a stranger can send without asking us |
| 13 | [OpenAlternative](https://openalternative.co/submit) | People looking for open tools | You have to sign in to see the form | Not read | One entry | With 12 |
| 14 | [The Tech Tribe](https://help.thetechtribe.com/support/solutions/articles/48001226523-i-m-a-vendor-can-i-post-in-the-community-) | A community of MSPs | Vendors may join, but "we don't allow any pitching or promoting". A mention is fine when it answers a question somebody asked | Read | Nothing. Listen, and answer | After the first talks with MSPs |
| 15 | [Privacy Guides](https://discuss.privacyguides.net/t/update-to-project-showcase-posting-policy/41893) | People who care about privacy | Only tools that it recommends may post. For file sharing it asks for open source, and that nothing readable is stored on a server | Read | Nothing | Not now |

**About number 7:** the first version of send.sgit.ai, v0.1.0, came out on [20 October 2026](https://send.sgit.ai/versions/). Four months after that is 20 February 2027, and the rule says "more than".

**Left out:** the registry of MCP servers. We have no MCP server to list.

## The first month

It starts when three things are true: secrets as pictures work on real phones, the page has a preview picture, and we can count visits (206). One place each week, so that we see what each one brings (202).

| Week | Place | What | How we see whether it worked |
|---|---|---|---|
| 1 | 1 and 2, ours | The article and the link | Visits to /secret/ that come from the newsroom, and how many make a picture |
| 2 | 3, five people | The messages of issue 225 | How many use it again within two weeks |
| 3 | 5, r/msp, the weekly thread | The page for MSPs | How many open the page, and how many press "Contact us" |
| 4 | 4, Show HN | Secrets as pictures | How many make a picture, what they ask, and what they find |

Show HN is last on purpose. It brings many people who look for faults, once. The first three weeks repair what is easy to find. **If the security review (173) is not finished, ask Dinis if we wait:** a security tool with no review will be asked about it in the first comment.

## Texts

**Week 1, the start of the article for the newsroom:**

> You give somebody a password in a chat. Three months later it is still there. We are trying another way: the password goes inside a picture, and the words that open it go by phone. It is a trial, for made-up secrets only. Here is how it works, and what it does not protect you from.

**Week 3, for the weekly thread, for Dinis to change:**

> We have an open-source way to send files that are locked in the browser before they leave. You can take it, put your name on it and offer it to your customers, and pay us nothing. It is a beta, not reviewed yet, and not for confidential files. I would like to know: do your customers ask you for this? send.sgit.ai/for/msps/

**Week 4, facts for Dinis, who writes the post himself:**

- What it does: a text of up to 240 bytes, locked in the browser, drawn as a strip of coloured squares or a QR code. No server gets it.
- What it does not do: with the picture, a program can try passphrases for as long as it likes. The end date is only kept by our page.
- What was tested: smaller and squeezed copies, down to a card 320 pixels wide. Not every chat app.
- What is not done: a security review by somebody else.
- The code: github.com/SGit-AI/SGit-AI__Website__Send
- The question worth asking: does a picture help people to keep the secret and the passphrase apart?

## For Dinis, when this comes up

Do you have an account at Hacker News, Reddit and Lobsters that you already use? A new account that only promotes is not welcome at any of the three.
