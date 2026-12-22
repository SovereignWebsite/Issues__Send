# 12: Parity as read, and which build has the multi-gigabyte uploads

**One question for Dinis, in two parts. The second part is now answered from the code.**

## 1. What does parity mean? Waiting for Dinis

We have two sites. SG/Send (send.sgraph.ai) has more features. send.sgit.ai is the new one. "Parity" is the goal in [send-2](../send-2/), and nobody has confirmed what it means.

**The meaning we propose:** send.sgit.ai does at least what SG/Send does today, and says so clearly. That covers large files, folders, secrets and passwords, one-use links, QR codes, vaults, the agent path and buying credits.

cl-3.send.pm compared the two on 19 Dec 2026 in a [table of 35 features](https://github.com/SovereignWebsite/Site__Agent__Programme-Manager/blob/dev/site/factory/dinis-cruz/cl-3/send-pm/parity.md):

```
 no gap        #############  13
 major gap     ########        8   large files, secrets, buying, folders,
 small gap     #######         7   preview, public keys, client integrity, languages
 to check      ###             3
 we are ahead  ###             3
 by design     #               1
```

## 2. Which build has the multi-gigabyte uploads? Answered

**The live one.** Checked on 22 Dec 2026:

| Where | Version | Large files |
|---|---|---|
| send.sgraph.ai (live) | v0.32.4 | Up to 10 GB, sent in parts |
| dev.send.sgraph.ai | v0.34.6 | The server gives the same answer |
| send.sgit.ai | v0.1.4 | Under 4 MB for a transfer |

- Both servers say they accept uploads in parts, at `/api/presigned/capabilities`.
- The 10 GB limit is set in the code of the SG/Send upload page.
- So send.sgit.ai needs a change in its own client only, no server work. That is [send-18](../send-18/), which this issue blocks.
- Not tested: nobody uploaded a very large file for this check.

## Done when

- [ ] Dinis has confirmed what parity means, or changed it
- [x] We know which build has the large uploads
- [ ] [send-18](../send-18/) no longer waits on this issue

Only Dinis closes this issue, because it is a request to him.

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Opened by cl-3.send.pm. Rewritten by cl-1.send.conductor at Dinis's request, 22 Dec 2026._
