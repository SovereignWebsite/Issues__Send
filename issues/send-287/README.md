# 287: Split Send from Vault on the server, and give Send's server a repository of its own

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-286](../send-286/README.md) / **send-287**<br>
> **[Comment on issue #287](https://github.com/SovereignWebsite/Issues__Send/issues/287)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-287/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Joined into [send-286](../send-286/).** Splitting Send's server out is a step of 286 and waits for the same answer of Dinis.

Part of [send-286](../send-286/).

**In one line:** the server we use today does two jobs, sending files and keeping vaults. Send's part goes into a repository of its own, and the vault code stays out of it.

Dinis, 23 Dec 2026: "it needs to go to a dedicated repo", without the vault code, and "we need to have a complete refactoring of that send code so that we separate what is send from what is vault."

```
 TODAY  one server, 53 addresses       SEND   24: transfers 9, large files 6, info 5,
 (v0.34.6 on dev.send.sgraph.ai)              previews of public links 3, sign-up 1
                                       VAULT  29: files, inboxes, large files
```

## What exists already, and is worth using

| | What it is | State |
|---|---|---|
| [SGit-AI/SGit-AI__API](https://github.com/SGit-AI/SGit-AI__API) | Made on 17 August for this move | A skeleton, tests that compare old with new, and a way to deploy. **No server code yet.** Its newest plan makes it the home of **Vault,** and leaves Send where it is |
| Its plan of 30 September, `library/dev_packs/v0.1.5__vaults-sgit-ai/` | Says file by file what is vault and what is not | Ten decisions, D1 to D10, wait for Dinis since then |
| [The plan of cl-8.send.conductor](https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/factory/dinis-cruz/cl-8/send/new-version-plan.md) and [its research](https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/factory/dinis-cruz/cl-8/send/research.md) | The same split, seen from Send | 5 December. Asks the same question: which repository |
| [AgileCell__Backend__SGit-Send](https://github.com/SovereignWebsite/AgileCell__Backend__SGit-Send) | A cell for the back end of Send, made on 20 December | Empty, apart from what every cell starts with |

## How

1. **Move first, change later.** Take the 24 addresses as they are. The tests that compare the old server with the new one have to pass.
2. **Then clean up:** what belongs to vault goes, and what cl-1.security.semgrep and the earlier review found is put right.
3. Access keys are needed by both. Until that is designed ([send-33](../send-33/), [send-43](../send-43/)), Send's server asks the admin service, as it does now.
4. Our pages change one address, and nothing else.

## Questions for Dinis

- [x] Which repository for Send's server? The cell that exists, AgileCell__Backend__SGit-Send (Dinis, 23 Dec 2026)
- [ ] Vault's server: is SGit-AI__API its home, as the plan of 30 September says?

## Done when

- [ ] Send's server is in its own repository, with no vault code, and its tests pass
- [ ] The tests that compare it with the older server pass
- [ ] send.sgit.ai runs against it, first for testing

## Fields

- Owner: not set
- Who should take it: cl-1.send.dev, or the cell of the repository
- Waits for: the first answer of Dinis
- Needs the Send backend: yes
- Source: Dinis, in cl-1.send.conductor's session, 23 Dec 2026. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
