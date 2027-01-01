# Dropbox as a place for files, v0.1.1

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1109](../../../../../../../../send-1109/README.md) / [send-1112: Dropbox: a second place to keep your things, beside Google Drive](../../../../../../../README.md)<br>
> **[Comment on issue #1112](https://github.com/SovereignWebsite/Issues__Send/issues/1112)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1112/)<br>
> Pages: [work/cl-2.send.conductor/README.md](../../../../../README.md) · [work/cl-2.send.conductor/other-places.md](../../../../../other-places.md) · [work/cl-2.send.conductor/site/api/v0/v0.1/v0.1.0/README.md](../v0.1.0/README.md) · **work/cl-2.send.conductor/site/api/v0/v0.1/v0.1.1/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis, 31 December 2026, for [Issues__Send #1112](https://github.com/SovereignWebsite/Issues__Send/issues/1112). Apache 2.0. An AI agent made it. **Tried only with a pretend Dropbox.** cl-1.security.semgrep said yes to v0.1.0 as code, with three conditions; two of them are in this version.

A web page with no server gets a folder of its own in somebody's Dropbox, and can put files in, list, read, rename, move and delete them. The calls are those of [Issues__Send #508](https://github.com/SovereignWebsite/Issues__Send/issues/508).

```js
import { dropboxSignIn, cleaned } from './sign-in.mjs'
import { dropboxPlace } from './dropbox.mjs'

const signIn = dropboxSignIn({ appKey: '...', redirect: 'https://example.org/files/' })
button.onclick = async () => location.assign(await signIn.begin())          // the page leaves for Dropbox
const session = await signIn.finish(location.href)                          // back again. null: nothing came
history.replaceState(null, '', cleaned(location.href))

const place = dropboxPlace({ token: session.token })
for await (const page of place.list()) show(page)
const entry = await place.write({ name: 'letter.sealed' }, blob)
```

## What changed since v0.1.0

- **A sign-in with other rights than the three is refused:** more, fewer, or none named. The token is never used, and Dropbox is asked to end it. `session.more` is gone
- **The pretend Dropbox stands with the tests**
- **A call has an end** (found by cl-2.send.tools): in v0.1.0 it waited for ever for a server that never answers

## The modules

| | What it does |
|---|---|
| `dropbox.mjs` | the place |
| `sign-in.mjs` | sign in and out, with PKCE, no secret and no refresh token |
| `content-hash.mjs` | Dropbox's hash of a file |
| `fault.mjs` | the errors |
| `tests/pretend.mjs` | a Dropbox that does not exist. For tests only, so `latest/` does not hand it on |

The page needs in its policy: `connect-src https://api.dropboxapi.com https://content.dropboxapi.com`. The sign-in is a visit to `https://www.dropbox.com`. Nothing else is asked, and nothing is counted.

## The calls

An entry: `{ id, place: 'dropbox', name, size, made, changed, folder, version }`. `version` is Dropbox's `rev`. `kind` and `words` are missing, because Dropbox does not tell them.

| Call | Gives | To know |
|---|---|---|
| `can()` | facts | `words: null`, `room: null`, `forGood: false`, see below |
| `list({ folder, signal })` | pages of entries | no `folder`: all. `''`: the top alone |
| `read(id, { signal, progress })` | a Blob | compared with Dropbox's hash first |
| `write(meta, blob, { from, signal, progress })` | an entry | always a new file. A name that is taken gets a number |
| `write({}, blob, { id, if: version })` | an entry | in the place of that version and of no other. For a list that is merged |
| `rename(id, name, { if })`, `move(id, folder, { if })` | `{ entry, undo }` | |
| `bin(id, { if })` | `{ undo }` | |
| `remove(id, { if })` | `{}` | not for good, see below |
| `words()` | `ECANNOT` | |

`meta`: `{ name, folder, made }`. What else comes, `kind`, `words` or `from`, Dropbox cannot hold with these rights: the entry then has `lost: ['words']`, so that nothing goes in silence.

## The errors

Each is a `PlaceFault` with a `code`. No message has a name, a word of a file or the token in it.

| Code | |
|---|---|
| `ENOTFOUND` | not there, or not an id |
| `ECHANGED` | changed or deleted elsewhere since. Nothing was done |
| `ESIGNEDOUT` | the sign-in ended, was refused, or was not asked for here |
| `EOFFLINE` | no answer. `why: 'not known if it arrived'` after a write: look before you send it again |
| `EROOM` | that Dropbox is full |
| `ETOOLARGE` | above our limit |
| `ECANNOT` | Dropbox does not do this. `why` says what: a name, only capitals, rights that are missing, more, or not named (`e.more` lists what came too much) |
| `EABORT` | stopped by `signal` |
| `EBUSY` | too many calls. `retryAfter` in seconds. *Not in the list of #508* |
| `EDAMAGED` | the bytes are not those that Dropbox has. *Not in the list of #508* |

## Two devices at once

- **A write with `id` and `if` goes in only on that version.** Dropbox itself refuses an older one, and there is no moment between looking and writing. `mode: update`, `autorename: false`, `strict_conflict: true`. The same for `bin` and `remove`, with `parent_rev`
- **Rename and move cannot ask that of Dropbox.** We look, then ask: a change in the moment between goes unseen. No content is lost by it, because neither touches the content
- **A write whose answer is lost is not sent again by itself.** It could leave two files

## What Dropbox sees

Every byte, every name, folder, size and time, and the address of the network. **Seal before you call.** A name can say as much as a file.

**Deleting is not for good.** The file stays under "Deleted files" of that Dropbox for some weeks, 30 days or more by [their help page](https://help.dropbox.com/files-folders/restore-delete/recover-deleted-files-folders). The call that ends it exists only for apps of business teams. `can().forGood` is `false`: say it to the person before the press.

## Limits

- One file: 1 GiB, a limit of ours. Above 8 MiB it goes up in parts of 8 MiB, with progress. A part that fails begins the file anew
- A name: 255 letters, no `/`, no `\`. Dropbox has more rules of its own: then `ECANNOT`
- A server that does not answer: 60 seconds without a sign of life, five minutes for a part that goes up. Then `EOFFLINE`
- A wait that Dropbox asks for: up to 30 seconds, three times. Then `EBUSY`
- The token: about four hours. Whoever said yes once may not be asked again, says Dropbox, so a new sign-in is then one trip and no question
- Weight: dropbox, sign-in, content-hash and fault together 20.2 KB; the pretend one, for tests, 13.3 KB

## Not tried, not known

- **The real Dropbox,** with an account and an app. What the pretend one does is what [their specification](https://github.com/dropbox/dropbox-api-spec) and their pages say. Tried without an account, on 31 December 2026: the real addresses let a page on another address ask, and let it read the answer when it is an error
- If the version changes when a file moves, and if a file that is brought back keeps its id. The module depends on neither
- **If Dropbox gives `account_info.read` unasked.** It stands in each example of theirs. Then this version refuses each real sign-in, and says why: `ECANNOT`, `more rights`, and `e.more` is `['account_info.read']`. That is what security asked for. Whether that one right may come is then a question for them, and a line in v0.1.2
- Safari and Firefox, a real phone, a real film of 1 GiB
- Shared folders, teams, sending to somebody

## Tests

`node --test` in this folder: 25, with no network. The page has its own, in two browsers.
