# 183: Find where Google Drive breaks: megabytes or gigabytes

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-182](../send-182/README.md) / **send-183**<br>
> **[Comment on issue #183](https://github.com/SovereignWebsite/Issues__Send/issues/183)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-183/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Joined into [send-511](../send-511/).** Where Google Drive breaks for large files is part of finding the best use of Google storage in 511.

Part of [send-182](../send-182/), which tries the whole flow with one small file.

## What to find out

**Megabytes or gigabytes: where does it break?** And what breaks first: Google, the browser, the connection, or the person's patience?

## What Google says

| Limit | Number |
|---|---|
| Largest file | 5 TB |
| Upload in a day, for Workspace users | 750 GB |
| A free account, for everything in it | 15 GB |
| More than 5 MB | Needs an upload in parts, which can carry on after a break for up to a week |
| Download | In parts too, so a recipient can also carry on |

Sources: [uploads](https://developers.google.com/workspace/drive/api/guides/manage-uploads), [limits](https://developers.google.com/workspace/drive/api/guides/limits), [downloads](https://developers.google.com/workspace/drive/api/guides/manage-downloads), read on 22 Dec 2026.

**One thing to watch: it may not stay free for us.** Google's page says that charges for heavy use of the Drive API start on **1 April 2027**. It also names a limit of 1 TiB a day leaving Drive, "not yet enforced". Those count against the app, which is ours, even though the files are not. Find out how many gigabytes a day that allows before it costs anything.

So on paper Google is not the first thing to break. **The browser probably is:** Send reads the whole file into memory today, [send-81](../send-81/).

## Where to start

- Sizes: 1 MB, 5 MB, 50 MB, 500 MB, 2 GB, 5 GB and 10 GB. Stop at the first one that fails, and find out why.
- Try a computer and a phone, with Chrome and Safari. Phones will fail first.
- Encrypt in parts, so that the memory stays the same for any size. Then each part has to be checked, and nobody can leave one out or change the order.
- Break the connection on purpose, let the permission run out in the middle, and fill the Drive.
- Made-up files in a test account only. A 10 GB file does not fit twice in a free account, so clean up after each.

## Done when

- [ ] A table shows, for each size and device: worked or not, how long it took, the most memory used, and what broke
- [ ] The largest size that we can promise is written down, for a phone and for a computer
- [ ] An upload that stops can carry on, and a test proves it
- [ ] The cost to us from April 2027 is worked out for 100, 1,000 and 10,000 files a day

## Not part of this

Large files on the SG/Send service. Those are [send-81](../send-81/) and [send-18](../send-18/). The part of the code that encrypts in pieces should be shared.

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent. A person has to do the signing in
- Waits for: [send-182](../send-182/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
