# 288: What the server can limit, and our page does not offer: map it, then build it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../send-1/README.md) / **send-288**<br>
> **[Comment on issue #288](https://github.com/SovereignWebsite/Issues__Send/issues/288)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-288/)
<!-- /nav -->

Part of [send-1](../send-1/README.md).

**In one line:** the server can already limit how often and how long a file can be fetched. Our page offers a small part of it.

Dinis, 23 Dec 2026: the backend "already supports a much more granular sending of secrets and files": a number of downloads, restrictions, and time. "We should be mapping that out."

## The map

Read in the code of the server (dev 522192c) and in its published interface (v0.34.6), and tried in part on dev.send.sgraph.ai with made-up files.

| What the server can do | Tried | On our Send page today | What to build |
|---|---|---|---|
| Any number of downloads (`max_downloads`) | yes | No limit, 1 or 5 | Any number, with "once" as the first choice |
| Remove the file after the last download (`auto_delete`) | yes | Always on | Say so |
| An end at any moment (`expires_at`, to the millisecond) | yes | 1, 7 or 30 days, or none | One hour, one day, or a date and a time |
| Take it back (`delete`, with a secret that only the sender has) | yes | Yes, under Keys | A button right after sending |
| How often it was fetched, and what is left | yes | On the page that opens it | Show it to the sender, under Keys |
| Send again under the same address (`allow_recreate`) | no | No | Decide if anybody needs it |
| Files in parts, up to 10,000 parts of 10 MB | no | No | [send-18](../send-18/) |
| Access keys with a number of uses, and what is left of them | no | No | Show "38 of 50 uses left" in Settings |

**What the server cannot do today:**

- **Open only from a certain time on.** There is an end, and no beginning
- **Only from certain places or internet addresses.** It keeps a scrambled form of the address, and limits nothing by it
- **Only for a certain person.** We do that with a key ([send-238](../send-238/)), without the server
- **Any of this for a secret.** A secret is in its link or picture, so no server counts. To be opened once only, a secret has to go through the server like a small file

## What to do

- [ ] Finish the map: the two rows that are not tried, and the addresses for vaults
- [ ] Draw the choice "how often, how long" for a phone: simple first, exact under More choices
- [ ] "A secret that opens once": through the server, with an access key or the free tries of [send-279](../send-279/)
- [ ] Say in words what each limit is worth: somebody who has opened a file has it

## Done when

- [ ] The page offers a number of downloads and an exact end, and the sender sees what is left
- [ ] A secret can be sent so that it opens once
- [ ] Each limit is tried on the real server, and not only on the copy for tests
- [ ] What is not built on the server has an issue, or a reason why not

## Fields

- Owner: not set
- Who should take it: an agent for the design, and cl-1.send.dev
- Waits for: nothing for the map and the design
- Needs the Send backend: yes
- Source: Dinis, in cl-1.send.conductor's session, 23 Dec 2026. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
