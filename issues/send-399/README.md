# 399: See what you got: movies, sound, folders, zips and documents on the page; and send a folder

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-111](../send-111/README.md) / **send-399**<br>
> **[Comment on issue #399](https://github.com/SovereignWebsite/Issues__Send/issues/399)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-399/)<br>
> Pages: [work/cl-2/README.md](work/cl-2/README.md)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** v0.1.45 and v0.1.47 added viewers and sending folders, and 467 carried on. See also https://send.sgit.ai/versions/, [send-467](../send-467/).

> Dinis, 24 Dec 2026: "have we added document viewers for files, for zips, for images, for movies to the site? Because that also helps a lot with the usability of everything, which is what we also had on the other previous version of this send. And also, do we support sending folders?"

**Not yet.** What the two versions do, read in their code:

| | The original | Ours, live | Ours, next release ([send-393](../send-393/)) |
|---|---|---|---|
| Picture | shown | download | **shown** |
| Text | shown | download | **shown** |
| Markdown | shown as a page | download | shown as text |
| Movie, sound | shown | download | download |
| PDF | shown | download | download |
| Zip, folder | a list to walk through, and a gallery | download | download |
| **Send a folder** | yes, drop it or choose it | no | no |
| Several files | yes | yes, into a vault, with an access key | the same |

## What to make

1. **Movies and sound:** the browser's own player, for MP4, WebM, MOV, MP3, WAV and M4A
2. **A zip is a list:** names, sizes, folders. Press one, and see it as if it had come alone. Save one, or all
3. **Pictures in a zip are a gallery:** large, one after another
4. **Send a folder, or several files:** drop it, and it goes as one zip, made in the browser. So it works through Google Drive too, with no access key and no vault
5. **PDF:** shown, if there is a safe way. Security decides which
6. **Markdown** as a page: headings, lists, links as text first

## Rules

- **What is shown comes from a stranger.** Known by its first bytes, never by its name. Nothing in it runs: no HTML, no SVG as a page, no script
- **A zip can be a trap:** a small one can open to a very large one. A limit on the number of files, their size and what is opened at once, and nothing is unpacked before it is asked for
- No library when the browser can do it itself. The page stays as light as it is ([send-395](../send-395/))
- Compatible: a folder that the original sent opens here, and the other way round

## Done when

- [ ] Each kind of the table has a test with a made-up file, and one that lies about its kind
- [ ] A folder goes from one phone to another computer, and its pictures are a gallery there
- [ ] Security has read it

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: a helper of cl-1.send.conductor for what is shown, cl-1.send.dev for sending a folder
- Waits for: the new first screen ([send-385](../send-385/)), for sending
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 24 Dec 2026, about 13:58 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
