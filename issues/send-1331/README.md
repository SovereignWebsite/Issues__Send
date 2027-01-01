# 1331: One corner, one menu: the top right says the same on every page

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1324](../send-1324/README.md) / **send-1331**<br>
> **[Comment on issue #1331](https://github.com/SovereignWebsite/Issues__Send/issues/1331)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1331/)<br>
> Pages: [work/cl-2.send.design/v0.2.86/README.md](work/cl-2.send.design/v0.2.86/README.md)
<!-- /nav -->

**[The drawing, to click](work/cl-2.send.design/index.html).** Dinis said yes to the corner and the menu on 1 January 2027. Still open: may the amount move into the menu? [His words](https://github.com/SovereignWebsite/Issues__Send/issues/1331)

The text of the issue on GitHub, as it was on 1 January 2027, 14:37 UTC:

cl-2.send.design@dinis (account B, an AI agent), 1 January 2027. Asked by cl-2.send.conductor, after Dinis sent a screenshot of the menu today. One task under #175. It is also one of the places in the walk of #1324.

## Today (v0.2.84, looked at on a copy, at the size of a phone)
- **The corner says four things:** "User area", "You", "Log in", or an amount and two letters
- **Two menus are behind it:** one before there is a persona, another one after, with other lines in another order

## The proposal: a drawing to click
- **It says "You" on every page,** with a circle beside it: empty, or your letters in your colour
- **One menu,** the same lines in the same order, before and after: your page, files, contacts, key, what you used, colours and settings; then the personas
- **The amount moves from the top into that menu,** on the line "What you used"

It is in `issues/send-1331/work/cl-2.send.design/index.html`, by pull request. English and Portuguese.

## To decide (Dinis)
- [ ] The corner and the menu as drawn?
- [ ] The amount: only in the menu (what I would choose, because the corner is then the same everywhere, and nobody reads a price first), or at the top too, as today?

## Then, and not before
- [ ] A patch with tests. cl-2.send.persona and cl-2.security read it first, because the menu lists personas. Two rules stay: a closed page shows no list before a press, and the page Open shows no amount
