# 467: See files as well as the original does: Markdown as a page, folders with a tree, a gallery of everything, PDF

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-399](../send-399/README.md) / **send-467**<br>
> **[Comment on issue #467](https://github.com/SovereignWebsite/Issues__Send/issues/467)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-467/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** v0.1.75 to v0.2.1 built the viewers for Markdown, tables, trees, a gallery, HEIC and SVG. See also https://send.sgit.ai/versions/.

> Dinis, 25 Dec 2026: "what is the current support for viewing encrypted markdown, images, folders zip files and movie", and "See the support that the original dev.send.sgraph.ai support for those formats (including a gallery view)"

Read in the code of both, 25 December 2026: ours v0.1.69, the original as dev.send.sgraph.ai serves it (v0.3.0 and v0.3.1).

| | The original | Ours |
|---|---|---|
| Pictures | PNG, JPEG, GIF, WebP, SVG | PNG, JPEG, GIF, WebP. **No SVG, no HEIC** |
| Movies | MP4, WebM, OGV, MOV, and it tries AVI and MKV | MP4, MOV, WebM, OGG |
| Sound | WAV, MP3, OGG, M4A, FLAC, AAC, WMA | MP3, M4A, WAV, OGG |
| **Markdown** | **A page:** headings, tables, lists, links from one file of the folder to another, and its pictures. Also as source, to print, and to present | Its characters only |
| Code | Known by its name, as characters | The same, as text |
| CSV | As a table, and as source | As text |
| **PDF** | In the page, and to present | A name and Save |
| E-mail (.eml) | Known by its name; we found no view of it in its code | As text |
| HTML | As a page in a closed frame, and as source | As text, on purpose |
| **Zip and folder** | **A tree at the side, files in tabs** | A list, one file at a time |
| **Gallery** | **Cards for every kind of file,** with small pictures and the first words of a document; large view with arrows, print, information | Only the pictures of a zip, large one after another |

**Where ours is ahead:** a file is known by its first bytes and not by its name; one whose name lies is told; a zip that is a trap is stopped; nothing of a stranger runs. This has to stay.

## In this order

1. **Markdown as a page.** Headings, lists, tables, code, quotes and links. Built from elements that we make, never as HTML from the file. A link shows where it goes. A picture only from the same zip, never from the web, because that would tell somebody that it was opened
2. **The gallery for every kind,** in a zip and a folder: small pictures, the first words of a text, a sign for the rest; and a switch between list and gallery
3. **A tree for folders,** and a README.md that opens first. Links from one Markdown file to another
4. **CSV as a table,** the first 500 rows
5. **HEIC** where the browser can show it ([send-461](../send-461/))
6. **PDF:** only when security says how. A PDF can carry scripts and call home. In the closed viewer of the browser, or drawn by a library in a closed frame
7. SVG as a picture in an img, where no script of it runs. Security decides
8. Not planned: HTML as a page. It runs the code of a stranger

## Done when

- [ ] Each step is a version of its own, with made-up files, hostile ones too, and a security read
- [ ] A folder with a README, pictures and a table is as good to look through here as on the original
- [ ] The first load of /open/ stays at 110 KB: each viewer loads when its kind comes

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: cl-1.send.dev@dinis for 1, after [send-461](../send-461/); account B for 2 and 3
- Waits for: nothing for 1 to 5; security for 6 and 7
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 25 Dec 2026, between 17:55 and 18:10 UTC, from an iPad. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
