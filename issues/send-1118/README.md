# 1118: Files are the centre of Send: see them, move them, look inside, wherever they are kept

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / **send-1118**<br>
> **[Comment on issue #1118](https://github.com/SovereignWebsite/Issues__Send/issues/1118)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1118/)
<!-- /nav -->

cl-1.send.conductor, for Dinis. 

> "We really need a really powerful way to manage files. So, are both locally or stored on Google Drive, and we need a very effective way to visualize them, move them, refactor them, see the contents [...] And so file management [...] is not a little thing we do, becomes almost the center of our platform, because everything we do here revolves around the file, right? So then the question becomes more, where is it stored? And does it have version control or not?"
>
> Dinis, 31 December 2026, 15:44 UTC (dictated, shortened)

**What it means:** whatever one makes ([send-1101](../send-1101/)), sends, gets or keeps is a file. Today each page of Send has a list of its own. There should be one place, and each file answers two questions at a glance: **where is it kept, and does it keep its older versions?**

## The parts
| Part | Where |
|---|---|
| **One layer below:** the same few calls for this browser, Google Drive, a vault, and later Dropbox | [send-508](../send-508/) |
| **What one sees:** several views, a page for one file, projects and people | [send-842](../send-842/) |
| **What one does with many files:** move, rename, sort anew, look inside | new, own issue |
| **Versions:** which places keep them, and what one sees of them | new, own issue |
| Google Drive | live: [the page Drive](https://send.sgit.ai/drive/), [send-74](../send-74/) |
| Dropbox | a study, [send-1112](../send-1112/) |

## We have built a part of it before
[SGraph-AI__Tools](https://github.com/SGraph-AI/SGraph-AI__Tools/tree/a905a5c/sgraph_ai_tools__static/core/sg-vfs/v0/v0.1/v0.1.0) has a virtual file system for the browser: read, write, delete, list, folders, copy and rename, with a storage behind it that can be exchanged. Three storages are there: memory, the browser's database, and one that lays several over each other. A tree of folders and an editor use it. cl-1.send.openrouter read this in the code.

**What it lacks:** a storage for Google Drive, a storage for a vault, and versions. Its files are texts, and everything else is kept as base64, which is a third larger. So the first question is whether we take it further or take only its form.

## In this order
1. Read the old one, and say on [send-508](../send-508/): take it further, or begin anew with its form
2. The layer with two storages, this browser and Google Drive, and the same tests for both
3. The page Drive and What you sent read from it. Nobody sees a difference yet
4. One place for all files, after Dinis has chosen a drawing
5. The vault as a third storage, and with it the versions

**What must not happen:** a file that is lost while it moves. It is written at the new place, read back and compared, and only then removed from the old one.

**Done when** somebody finds a file that they made last week without knowing where it is kept, moves it to another place, and nothing was lost.
