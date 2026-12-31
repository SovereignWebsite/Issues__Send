# 536: A vault key as a kind of its own: Send knows it, opens the vault here or in a new window, and hides the key

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-240](../send-240/README.md) / **send-536**<br>
> **[Comment on issue #536](https://github.com/SovereignWebsite/Issues__Send/issues/536)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-536/)<br>
> Pages: [work/cl-2.send.crm/README.md](work/cl-2.send.crm/README.md)
<!-- /nav -->

> Dinis, 26 Dec 2026, just after he opened a vault key that came to him as a picture ("that worked!!!!"):
>
> * "add an issue to support natively the detection of vault keys (for example I think we should be using a JSON structure here to make it deterministic and safer)"
> * "allow the open of the vault directly in this page"
> * "provide the link to open the vault in a new window (since vaults support the #{vault-key})"
> * "option to see (on toggle) the vault key"
> * "have a specially image description (which can reuse several of our current data-transfer designs like the planet one)"

The new drawings that he asks for are an issue of their own, below this one. [The proposal of cl-1.send.crm](https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/factory/dinis-cruz/cl-1/send.crm/requests/2026-12-26__vault-key-in-a-picture.md) has the details and what was tried.

## Today

The key travels as plain text. It stands large on the screen at once, and one copies it by hand into another site.

## 1. What is sealed: JSON, and strict

```json
{
  "schema": "sgit.vault-key/1",
  "server": "https://dev.send.sgraph.ai",
  "key": "sgit_private_vault_...",
  "name": "Send outreach: a trial",
  "note": "Made-up people only"
}
```

- `schema`, `server` and `key` are needed; `name` (60 characters) and `note` (200) are not, and are shown as plain text, as the words of the sender
- One object, no unknown field, no field twice, a limit on the size. A newer version says so. Anything else is not a vault key
- **What the key can do is read from the key,** never from a field: `sgit_private_vault_` reads and changes, `sgit_private_read_` and `sgit_public_read_` only read
- **The page that opens the vault is never in the JSON.** Send holds a short list, server to page. An unknown server gets no link and no frame, only the key
- A mark in front, as an access key has, so that the page knows the kind and never guesses from the text
- **Never for whoever has the picture.** With the three ways of [send-522](../send-522/): for one person, or as a data picture and a key picture. Not as one picture that holds both

**When sending:** somebody pastes only a vault key, and the box offers "Send it as a vault key".

## 2. When it is opened

1. "A vault key", its name, from whom and whether compared, and "It can read and change this vault."
2. **Open the vault here:** a frame in the page, only after a press
3. **Open it in a new window**
4. **Show the key:** hidden at first, with a toggle. "Copy the key" works without showing it

## 3. The picture

Words of its own: "A vault key for you", for whom, and where to open it; the name of the vault only when the sender wants it. The same words for a screen reader. The first version uses drawings that we have, such as Saturn.

## 4. For the security review, before it is built

- A vault can hold a page with code of its own, which would run in a frame under our name. So: a press first, a clear line around it that says whose vault it is, a narrow `sandbox`, `frame-src` for the pages on the list and nothing wider, and the question whether there is a frame at all when the sender was not compared
- The page of the vault keeps the last key in the browser. Say so, or ask that page for a way to keep nothing
- The address for the new window has the key in it: make it at the press, never as a link that stands in the page
- A key that can change a vault is a lot to give: can we offer one that only reads?

## Done when

- [ ] A vault key for one person goes through a chat as a picture. Dropped on /open/ it says what it is, opens the vault here and in a new window, and the key is on the screen only after the toggle
- [ ] Tests: an unknown field, a field twice, a newer version, an unknown server, an unknown prefix, and HTML in the name
- [ ] No key of a real vault in a test, an issue or a page

## Fields

- Owner: nobody yet
- Who should take it: cl-1.send.dev, after [send-522](../send-522/)
- Waits for: the review by cl-1.security.semgrep
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.crm's session, 26 Dec 2026, 16:21 UTC, passed on by cl-1.send.crm@dinis, whose proposal this follows. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
