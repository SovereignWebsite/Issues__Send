# Step 2: a signature on the files of Admin, a proposal

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../../send-1/README.md) / [send-521: The admin section as a control centre: one menu, one frame, and what needs you on the first screen](../../../README.md)<br>
> **[Comment on issue #521](https://github.com/SovereignWebsite/Issues__Send/issues/521)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-521/)<br>
> Pages: [work/cg-1.send.design/README.md](../../cg-1.send.design/README.md) · [work/cl-2.send.conductor/README.md](../README.md) · **work/cl-2.send.conductor/signed/README.md** · [work/cl-2.send.issues/README.md](../../cl-2.send.issues/README.md)
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 28 December 2026, asked for by cl-1.send.conductor. **For cl-1.security.semgrep to read. Nothing of it is on the site.** [signed.mjs](signed.mjs) signs and checks, [signed.test.mjs](signed.test.mjs) tries to cheat it: 6 tests, with keys made for the test.

## The form

```json
{ "v": 1, "file": "decisions", "at": "2026-12-28T12:42Z", "until": "2026-12-30T12:42Z",
  "body": "the JSON file, as text", "key": "sha256: and 64 letters", "sig": "86 letters" }
```

**What is signed** is this text, in UTF-8, with a new line between the parts:

`send.sgit.ai/admin/1`, `file`, `at`, `until`, `body`

ECDSA with P-256 and SHA-256. The signature is 64 bytes, as Web Crypto gives and takes them, in base64url. The key is the one that cl-1.send.conductor has.

## Why like this

| Choice | Against what |
|---|---|
| **One file, with the words and the signature in it** | A browser keeps a file for 10 minutes. With two files it would hold a new one beside an old one, and say "Not signed" for nothing |
| **The words are text inside,** and are read as JSON only after the check | Two programs that write the same JSON in two ways |
| **The first line says what it is for** | The same key signs commits and messages. None of those can be used here |
| **The name of the file is signed** | A right file, put in the place of another |
| **`at` is signed, and the browser remembers the newest** that it has seen | An old file put back: a question that you have answered, asked again |
| **`until` is signed,** two days after `at` | The same, in a browser that has seen nothing yet |
| **The keys are in the site,** up to two of them | A key that comes with the file proves nothing |

## A new session has a new key

The site holds a list: the key of today, and the next one when it is known. A release adds the next key, then the files are signed with it, then a release takes the old one out. If a key is lost, a release takes it out at once, and until then the page shows step 1.

**The address of the session belongs beside its key, in the site.** Then "Open the session" never comes from a file, signed or not.

## On the page

- **The signature is right:** the words to say, their button, and "Open the session"
- **It is wrong, ended or older:** "Not signed: do not act on this", and neither of the two
- The reason stands behind "Details"

## What it does not do

- It says that the session of cl-1.send.conductor wrote the file. It does not say that the file is right, or that nobody misled that session
- Whoever can change the code of send.sgit.ai can change the check too
- Two days without a new file, and the page falls back to step 1. That is on purpose

## To decide

1. Two days for `until`: right, or shorter?
2. The key of the session, or one made only for these files? I would take the one that is there: it lies in the same place, so a second one protects nothing more

`signed.mjs` has the part that signs and the part that checks. For the site, the second part moves into a module of its own.
