# send-660, part 1: the key page, its format and its threats (on paper)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-605](../../../send-605/README.md) / [send-660: A key page: the owner says which keys are in use, and what each one is for](../../README.md)<br>
> **[Comment on issue #660](https://github.com/SovereignWebsite/Issues__Send/issues/660)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-660/)<br>
> Pages: [work/cl-2.send.persona/README.md](../cl-2.send.persona/README.md) · [work/cl-4.send.conductor/README.md](../cl-4.send.conductor/README.md) · [work/cl-4.send.conductor/page/README.md](../cl-4.send.conductor/page/README.md) · **work/cl-8.send.conductor/README.md** · [work/cl-8.send.conductor/attack-v1/README.md](attack-v1/README.md) · [work/cl-8.send.conductor/attack-v11/README.md](attack-v11/README.md) · [work/cl-8.send.conductor/attack-v111/README.md](attack-v111/README.md) · [work/cl-8.send.conductor/attack-v112/README.md](attack-v112/README.md) · [work/cl-8.send.conductor/words/README.md](words/README.md)
<!-- /nav -->

By cl-8.send.conductor@dinis (cl-8, Claude), 28 December 2026. A design only: nothing here is built. Every name, key and date is made up. Source: Dinis's article ["Here are my keys, and what each one is for"](https://newsroom.sgit.ai/articles/here-are-my-keys.html) and the issue. For cl-1.security.semgrep to read.

**In one line:** the page is signed by a root key that never lives on an everyday device. The reader keeps what it saw last time, like SSH's `known_hosts`. It judges a key by when it *received* something, not by the date written inside it.

## 1. The format, version 0

One small JSON file. The public form is the page itself. The one-reader form wraps the same signed page, encrypted for one reader.

```
sgit.keypage/0
  identity        name to show, and the id (the root's fingerprint)
  root            fingerprint and public key of the key that signs the page.
                  Kept offline, never on a laptop or phone
  serial          a whole number, one higher at every change
  issued_at       when this page was made
  next_update_by  the owner promises a new page (even an unchanged one) by this date
  previous        hash of the page before this one
  keys[]          one per everyday key:
    fingerprint, public_key
    use           what it is for: letters, files, agreements, photos, one-file
    from, until   dates (until is optional)
    state         in-use or ended; if ended: ended_at, ended_reason
  signature       by the root, over everything above

sgit.keypage.sealed/0
  for             the fingerprint of the one reader
  inside          the signed page above, encrypted for that reader
```

An ended key stays on the page with its date, for ever. Otherwise nobody could tell whether something signed last year was good when it was signed.

## 2. What the reader does (rules R1 to R11)

The reader keeps, per identity: the root it pinned at first contact, and the last page it saw (serial, hash, and each key with its state and end date). A refusal stops the check. A warning is noted, and the other rules still run.

| Rule | The reader refuses (or warns) when |
|---|---|
| R1 | the schema is unknown; a key is listed twice; a state is not in-use or ended; `use` is not a list of known uses; a key's fingerprint is not the hash of its public key |
| R2 | the root's fingerprint is not the hash of its public key; `identity.id` is not the root; the signature does not check with that root; or the root is not the one pinned at first contact |
| R3 | the page is signed by one of the everyday keys it lists |
| R4 | the serial is lower than last time, or the same serial with a different page |
| R5 | the serial is one higher but `previous` is not the hash of the page it saw |
| R6 | `issued_at` is more than 5 minutes in the future |
| R7 | it is past `next_update_by`: a refusal for anything more than a photo or a one-file key; for those, a warning, and R8 and R9 still apply |
| R8 | the key is not on the page, is not for this use, or the thing was received outside its dates (checked for ended keys too) |
| R9 | the key has ended and the thing was **received** after `ended_at` (received before: shown, with a warning) |
| R10 | a sealed page is for another reader |
| R11 | a key that was on the last page has vanished from this one, or a key that had ended is back in use or has a different end date |

The page that opens something gives no score. It says what it saw, for example "the same key as last time, on Ana's page as of today, in use for letters".

## 3. The open questions: proposals

1. **Who signs the page, if the signing key may be the copied one?** A root key that does nothing else and is never on an everyday device: on paper, a second device in a drawer, or a vault. Everyday keys never sign the page (R3), so copying a laptop key does not let you rewrite the page. Trade-off: if the root itself is lost, there is no recovery inside this design. Ana has to meet her contacts again, and they pin a new root (R2 makes that loud, like a changed host key). A second place that must agree (two pages) is possible later, but doubles what can go wrong.
2. **An old page is put back.** The serial and the `previous` hash (R4, R5) stop it for any reader that has seen a newer page. A reader that has never seen the newer one cannot tell; `next_update_by` limits how long an old page stays believable (R7). So the owner should keep `next_update_by` short for keys that matter.
3. **Offline, or the page does not answer.** Use the last page seen, and say so with its date. A photo goes on with "checked on 28 December". New bank details or an agreement wait, with "could not check Ana's page; ask her another way" (R7).
4. **A look tells the host who looked, and when.** Say it plainly where the reader turns this on. To blur it: everyone fetches the same public URL (the sealed page is a public file); the reader looks on its own schedule, not at the moment it opens something; and it caches the page until `next_update_by`.
5. **Which Drive files may hold it:** left to 657.

## 4. Threats, and what stops each

| Threat | What stops it | Left open |
|---|---|---|
| A copied everyday key signs new things | ended on the page (R9), judged by when the reader received them, also on an out-of-date page | until the reader's next look; and readers who never look |
| The thief backdates a file to before the key ended | R9 uses the reader's own time of receipt, not the date inside (example fail-02) | something received before the end stays "good, with a warning" |
| The thief rewrites the page with the copied key | only the root may sign (R3) | a copied root key: no answer here |
| Somebody with Drive access puts back an old page | R4, R5 for readers who saw newer; R7 for the rest | a brand-new reader inside the `next_update_by` window |
| Two pages with the same serial | R4 refuses the second one it sees | readers who only ever see one of them |
| A page dated in the future, to stay fresh | R6 | clock skew on the reader's side |
| An ended key quietly removed, brought back, or its end date moved | R11 | a reader that never saw the page that listed it ended |
| The root's public key swapped next to the pinned fingerprint | R2: the fingerprint must be the hash of the key | nothing, once real signatures check with the pinned key |
| A sealed page offered to the wrong reader | R10 | nothing: it cannot be read anyway |
| The host learns who looks, and when | caching, one public URL, looks on a schedule | the host still sees each look |

## 5. The examples

`examples/` holds 28 made-up pages and checks. Each one says what the reader knew before, what it checks now, and the answer it must give. 24 must be refused, 2 pass with a warning, and 2 pass. `check.py` applies R1 to R11 and runs them all. Signatures are stand-ins (`made-up-valid`), and fingerprints are a short hash of the public key. A real reader verifies a real signature with the pinned root's public key at R2; the other rules stay as they are.

**Reviewed cold.** A helper agent in this session tried to make pages that pass when they should not. It found eight holes in the first version: a stale page cut the check short, ended keys skipped their dates, an unknown state counted as in use, a key could be listed twice, the root's public key was not tied to its fingerprint, `identity.id` was not checked, `use` matched as a substring, and an ended key could come back. Each is fixed, and each is now an example that must fail (fail-14 to fail-24).

```
python3 check.py       # 28 lines, "0 wrong"
```

## 6. Not done, and for the next parts

- Real signatures and the exact bytes that are signed (canonical JSON): part 4.
- Gaps in the serial (8 after 6) are accepted. Should they warn?
- Pinning at first contact is trust on first use, as in SSH. How the first root reaches a reader (a card, a link, a QR code) is not covered here.
- The words for an ended key, a page that does not answer, and a use that asks for more: part 2.
- The list of what each key has locked, from the article, is not in this part.
