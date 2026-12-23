# Being found: what is wrong, and what to do

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../send-220/README.md) / [send-221: Learn from the best: how other services for files and secrets present themselves, and what our site needs](../README.md)<br>
> **[Comment on issue #221](https://github.com/SovereignWebsite/Issues__Send/issues/221)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-221/)<br>
> Pages: [work/competitors.md](competitors.md) · [work/pictures.md](pictures.md) · **work/seo.md** · [work/site-map.md](site-map.md)
<!-- /nav -->

For issues 180, 221 and 224. All 39 pages in the live [site map](https://send.sgit.ai/sitemap.xml) were read on **22 December 2026**.

**We have no numbers of searches.** We looked for public ones and found none. The phrases below are a judgement, from what other services write pages about.

## What is right already

Every page has a title, a description, its own fixed address for search engines ("canonical"), and a title and sentence for link previews. `robots.txt` lets everybody in. The home page is light: about 134 KB, with nothing from other companies. There is an `llms.txt` for agents.

## What is wrong, by effect

| # | What | Where | Do |
|---|---|---|---|
| 1 | **No page answers what people search for.** Nobody searches "The commercial model" or "Keep the key" | Whole site | Build the pages in `site-map.md`, one question each |
| 2 | **A visitor cannot use it.** Sending needs a key by email, so a person who finds us goes back | Home | Secrets as pictures first. They need no key |
| 3 | **We may not be found at all.** One search for "send.sgit.ai encrypted file transfer browser" showed the older sgraph project, not this site. One tool, one search: not proof that Google lacks us | Whole site | Search Console, below. Links from sgraph.ai, sgit.ai and the newsroom |
| 4 | **No preview picture on any page,** and no Twitter card tags. A link in a chat or a post is plain text. Eight of the twelve services in `competitors.md` have one | All 39 | One picture of 1200 by 630 for the site, then one for each main page. PNG or JPEG: some apps do not show WebP or SVG |
| 5 | **The home title wastes its place:** "send.sgit.ai, send a file, keep the key". The address comes first, and "encrypted" is missing | Home | Use the titles below |
| 6 | **The home page has no picture.** 34 of 39 pages have no image tag, though the storyboards draw theirs in the browser | All but the articles | The pictures in `pictures.md`, with words for each |
| 7 | **Descriptions far too long.** The home page has 230 characters, and search pages often cut near 155. The five articles have 976 to 1,382 | Home, Keys, five articles, storyboards | A short description for each. Articles use their whole summary today |
| 8 | **The five articles have no main heading** (`h1`), and titles of 90 to 176 characters | `/articles/*.html` | Put the title on the page as `h1`, and a search title under 60 characters |
| 9 | **A display fault on our proof page.** Visitors see code, `<span class="sg-status...">`, 39 times around words such as "shipped" | [/about/reality/](https://send.sgit.ai/about/reality/) | The build turns the tag into text. Fix it, and test for it |
| 10 | **No data for machines** ("structured data") | All 39 | Below |
| 11 | **The site map says that every page changed on the same day,** so the date tells nothing | `sitemap.xml` | The real date of each page |
| 12 | **Pages about our own work compete with the product:** the brief, corrections, needs, participant, team, versions, model sheet, every panel | 8 pages | Ask search engines to skip them, and leave them out of the site map |

`/privacy/`, `/features/` and `/secret/` do not exist: each says "not found".

## The first ten phrases

Longer, exact questions first. The short ones belong to companies that are years ahead of us.

| # | Phrase | Page | Why |
|---|---|---|---|
| 1 | how to send a password safely | Send a password | Our first use. [Bitwarden](https://bitwarden.com/products/send/) has a part called "How to send a password securely" |
| 2 | white label file sharing for msp | MSPs | Few people, but each brings many. We saw no service that offers MSPs their own name |
| 3 | how to send login details to a client | Handing over logins | Exact, and somebody has the problem that minute |
| 4 | is it safe to send a password on WhatsApp | An answer inside 1, later its own page | The worry comes just before the need |
| 5 | how to send a pen test report to a client | Security consultancies | Very exact, and it recurs. One service already answers it |
| 6 | send encrypted file without account | Home | True for us. Say "access key" plainly while it is needed |
| 7 | ai agent send file to user | For agents | New, and we have the pages |
| 8 | send file with QR code | Features | Shipped, and simple to show |
| 9 | onetime secret alternative | Comparisons | People who already want this kind of thing |
| 10 | send large files securely | Send a large file | Many sites compete. **Only once we can do it** |

Next: "firefox send alternative". Leave "wetransfer alternative" until a stranger can send a large file.

## Titles and descriptions, ready to use

| Page | Title | Description |
|---|---|---|
| Home | Send an encrypted file, locked in your browser \| Send | Your browser locks the file before it leaves. Hand it over with a link, a QR code or words you can say. Opening is free and needs no account. |
| Send a password | How to send a password safely, as a picture \| Send | Type a password and get a picture to send in any chat. Say the passphrase another way. No account, and no copy on our servers. |
| MSPs | White label file sharing for MSPs, open source \| Send | Your customers ask for a safe way to send files. Take our open code, put your name on it, and offer it. Or ask us to do it for you. |
| Help | Help: open a link, send a file, fix a problem \| Send | A link that does not open, a lost key, a file that is too large. Short answers to the questions people ask first about Send. |
| Security and privacy | What we can see, and what we cannot \| Send | We cannot read your file, its name or its key. Here is what we can see, in plain words, and how to check each sentence yourself. |
| Prices | Prices: opening is free, always \| Send | Opening a file is free and needs no account. See what you need to send one during the beta, and what will never cost anything. |

"Send a password" goes live only with the tool on it. A search engine may show other words than these.

## Data for machines to add

| Page | Type | Note |
|---|---|---|
| All | `Organization` and `WebSite` | Name "Send", also known as send.sgit.ai |
| Home | `WebApplication` | Category security, runs in a browser. **No price field** until Dinis has set prices. Never a rating: we have none |
| MSPs, Your own version | `Service` | What it is, and who offers it. No price |
| All below the home page | `BreadcrumbList` | Built from the menu |
| Articles | `Article` | Title, date, author, picture |
| Help | `FAQPage` | Low effect. From memory, Google shows it for few sites now. Do it last |

## What needs Dinis at a computer

1. **[Google Search Console](https://search.google.com/search-console):** add send.sgit.ai and prove that it is ours, with a line in the domain's settings. Then send in the site map. It is free, and shows the real phrases that people used.
2. **[Bing Webmaster Tools](https://www.bing.com/webmasters):** the same for Bing.
3. **Links from places he owns:** sgraph.ai, sgit.ai, the newsroom and his own profile. For a new site this may help more than any tag.
4. **A yes or no** to keeping our working pages out of search.

**How we know that it works:** Search Console shows how often we appear and which phrases bring people, with nothing added to our pages.
