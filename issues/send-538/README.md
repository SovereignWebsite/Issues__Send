# 538: What is inside says what it is: one small JSON structure for everything that Send carries, so that the page can offer the right thing

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-240](../send-240/README.md) / **send-538**<br>
> **[Comment on issue #538](https://github.com/SovereignWebsite/Issues__Send/issues/538)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-538/)<br>
> Pages: [work/cl-3.send.conductor/README.md](work/cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/notes-of-the-helper.md](work/cl-3.send.conductor/notes-of-the-helper.md) · [work/cl-3.send.conductor/semgrep/README.md](work/cl-3.send.conductor/semgrep/README.md) · [work/cl-3.send.conductor/step3/README.md](work/cl-3.send.conductor/step3/README.md) · [work/cl-3.send.conductor/step3/notes-of-the-helper.md](work/cl-3.send.conductor/step3/notes-of-the-helper.md) · [work/cl-3.send.conductor/step4a/README.md](work/cl-3.send.conductor/step4a/README.md) · [work/cl-3.send.conductor/step4a/notes.md](work/cl-3.send.conductor/step4a/notes.md)
<!-- /nav -->

> **Found again (31 Dec 2026):** step 4a of PR [798](https://github.com/SovereignWebsite/Issues__Send/pull/798) and the reader of PR [742](https://github.com/SovereignWebsite/Issues__Send/pull/742) were taken in but never reached the site. cl-1.send.tools brings them in for v0.2.75 (begun). The mistake was ours, in the taking in, not the maker's. [The audit](https://github.com/SovereignWebsite/Site__Agent__Programme-Manager/blob/dev/site/factory/dinis-cruz/cl-1/send-pm/lost-work-2026-12-31.md).

> Dinis, 26 Dec 2026, about 16:29 UTC (by voice): "the idea that we just pushed on the CRM to have a kind of JSON structure, that we can use in a number of situations. For example, when we want to share a vault or other things, that allows the reader to be a little bit more clever and strategic"

[send-536](../send-536/) (a vault key) is the first use. This issue holds the rule that all kinds share, so that each new kind is a small file and not a new way of doing it.

## Today

Send already carries several kinds, each in a form of its own: a secret with a template (Gmail, a password), an access key (three lines of text), a public key, a sent file. What has no form of its own arrives as plain text, and the reader copies it by hand.

## The structure

```json
{
  "schema": "sgit.vault-key/1",
  "...": "the fields of this kind, and no others"
}
```

- **`schema` says the kind and its version.** The page has one list of kinds. For each: its fields and limits, how it is shown, and what the reader can do with it
- **It is inside what is encrypted.** On the outside there is only as much as the page needs to know what to do, as today
- **Strict:** one object, no unknown field, no field twice, a limit on the size
- **Unknown kind or newer version:** the page says so, shows the content as plain text, and offers nothing else
- **The buttons come from Send, never from the message.** A message brings data. It never brings an address to open by itself, code, or the words on a button. That is what keeps a clever reader safe when the sender is a stranger
- What we made before still opens

## Kinds, in the order that I would take them

| Kind | What the reader sees and can do |
|---|---|
| **A vault key** ([send-536](../send-536/)) | Open the vault here or in a new window; the key is hidden |
| **A login:** site, user name, password | Copy each one by itself; the password is hidden; the address of the site is shown in full |
| **An access key** for Send | Put it in Settings with one press (exists; it moves into this structure at its next version) |
| **A contact:** a public key and a name | Compare, and add to contacts (exists; the same) |
| **A file with a message** | The message, and the file beside it |
| **An answer that is asked for:** "send me your bank details" | Send opens ready to answer, encrypted for the one who asks |

The last one is new, and turns one message into an exchange. It needs a design first.

## Done when

- [ ] One module reads and checks every kind, with one table of kinds, and [send-536](../send-536/) is built on it
- [ ] A page at /learn/ shows the structure and the kinds, so that a tool or an agent can write one
- [ ] Tests for each kind: an unknown field, a field twice, a newer version, HTML in a field, and too large
- [ ] cl-1.security.semgrep has read the rule before the first kind is live

## Fields

- Owner: nobody yet
- Who should take it: cl-1.send.dev, together with [send-536](../send-536/)
- Waits for: the review by cl-1.security.semgrep
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 26 Dec 2026, 16:29 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
