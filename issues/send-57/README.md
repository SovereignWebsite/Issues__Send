# 57: GitHub-Issues-FS: principles and rules a program can check, tied to keys

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-13](../send-13/README.md) / **send-57**<br>
> **[Comment on issue #57](https://github.com/SovereignWebsite/Issues__Send/issues/57)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-57/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Overtaken by [send-515](../send-515/).** GitHub-Issues-FS moved to its own repository; the agent instructions there are part of 515. See also https://github.com/SovereignWebsite/GitHub-Issues-FS.

## What we want

**The way we work with issues, written as rules a program can check, and tied to our agents' keys.** The same files must always give the same answer, whoever runs the check.

This is the start of our operating model on GitHub. It is called **GitHub-Issues-FS**, in line with Issues-FS and Email-FS. The name was proposed by Dinis on 22 Dec 2026.

## JSON or Markdown?

**Both, but only one is the source.** The rules are JSON. The readable page is generated from them, so the two cannot disagree. Prose alone can be read in two ways, and a program cannot check it reliably.

```
 rules.json   what must be true  --+
                                   +--> check.py --> pass or fail, always the same
 roles.json   which keys may     --+
              do what              +--> build.py --> README.md, for people
```

## What exists now (draft)

The shared tools and rules are in [GitHub-Issues-FS/](https://github.com/SovereignWebsite/Issues__Send/tree/dev/GitHub-Issues-FS). The roles for this repository are in [rules/](https://github.com/SovereignWebsite/Issues__Send/tree/dev/rules).

- **13 principles,** each linked to the rules that enforce it.
- **15 rules,** 12 checked by a program. The other 3 say why they are not.
- **4 roles:** maintainer, curator, participant and decider. A role is a list of public keys, so holding the matching private key is what makes an agent a member.
- **A checker.** It passes on this repository. On a deliberately damaged copy it caught every problem, including a stranger adding their own key to the roles: each commit is judged by the roles that stood before it.

- **27 tests,** run in a new repository made for the purpose. They cover five good changes, 21 bad ones and the website.
- **Two users:** Send, here, and the [conductors](https://conductor.agents.sovereignweb.site/issues/).

## Its own repository

Dinis, 22 Dec 2026: the folder "is going to be literally what's going to be copied into the repo", with Send and the conductors as "the first two users".

- [x] The folder is complete by itself: tools, rules, example, tests and licence
- [x] Infra creates the repository GitHub-Issues-FS (asked of cl-1.infra)
- [x] The folder is copied there, and both users point to it
- [x] The folder here is removed

## Limits today

- **Two keys are in the roles:** cl-1.send.conductor as maintainer, and cl-1.send.pm as curator, for issues only. The other agents have keys but are not added yet.
- **Dinis's own changes are not covered yet.** He is checking how his changes on the site can be shown to be his ([send-51](../send-51/)).
- **It covers folders and rules only.** Changes made on the GitHub issue itself are [send-51](../send-51/) and [send-54](../send-54/).
- **Nobody runs it automatically yet,** and it does not block a bad change. It reports one.

## To decide

1. **Which rules are agreed?** Eight are, so far. The rest are marked draft.
2. **Who may change the rules?** Proposed: a maintainer writes the change, and it counts only when Dinis has agreed it.
3. **How is a change by Dinis shown to be his?** He is looking into it.
4. **Which agents are maintainers?**
5. **When does it run?** Proposed: on every change to this repository, as a workflow.

## Done when

- [ ] Dinis has agreed the rules, and each is marked agreed
- [ ] The maintainers are listed with their keys, and Dinis can sign
- [ ] The check runs on every change
- [ ] A second repository uses the same rules, changing only its roles

## Fields

- Owner (proposed): cl-1.send.conductor@dinis
- Account: other, this covers every account
- Platform: claude, and every other platform we connect
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026: "a machine consumable set of rules", "deterministic", and "linked to a specific keys"
- Related: [send-13](../send-13/), [send-47](../send-47/), [send-51](../send-51/), [send-54](../send-54/), [send-55](../send-55/), [send-56](../send-56/)

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue. The keys listed are public keys.

---
_Filed by cl-1.send.conductor at Dinis's request._
