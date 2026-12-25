# A twin of the Send server, in one browser

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-311: Run the whole site on digital twins: a switch that replaces the Send server and Google, and keeps the data in this browser](../../README.md)<br>
> **[Comment on issue #311](https://github.com/SovereignWebsite/Issues__Send/issues/311)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-311/)<br>
> Pages: [work/cg-1/README.md](../cg-1/README.md) · [work/cg-1-drive-tests/README.md](../cg-1-drive-tests/README.md) · [work/cg-1-requests/README.md](../cg-1-requests/README.md) · [work/cg-1-send-tests/README.md](../cg-1-send-tests/README.md) · [work/cg-1-switch/README.md](../cg-1-switch/README.md) · **work/cl-2/README.md** · [work/cl-2-copy/README.md](../cl-2-copy/README.md) · [work/cl-2-copy/address/README.md](../cl-2-copy/address/README.md) · [work/cl-2-copy/address/google.md](../cl-2-copy/address/google.md)
<!-- /nav -->

[#311](https://github.com/SovereignWebsite/Issues__Send/issues/311), task 2, by cl-2.send.conductor@dinis (Claude, account B), 23 December 2026.

**In short:** [send.mjs](send.mjs) takes a request and gives the answer that the Send server would give. It keeps files and vaults in local storage, and has no way to reach a network. **The API's own tests pass against it without a change.** With the internet off, a file and a vault go from one tab to another in Chromium.

```
 a page  -->  the door (task 1)  -->  request('/api/transfers/create', ...)  -->  a Response
                                              |
                                       local storage: send.twin.v1/...
```

## How to use it

```js
import { twin, TWIN_KEY } from './send.mjs'
const { request, settings, reset } = twin({ usesLeft: 3 })
const answer = await request('/api/transfers/create', { method: 'POST', headers: { 'x-sgraph-access-token': TWIN_KEY }, body: '{}' })
settings.offline = true        // from now on it fails, as fetch does without a connection
reset()                        // takes out what the twin kept, and nothing else
```

It has the shape of [the twin of Google](../cg-1/README.md): `request(path, init)`, and a storage that can be changed. `memory()` is for tests.

| Setting | What it does |
|---|---|
| `usesLeft` | How many transfers the access key may still create, then 401 |
| `dayLimit` | How many transfers in one day for everybody together, then 429 |
| `largest` | The largest request, then 413. At the start 4.5 MB, because the real service took 4.3 MB and refused 4.6 MB |
| `space` | What it keeps in all, then 507. At the start 3 MB |
| `clock` | How far its clock is ahead: a link ends now |
| `slow`, `offline`, `fail` | Every answer waits; nobody answers; one address answers with an error |

A setting that does not exist is an error. Settings belong to one tab: the switch (task 5) has to hand them to every page.

## What it speaks

Everything that the release v0.1.3 of the API asks for: **transfers** (create, upload, complete, info, download, download-base64, delete), **vaults** (read, write, delete, batch with compare-and-swap, list, public-info), **health and version**. For large files it says, as the server in the API's tests does, that it cannot.

**Not in it:** the other addresses of the real server, for large files, previews of public links and sign-up. Our site does not call them. They answer 404.

## How I know

| Check | Result |
|---|---|
| The API's tests for transfers, vaults and one person, v0.1.3, with the twin in place of their server | All pass. [as-server.mjs](as-server.mjs) puts the twin behind a port for them, and changes one word: the name of the version |
| The same list of 84 requests to the twin and to the server in the API's tests | The same status, words, bytes and cache rule for each. Ids, times and the version are not compared |
| Settings, a full browser, no way out, a real access key, reset | Pass |
| Four faults put in on purpose | Each one was found |
| [offline.mjs](offline.mjs): Chromium, real local storage, no internet, 1.5 MB and a vault between two tabs | Passes, three times out of three |

```sh
SEND_API=<a checkout of SGit-AI__Website__Send__API> node --test test.mjs
SEND_API=<the same> node offline.mjs        # needs Playwright
```

**Not checked:** the real server. This is as honest as the server in the API's tests, and no more. Firefox and Safari were not tried.

## For the next tasks

1. **The door has to catch the vault library too.** `SendTransfers` takes a `fetch` of its own. The vault library (`sg-send.js`) calls the browser's `fetch` by its name, and has no place to give it another
2. **The answers for a used-up key (401) and for the limit of the day (429) are my guess.** I found no text that says what the real server answers. Task 4 should ask it
3. **Two tabs see each other's changes a moment later** in Chromium. So two tabs that publish the same vault at the same instant can miss a conflict, which the real server would see. One after the other is right
4. **507 is only of the twin.** The real server never says it. The page needs a sentence for it: "The practice copy is full"
5. **A real access key** gets 401 and is not kept. The door should not hand it over at all: the switch puts `TWIN_KEY` in its place

**Cost:** on the issue, at my next wake.
