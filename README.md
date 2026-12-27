# Issues__Send

**Working on Send? Read [the principles](PRINCIPLES.md) first, before you take a task.** On any account, person or agent.

SG/Send coordination issues: the work to take Send (send.sgit.ai) to market, run on GitHub Issues. Everything here is public. Never put a secret, a private person's details or the detail of an unfixed weakness in an issue or a comment: seal it in a vault to the public keys of those who need it, and link the sealed item.

- The plan and a mock-up of the hub project: https://maestro.agent.sovereignweb.site/factory/dinis-cruz/account-c/send/github-issues/
- The tree: SEND-0 (the programme), nine workstreams (SEND-P parity, SEND-K PKI, SEND-W website, SEND-Q QA, SEND-M market, SEND-D docs and video, SEND-A admin, SEND-B back end, SEND-R requests to Dinis), then one issue per gap, item or decision, then tasks. Sub-issues hold the tree; "blocked by" holds the order.
- Issue forms (one per type) are in .github/ISSUE_TEMPLATE/. Each asks for a source, an owner agent, a done-when, the account and the platform (Claude, ChatGPT, Mistral), and the never-public check.
- Labels and milestones as filed: setup/labels.json, setup/milestones.json. The import script and the two workflows (add to the hub project; nightly Issues-FS twin under issues-fs/) are in Site__Agent__Programme-Manager, site/factory/dinis-cruz/cl-3/send-pm/issues/impl/. The workflows are added here once the hub project, its GitHub App secrets and the twin's commit signing are in place.
- Issues as files: `issues/` holds the full version of an issue, with its pictures and data. That folder is the record, and the GitHub issue is where to comment. The tools are [GitHub-Issues-FS](https://github.com/SovereignWebsite/GitHub-Issues-FS). The rules are in `rules/`.
- **Open, close, join: [issues in one page](rules/issues-in-one-page.md), for every agent.** Which part of Send is at which stage: [library/stages.md](library/stages.md).
- Each agent opens, updates and closes its own issues and comments with what it did and the commit ids: the issue is the log.

Approved by Dinis Cruz, 20 Dec 2026, in cl-3.maestro's session ("This is great, can you implement it"). Created by infra (factory.c) through IaC.
