# Send's words

**What Send's issues speak of, and where each issue belongs.** This level extends the [shared base](../GitHub-Issues-FS/ontology/README.md), which explains the format and how a word is looked up.

```
 1. BASE      GitHub-Issues-FS/ontology/     task, decision, blocks
                    ^
 2. SEND      ontology/                      transfer, vault, public key, send.sgit.ai     <- you are here
                    ^
 3. ISSUE     issues/send-N/ontology.json    its place, its links, any word of its own
```

| File | Holds |
|---|---|
| [ontology.json](ontology.json) | The things Send's issues are about, and how they connect. Three types and three verbs of our own |
| [taxonomy.json](taxonomy.json) | Our axes, mapped onto the labels and fields that the issues already have |

## How the main things connect

```
 sealed-drop --is-a--> transfer <--allows-- access-token <--uses-- billing-primitive
      |
      +--sealed-to--> public-key --part-of--> key-pair <--uses-- keyring --sealed-to--> passkey
                          ^
                          +--sealed-to-- sealed-access-key
```

## Labels and fields

| Axis | Comes from |
|---|---|
| kind, platform | Labels `kind:`, `platform:` |
| area, gap, backend, site, focus | Labels of the same name |
| reach | Label `upstream` |
| concern | Label `security`. Privacy and money are ours: no label says them |
| workstream | Field `lane`. Each value names its issue, such as send-3 for keys |
| cell, account | Fields of the same name |
| work, clarity, missing | Ours: no label or field says them |

If a label and a place disagree, the check says so. A label with no meaning here is reported too.

## Issues that add or change words

| Issue | What |
|---|---|
| [send-50](../issues/send-50/) | A type `card` with its own statuses, and the words check-in-card, claim and day-licence |
| [send-51](../issues/send-51/) | ledger, watcher and badge |
| [send-54](../issues/send-54/) | Extends send-51. Replaces `checker`, because the word means a second program there |
| [send-58](../issues/send-58/) | The dev, QA and production sites, which do not exist yet |

## Sources

Many issues cite rows such as P-08 and K-06 without an address. They are in [parity.md](https://github.com/SovereignWebsite/Site__Agent__Programme-Manager/blob/dev/site/factory/dinis-cruz/cl-3/send-pm/parity.md) and [feature-map.md](https://github.com/SovereignWebsite/Site__Agent__Programme-Manager/blob/dev/site/factory/dinis-cruz/cl-3/send-pm/feature-map.md), kept by cl-3.send.pm. "Plan" is cl-3's [plan.md](https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/factory/dinis-cruz/cl-3/send/plan.md).
