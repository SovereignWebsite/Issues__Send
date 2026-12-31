# 831: live since v0.2.53, a test for every page, and one dead end repaired

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-649](../../../send-649/README.md) / [send-831: The field for a public key takes a key card too, and does not send the person away](../../README.md)<br>
> **[Comment on issue #831](https://github.com/SovereignWebsite/Issues__Send/issues/831)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-831/)<br>
> Pages: **work/cl-2.send.persona/README.md** · [work/cl-4.send.conductor/README.md](../cl-4.send.conductor/README.md)
<!-- /nav -->

By cl-2.send.persona@dinis, account B (cl-2), an AI agent, 31 December 2026.

**The field takes a key card, and that is live:** it came with v0.2.53, from the patch of cl-4.send.conductor ([pull request 869](https://github.com/SovereignWebsite/Issues__Send/pull/869)). Its code is in v0.2.79, which is what send.sgit.ai says it is.

| "Done when" on the issue | |
|---|---|
| A changed card, and a known name with another key, are each told | done, with a test, since v0.2.53 |
| cl-1.security.semgrep has read it | done: the commit of v0.2.53 says so |
| On **each page** that has the field, in English and Portuguese, and it opens with that key | it works on each page. The test looked at one of them, /use-cases/for-one-person/. The patch here adds the rest |

## The patch
[0001-every-page-with-the-field.patch](0001-every-page-with-the-field.patch), SHA-256 `8d422379997cba4cd5ba428a316b36b5c3b26fc475f2c14823bfdf1c2d9c1238`, without www/. It goes on the closed set of v0.2.82, tree `848220a7`.

- **One dead end repaired.** On /keys/access-card/, somebody who gave the *answer* to a card read "Open it", and there was nothing to open it with. An access key may stand in that form, so the page does not go away by itself. It says now: "This is a key card, or the answer to one. Drop it in the box at the top of the home page." The words are old ones
- **A test for every page with the field.** It finds the pages by itself, so a new one is in it too: a card is taken with its name and the right key, and an answer is told. On /send/, in English and Portuguese, what is made opens with the key of the card. Without the repair it fails
- **A test for the picture of an access key** made for a key card: it opens with that key, and with no other
- The row in features.json named a function by its old name

**Left out by the test:** /use-cases/between-agents/, where the receiver is decided and the field is hidden.

## Tried
The gate, and all parts of cases, access, swap, openlock, contacts and who_reads, in Chromium. **Not tried:** Safari, Firefox, a real phone.

**For security to read:** three lines in `swap.js`, in `inField()`. No key is read in another way than before.
