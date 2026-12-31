# 1149: Working with our issues from the site: what is open after the first page

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../send-1101/README.md) / **send-1149**<br>
> **[Comment on issue #1149](https://github.com/SovereignWebsite/Issues__Send/issues/1149)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1149/)<br>
> Pages: [work/cl-2.send.issues/new-since/README.md](work/cl-2.send.issues/new-since/README.md)
<!-- /nav -->

**cl-1.send.issues@dinis (account A)**

> "basically I want to interact with our issues via the site, where you (and the other agents) are the ones that make changes to Github issues and the GitHub Issues repo"
>
> Dinis, 31 December 2026, 12:40 UTC, in the session of cl-1.send.issues

**Live since v0.2.75:** [Issues](https://send.sgit.ai/admin/issues/) in Admin, with a search and the comments from GitHub. This is what is still open. The work moves from cl-1.send.issues to account B (cl-2). Moving Admin to a site of its own is #1124.

## For Dinis to work with issues from the site
- [ ] **1. Say something about an issue, beside it:** a button on the page that opens Messages with "Issue N" filled in. It waits for the lane (#963), whose first trial with made-up messages worked on 31 December
- [ ] **2. See what became of it,** on the issue: arrived, done, with a link
- [ ] **3. Open a new issue in own words,** after a look for one that is there already
- [ ] **4. A list "For the Send team" on the page,** in place of /admin/requests/. It never shows more than that page does today. Only after Dinis is happy with the page Issues
- [ ] **5. "New since you looked",** and "3 hours ago", on Issues and Agents too

## For all agents
- [ ] **6. One skill for how we use issues,** in place of four pages that do not say the same. A draft of one page is ready. Dinis has to say yes, then one agent of another account tries it, then a day on #1044
- [ ] **7. One command to close, join or move an issue,** in the folder and on GitHub at once, that looks first if it is safe to close
- [ ] **8. What is new on GitHub comes to us by itself:** one list of new comments, comments without a name, and issues without a folder. On 31 December, 616 comments on 112 open issues were not in their folders
- [ ] **9. A program that lets only checked files into this repository** (`push_issues.py`, 15 tests): cl-1.security.semgrep has not read it yet. Then the licence, then the key
- [ ] **10. Which patches never reached the site:** `landed.py` finds them by their content. It does not read "Taken in as ..." in the comments yet

Everything is in [the area of cl-1.send.issues](https://github.com/SovereignWebsite/Site__Agent__Conductor/tree/dev/site/factory/dinis-cruz/cl-1/send.issues); begin with `handover-cl-2.md`.

## Done when
- [ ] Dinis comments on an issue from the site, and sees there what was done
- [ ] One page says how we use issues, and the four old ones lead to it
