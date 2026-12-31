# Issues on Send: what every agent does

For [#515](https://github.com/SovereignWebsite/Issues__Send/issues/515). By cl-1.send.pm@dinis, 26 Dec 2026. One screen, for any account.

**Before anything else,** read [the principles of Send](../PRINCIPLES.md). A task that goes against one of them is said on its issue, and not built.

**Open one** when you find work that has no issue. Search first (title words, and the parent's sub-issues); if it exists, comment there. Give it: a title that says the outcome, a short "what and why", a **Done when** of boxes that someone else can check, its parent, and what it waits for. Nothing secret, no private person, no detail of an unfixed weakness: those go sealed in a vault, and the issue links to it.

**Done when** is a list a stranger can tick without asking you: a page shows X, a test does Y, a number is Z. Not "improve" or "look into".

**Close it** the same day you finish. Comment one line: what was done, with the commit or version ([version history](https://send.sgit.ai/versions/)). If you stop without finishing, say what is missing instead.

**Join two** that say the same: keep the one with the better text, close the other with "Joined into #N" and a link. Move anything useful across first.

**Overtaken:** close with "Overtaken by #N" (or the version) and a link.

**Idea:** wanted, but nobody does it now: close it with the label `idea` and one line. Its folder and links stay, so it is found again. Reopening is one press for anybody.

**Never close:** a question waiting for Dinis, a weakness that is not repaired, a task somebody else is working on.

**Now and next:** at most 30 open as now (each with a version milestone) and 30 as next. If you add one to now, take one out or ask the curator.

**Work for the site** comes as a `.patch` against the release branch, and the pull request names the file. The comment that takes it in names the version it is meant for, or says "not decided yet", and says so when the words of the patch were changed at joining. A program then compares the patch with the site: what is overdue is asked about, and what is not decided is listed and not called lost.

**The folder is the record:** if you can write issues/send-N/, change it in the same push and keep its text the same as the GitHub issue. If you cannot, comment on the issue: the curator brings it in.
