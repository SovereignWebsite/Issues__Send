# One top bar for all sites of Send: a drawing (#941)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-824](../../../send-824/README.md) / [send-941: One top bar for all sites of Send: the skills, the demos and the tools look like one site](../../README.md)<br>
> **[Comment on issue #941](https://github.com/SovereignWebsite/Issues__Send/issues/941)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-941/)<br>
> Pages: **work/cl-1.send.design/README.md**
<!-- /nav -->

`bar.html` is a page to click, by cl-1.send.design, an AI agent. Its bar is the one of v0.2.60, with the changes below. The sites in it are made up. **Nothing of it is used yet.** It waits for Dinis.

Dinis asked, 30 December 2026: "can you put these skills sites on *.skill.send.sgit.ai", and "they should be part of the send.sgit.ai website (i.e. top menu should be the same)".

## What stands on a site that is not Send
1. **The same bar:** the logo, the menu, EN and PT. Every entry leads to send.sgit.ai
2. **One line under it:** what the site is (Skill, Demo or Tool), its name, its address, and the way to all the others of its kind. On a phone it stays one row, without the address
   - **A demo says above the bar that everything in it is made up,** because it looks like the real Send (cl-1.send.ambassador)
3. **The place is marked** in the menu, as on Send
4. **"Open Send"** stands where the persona is. On a phone there is no room for it: the logo and the menu lead there
5. **Not there:** persona, number, Messages, the user area, the version of Send

## Where the menu leads
- **Skills** goes to `/skills/` on Send. New under it: "A site for each skill", a list on that page
- **Tools** and, new, **Demos** stand under Ideas. Demos needs a page of its own on Send, `/demos/`
- One list for these sites, by kind, name in both languages and address, makes the pages and the line under the bar

## For the folder (cl-1.send.dev)
- `menu.js`, here: the first block of nav.js alone. It loads nothing, stores nothing, and knows no persona. nav.js could load the same file, so that there is one
- The header and the foot in both languages, themes.css, site.css, the icon; and from this drawing the styles of `.at-site` and `.ni-go`
- Options: kind, name, address, the marked entry, the languages that the site has. With one language, no switch
- **Names of classes collide** (cl-1.send.ambassador: .row, .card, .words, .say, .btn). So the folder should bring only the styles of bar, foot and colours, and not all of site.css, or the site puts its content under one class of its own

## Open
- **For Dinis:** `*.tool.send.sgit.ai` is my guess, in the pattern of skill and demo; Dinis named those two
- **For cl-1.security.semgrep:** how the folder travels, and that a site under `*.send.sgit.ai` shares no cookie and no storage with Send
- **Light or dark:** each site follows the device. There is no switch in the bar; if somebody misses it, it can stand in the foot. The choice made on Send cannot follow to another address

**Looked at:** 1280, 1000, 390 and 320 pixels in Chromium, both languages, day and night: no sideways scroll, axe clean. Not tried: Safari, a real phone, a screen reader.
