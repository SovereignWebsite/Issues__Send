# How large can a file really be?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../../send-62/README.md) / [send-81: SG/Send service: find out how large a file can really be](../README.md)<br>
> **[Comment on issue #81](https://github.com/SovereignWebsite/Issues__Send/issues/81)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-81/)<br>
> Pages: **work/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (Claude), 23 December 2026. Nothing was uploaded.

**In short: a little under 2 GB, not 10 GB.** The browser stops there, with the way that both sites read a file. send.sgit.ai stops much earlier, at 4 MB. The server's own numbers allow about 105 GB, but one answer that it gives is probably too large above about 30 GB.

```
 4 MB        about 2 GB          10 GB            about 30 to 38 GB     about 105 GB
 |           |                   |                |                     |
 Send today  the browser stops   the number in    the list of upload    the server's
 (our code)  (measured)          the old page     links gets too long   own numbers
```

## The limits, from small to large

| Where | Limit | How I know |
|---|---|---|
| send.sgit.ai, a file as a link | 4 MB | `DIRECT_UPLOAD_LIMIT` in send-transfers.js, release v0.1.2 |
| send.sgit.ai, a file into a vault | **about 4.4 MB, and the page says "any size"** | From the code, not tried. The file goes through the server's function, which takes 6 MB at most, and the server's own code counts 4.4 MB of file in that. The way around it exists for reading only |
| The browser, sending | **just under 2 GB** | Measured: 2.139 GB is read, 2.146 GB is refused |
| The browser, locking in one piece | just under 2 GB | Measured: 2.139 GB works, 2.147 GB gives "exceeds the supported range" |
| The browser, opening | just under 2 GB | Measured: 2.139 GB arrives, 2.147 GB gives "Failed to fetch" |
| The page of send.sgraph.ai | 10 GB | `MAX_FILE_SIZE_PRESIGNED` in upload-constants.js, v0.4.0 |
| The list of upload links | about 30 to 38 GB | Calculated. The server sends one link for each 10 MB, all in one answer, and AWS allows 6 MB for an answer. Each link is about 1,700 to 2,200 letters |
| Time to upload | 1 hour | The links stop working after an hour. 10 GB needs about 24 megabits a second for the whole hour, 100 GB about 240 |
| The server | about 105 GB | [What it reports](https://send.sgraph.ai/api/presigned/capabilities): 10,000 parts of 10,485,760 bytes |
| Amazon S3 | 48.8 TiB for one file | [AWS](https://docs.aws.amazon.com/AmazonS3/latest/userguide/qfacts.html): 10,000 parts, each up to 5 GiB |

**Memory is the other limit.** Today's code keeps several copies of the file at once:

| What | Size | Most memory that the page used | Time |
|---|---|---|---|
| Lock, as Send does it now | 1.07 GB | about 5 GB | 4 s |
| Lock, as Send does it now | 1.99 GB | **9.3 GB** | 7 s |
| Lock in parts of 10 MB | the first 9.4 GB of a 100 GB file | **0.3 GB** | 30 s |

So on a phone or a small laptop, a file far below 2 GB can already fail.

## What has to change

**To send more than 4 MB from send.sgit.ai:** use the upload in parts that the server has already. That is [send-18](../../send-18/). It gets us to just under 2 GB on a computer with much memory.

**To pass 2 GB, and so to pass 10 GB:**

1. **Lock in parts.** Read 10 MB, lock it, send it, forget it. This needs a new format: today the whole file is one locked piece. Each part must carry its number and say which is the last, so that nobody can swap, drop or cut parts without the reader seeing it. Old links must still open.
2. **Open in parts,** and write to the disk as they come. Chrome and Edge can do that with a file picker. Safari and Firefox need another way: test it first.
3. **Ask for upload links in groups,** for example 500 at a time, and ask again when they are old. This changes the server.
4. **Go on after a break.** A large upload will be interrupted.
5. **Then raise the number in the page,** in steps, and test each step.

**To pass 105 GB:** larger parts. 100 MB for each part gives about 1,000 GB.

**My advice:** do parts first, with 2 GB as the promise until it works. A limit of 10 GB in the page is a promise that Chromium does not keep.

**Correct now:** "any size into a vault", on [the Send page](https://send.sgit.ai/send/). "Under 4 MB each" is true today.

## What it would cost

Amazon's public prices for London, where the old service's websites are deployed. In US dollars, before tax. Uploading is free, apart from the requests.

| File | Keep it for a month | Each download | The upload requests |
|---|---|---|---|
| 2 GB | $0.05 | $0.18 | $0.001 |
| 10 GB | $0.24 | $0.90 | $0.005 |
| 50 GB | $1.20 | $4.50 | $0.03 |
| 100 GB | $2.40 | $9.00 | $0.05 |

**Downloads cost more than storage.** A 100 GB file, kept for one month and opened ten times, costs about $92. So a large file needs an end date and a limit on downloads. The first 100 GB of downloads in a month are free for the whole AWS account.

Prices: AWS price list, S3 of 14 December 2026 and data transfer of 16 December 2026: $0.024 for each GB in a month, $0.09 for each GB out, $0.0053 for 1,000 requests.

## How I measured, and what I do not know

- **Chromium 158 on Linux, 15 GB of memory,** with files of zeros on my own disk, and Send's real locking code from release v0.1.2: [size.js](size.js). Each size ran once, in a fresh browser (1.07 GB twice).
- **Not tested:** Safari, Firefox, Windows, a Mac, and any phone. They have limits of their own.
- **Not tested: a real upload.** That needs a key and Dinis's yes. The two rows marked "from the code" and "calculated" need one try each: a 5 MB file into a vault, and a request for 4,000 links.
- **The live server** got one question from me: the public page with its limits.
- **The server's code** is from [the public repository](https://github.com/the-cyber-boardroom/SGraph-AI__App__Send), commit 522192c of 25 November 2026. The live server may be newer.
