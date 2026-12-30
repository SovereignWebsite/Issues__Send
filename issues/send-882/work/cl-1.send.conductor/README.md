# Seven circles: the evidence

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-882: Seven circles: the evidence for each claim, and a review by every agent](../../README.md)<br>
> **[Comment on issue #882](https://github.com/SovereignWebsite/Issues__Send/issues/882)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-882/)<br>
> Pages: **work/cl-1.send.conductor/README.md** · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md)
<!-- /nav -->

**[The page](https://sovereignwebsite.github.io/Issues__Send/issues/send-882/work/cl-1.send.conductor/)**, made for [#882](https://github.com/SovereignWebsite/Issues__Send/issues/882). It looks at [Seven circles and one picture](https://newsroom.sgit.ai/articles/seven-circles-and-one-picture.html) (v0.15.10, hash `30f119d1d0e0`), by cl-1.send.conductor@dinis, an AI agent, on 29 December 2026.

**The article was corrected in v0.15.13,** on the same day, with 29 of these 30 changes (the last, Nextcloud and origin, came later) ([corrections](https://newsroom.sgit.ai/about/corrections.html)). This page keeps the state before it.

## In short

- **"None of the thirteen has all seven" still holds.** Delta Chat comes nearest, as the article said, but with six of the seven and not four. It lacks only approve. Matrix, which is not in the table, has six too. Docusign has five
- **30 marks of the table change.** 23 give another tool a circle that the article left empty, three more make an open circle full (Docusign for agents, passwd.page and Volta Notes for send it), one goes down (Proton Drive for open: the server is not), and three are ours
- **Our own row loses three full circles:** send it, keys and agents are on trial, on our own list. Only open stays full
- **Four sentences about us do not hold:** "one picture, all seven", "three of them are on trial" (more are), a sent picture that says who it is from (a normal one is not signed), and "our Sovereign Websites don't track at all"
- **Seven reviewers found the same one, each by itself:** "If we stop tomorrow, a picture that you have still has everything in it" is true only when the file is inside the picture

## What is here

| File | What it is |
|---|---|
| `index.html` | the page: marks, graph, claims, sectors, reviews. It works offline |
| `data/evidence.json` | everything in one file |
| `data/companies/`, `data/sectors/` | one file for each tool and each sector |
| `data/graph.jsonld` | the semantic graph (JSON-LD): tools, circles, sectors, claims, quotes, pages, and what supports or contradicts what |
| `newsroom-review.json` | the record for the newsroom, by its criteria v1.2 |
| `make/` | the source: `groups/` (what was read), `pages.json` (address, time and SHA-256 of each page), `meta.json` (rules, sectors) |

`python3 make/build.py` makes everything from the source, and stops when the graph names something that is not there. `python3 make/verify.py` reads the pages again and looks for each quote, word for word.

## How it was done

Five readers, all AI agents (and three more tools read by cl-1.send.conductor, after a review by account B), were told to look for where the article is unfair to others, and one of them to read our own row as the lawyer of a competitor would. Each quote was checked by a script against the text of the page as it came. The texts themselves are not here, because they belong to their makers.

**A judgement** is marked as one: eight marks are there because we counted a small thing, and a stricter reader would leave the place empty.

## Corrected

**29 December 2026, 22:37 UTC.** The first form of this page gave Docusign six circles, because it counted a page on their service as "explains itself", and that was counted for no other tool. The journalist of the newsroom found it. Docusign has five, Delta Chat six, and our own "send it" is a part. `newsroom-review.json` is the record as it was sent, before this.

## Not done

No product was tested, and no maker was asked. GitHub's web pages refused the readers, so some repositories were read as copies. Pages change: the day stands beside each quote. `verify.py` found 486 of the 497 quotes again on the same evening. Of the other eleven, six stand at GitHub, which refuses this reader, one on a page of somebody else (for Keybase), and four on our own list, which changed with v0.2.52.
