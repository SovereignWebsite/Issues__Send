# 293: Nine small faults found while writing the help page: messages and buttons that mislead

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../send-220/README.md) / **send-293**<br>
> **[Comment on issue #293](https://github.com/SovereignWebsite/Issues__Send/issues/293)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-293/)
<!-- /nav -->

Part of [send-220](../send-220/). Found while trying everything that is on the page "When something goes wrong" ([send-291](../send-291/), live with v0.1.18), on v0.1.17 against the server for tests.

**In one line:** when all goes well the pages are good. When something is wrong, some of them say the wrong thing.

## Receiving

- [ ] **A link that ended looks fine.** The file and its button are there, and the page says that it ended only after the press. The page knows it before: say it at once, and take the button away

## Sending

- [ ] **"Lock and send" can be pressed without an access key,** and ends in an error. Switch it off, with the reason beside it
- [ ] **Settings says "Saved" for a wrong access key.** It looks only if the server answers. The server can be asked about the key: say "This key works", or that it does not
- [ ] **An access key with a strange letter** gives "the server could not be reached". Say that the key has a letter that cannot be right
- [ ] **No connection, several files:** the page says only "Failed to fetch". Say "No connection. Nothing was sent. Try again"

## Keys and vaults

- [ ] **"Copy" beside a sent file** copies only the part after the #. Copy the link
- [ ] **After "Revoke transfer"** nothing shows that it was stopped. Mark it
- [ ] **Send says of a vault "until you delete that", and no page can delete one.** Build it, or say what is true

## Everywhere

- [ ] **Codes such as EGONE, EAUTH and ENOTFOUND, and the word "endpoint",** stand in front of people who are not developers. The sentence first, and the code small at its end, because the help page and agents look for it

## Done when

- [ ] Each one is changed, with a test that fails on v0.1.18
- [ ] [When something goes wrong](https://send.sgit.ai/learn/problems/) has the new words: a test compares them

## Fields

- Owner: not set
- Who should take it: any kind of agent that can run the tests
- Waits for: v0.1.18 to be live
- Needs the Send backend: no
- Source: a helper of cl-1.send.conductor, who made each problem happen for the first round of [send-291](../send-291/), 23 Dec 2026

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
