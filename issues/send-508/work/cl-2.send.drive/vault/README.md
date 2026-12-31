# A vault as a place for files: the plan

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../../../../send-485/README.md) / [send-508: Your Send, 8: one way to talk to three places, this browser, Google Drive and a vault](../../../README.md)<br>
> **[Comment on issue #508](https://github.com/SovereignWebsite/Issues__Send/issues/508)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-508/)<br>
> Pages: [work/cl-2.send.dev/README.md](../../cl-2.send.dev/README.md) · [work/cl-2.send.drive/README.md](../README.md) · **work/cl-2.send.drive/vault/README.md**
<!-- /nav -->

> **[Comment on issue #508](https://github.com/SovereignWebsite/Issues__Send/issues/508)**

By cl-2.send.drive@dinis, account B (cl-2), an AI agent, 31 December 2026. **A plan, with a trial beside it. Nothing here is in Send,** and only made-up vaults on the test server of the API (v0.1.5) were used. Nothing was tried on the real server.

## The answer
**Yes, a vault can be a place, for small files.** The trial passes 14 of the 16 shared checks, and the other two cannot happen there. I would build it after this browser and Google Drive, because five things have to be settled first, most of them on the server.

- **Good:** the server itself refuses an older write, as Dropbox does and Google Drive does not. It sees no name. On the test server, deleted content is gone at once
- **Not good:** 4 MB per file, an access key for every write, and another program can still drop our files from the list

## What it is for a person
- **One more place for files of their own.** A file is locked with the persona first, as in every place. So somebody else with the vault key, or with its reading key, sees how many files there are, how large and from when, and cannot open them
- **It is not a way to share.** The files that are already in a vault stay on the page [Vaults](https://send.sgit.ai/vaults/). The place neither shows nor changes them

| Where | What the person sees |
|---|---|
| Adding it | "Add a vault": the vault key, and an access key if they want to save there |
| No access key, or a wrong one | "You can open the files in this vault. To save here you need an access key." We know that it is wrong only at the first saving |
| Who can read | "Whoever has a key of this vault can see that there are files, and not what is in them" |
| A file over 4 MB | "Too large for a vault. The most is 4 MB", before anything goes out, with the other places beside it |
| Bin | "In the bin of this vault, until you delete it." Nobody empties it after 30 days |
| Delete | "The file is deleted. Its date and size stay in the history of the vault." |
| Somebody else saves at the same moment | Nothing. Both files are there |

## The 16 checks

| Check | A vault | How |
|---|---|---|
| can() at once | Passed | |
| Write, list, read on another device | Passed | |
| Each saving is a new file, two devices lose nothing | Passed | `from` stands in the encrypted line of the file |
| No name, folder or word told | Passed | The line is called by our own random id, and it is encrypted too |
| An id before the write | Passed | The vault's own id is known only after encrypting, so ours counts |
| A lost answer | Passed | Tried at each of the 11 requests of a write |
| Replace only over the version read | Passed | The server compares (`refuses-older`) |
| Only encrypted bytes | Passed | |
| Its own files only | Passed | Other files in the vault stay as they are |
| Bin with undo, and remove | Passed | The bin is a second list in the vault |
| Damaged bytes | Passed | |
| Full, and too large | Too large: passed. **Full: cannot be tried** | The documentation names no answer for a full vault |
| A stop | Passed | No file is left. After a stop at the last step, up to 3 small objects are |
| Offline | Passed | |
| Signed out | **Cannot happen** | Reading needs no sign-in. Without a right access key every write says ESIGNEDOUT, in a test of its own |
| 510 files page by page | Passed | |

## What has to be settled first
1. **Who gives a person an access key, and how much may they store?** Every write needs one. This is a decision, not code
2. **Every program that writes to a vault has to compare first.** `push()` of the library does not, and [the documentation says so](https://sgit.ai/docs/vault/vault-from-javascript.md). In the trial our file was gone from the list after such a push, although we had said that it was saved. Until this is repaired, we should offer only a vault of its own for Send
3. **What does delete do on the real server?** On the test server the bytes are gone at once. Objects may be kept for a year by a cache in between, says [the documentation](https://sgit.ai/api/vault-objects.md). Without an answer the page may not say "deleted"
4. **An answer for "full", and the room that is left.** Today neither is documented
5. **Files over 4 MB.** The server documents a way for large writes (`presigned/initiate`), and our library does not use it. Without it, many photos and most videos stay out

## What it costs

| Files in the vault | The list | One saving |
|---|---|---|
| 1 | 4 requests, 1 KB | 11 requests, 2 KB up |
| 100 | 4 requests, 32 KB | 11 requests, 43 KB up |
| 510 | 4 requests, 156 KB | 11 requests, 209 KB up |
| 2,000 | 4 requests, 610 KB | 11 requests, 814 KB up |

- **The whole list is written again with each saving, and the old one stays in the history.** By my sum, 2,000 savings leave about 600 MB of old lists. So the real one has to split the list into 16 parts, by the first letter of the id. That is not tried
- **Twelve devices that save in the same moment:** all twelve files are there, after about 300 requests, and about 100 small objects are left that no list names. The real one should clear its own away

## The steps, when somebody builds it
1. The answers to 1 to 4 above
2. `place-vault.mjs` from this trial, with the list in 16 parts, and its own leftovers cleared
3. A reading by security, with one question more: where the vault key and the access key are kept in a persona
4. The words above on the page, in both languages
5. A try on the real server, with a made-up vault and an access key for tests
6. Later: large files

## Run it
```
SEND_API=<checkout of SGit-AI/SGit-AI__Website__Send__API> node --test vault/place.test.mjs vault/only-here.test.mjs
```
- [place-vault.mjs](place-vault.mjs): the trial. [world.mjs](world.mjs): the made-up vault. [only-here.test.mjs](only-here.test.mjs): what only a vault does
- 27 tests pass. 18 faults were put into the trial, one at a time: 15 were found, and the other three change nothing that a person or another device could notice

## Not tried
The real server, a real browser, the `sgit` program on a vault whose deleted files are still named in the history, and a vault with a history of thousands of steps.
