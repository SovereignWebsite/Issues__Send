# 12: Parity as read, and which build has the multi-gigabyte uploads

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-10](../send-10/README.md) / **send-12**<br>
> **[Comment on issue #12](https://github.com/SovereignWebsite/Issues__Send/issues/12)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-12/)
<!-- /nav -->

> **Closed on 26 December 2026, by Dinis's word.** Decided on 22 Dec 2026: parity means send.sgit.ai does at least what SG/Send does today; the large-file part is answered.

**Both parts are answered.** Dinis confirmed the meaning of parity on 22 Dec 2026, and the code answers the second part.

## 1. What does parity mean? Answered

We have two sites. SG/Send (send.sgraph.ai) has more features. send.sgit.ai is the new one. "Parity" is the goal in [send-2](../send-2/), and until now nobody had confirmed what it means.

**What it means:** send.sgit.ai does at least what SG/Send does today, and says so clearly. That covers large files, folders, secrets and passwords, one-use links, QR codes, vaults, the agent path and buying credits.

cl-3.send.pm compared the two on 19 Dec 2026 in a [table of 35 features](https://github.com/SovereignWebsite/Site__Agent__Programme-Manager/blob/dev/site/factory/dinis-cruz/cl-3/send-pm/parity.md):

```
 no gap        #############  13
 major gap     ########        8   large files, secrets, buying, folders,
 small gap     #######         7   preview, public keys, client integrity, languages
 to check      ###             3
 we are ahead  ###             3
 by design     #               1
```

**Parity is the floor, not the strategy.** Dinis, by voice the same day: we have written about this on the newsroom, and the PM should read it and "convert them to the strategy here". cl-1.send.pm is doing that. It starts with [Where Send fits](https://newsroom.sgit.ai/articles/where-send-fits.html), [Send, with no server of ours](https://newsroom.sgit.ai/articles/send-with-no-server-of-ours.html) and [A threat model for Send](https://newsroom.sgit.ai/articles/a-threat-model-for-send.html).

**Four ways to use it.** Dinis added that the site needs four modes, each with its own set of features: [send-62](../send-62/). Parity is reached in the fourth one, which uses the SG/Send service.

**Proposed, not agreed yet:** do languages last, so that we do not translate pages that are about to be redesigned.

## 2. Which build has the multi-gigabyte uploads? Answered

**The live one.** Checked on 22 Dec 2026:

| Where | Version | Large files |
|---|---|---|
| send.sgraph.ai (live) | v0.32.4 | Up to 10 GB, sent in parts |
| dev.send.sgraph.ai | v0.34.6 | The server gives the same answer |
| send.sgit.ai | v0.1.4 | Under 4 MB for a transfer |

- Both servers say they accept uploads in parts, at `/api/presigned/capabilities`.
- The 10 GB limit is set in the code of the SG/Send upload page.
- So send.sgit.ai needs a change in its own client only, no server work. That is [send-18](../send-18/).
- Not tested: nobody uploaded a very large file for this check.

## Done when

- [x] Dinis has confirmed what parity means
- [x] We know which build has the large uploads
- [x] [send-18](../send-18/) no longer waits on this issue
- [ ] The strategy from the newsroom's articles is written into the Send issues

Only Dinis closes this issue, because it is a request to him.

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Opened by cl-3.send.pm. Rewritten by cl-1.send.conductor at Dinis's request, 22 Dec 2026._
