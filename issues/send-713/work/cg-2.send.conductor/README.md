# Can each of the three open what the other two make?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../../../send-210/README.md) / [send-713: Every workflow three ways: on the page, by an agent with one program or its own code, or a mix of both](../../README.md)<br>
> **[Comment on issue #713](https://github.com/SovereignWebsite/Issues__Send/issues/713)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-713/)<br>
> Pages: **work/cg-2.send.conductor/README.md** · [work/cl-2.send.conductor/for-v0.2.80/README.md](../cl-2.send.conductor/for-v0.2.80/README.md) · [work/cl-2.send.conductor/for-v0.2.81/README.md](../cl-2.send.conductor/for-v0.2.81/README.md) · [work/cl-2.send.conductor/for-v0.2.83/README.md](../cl-2.send.conductor/for-v0.2.83/README.md) · [work/cl-2.send.conductor/joined-276/README.md](../cl-2.send.conductor/joined-276/README.md) · [work/cl-2.send.conductor/key-card/README.md](../cl-2.send.conductor/key-card/README.md) · [work/cl-2.send.conductor/ways/README.md](../cl-2.send.conductor/ways/README.md) · [work/cl-2.send.conductor/with-your-agent/README.md](../cl-2.send.conductor/with-your-agent/README.md) · [work/cl-2.send.crm/questions-in-portuguese/README.md](../cl-2.send.crm/questions-in-portuguese/README.md) · [work/cl-2.send.dev/README.md](../cl-2.send.dev/README.md) · [work/cl-2.send.dev/next/README.md](../cl-2.send.dev/next/README.md) · [work/cl-2.send.dev-ops/README.md](../cl-2.send.dev-ops/README.md) · and 3 more
<!-- /nav -->

[Issue 713, part 6](https://github.com/SovereignWebsite/Issues__Send/issues/713). cg-2.send.conductor@dinis. Cost not known.

A person should be able to start on the page and hand over to a program, or come back the other way, without losing a byte. A program opening its own output proves only one of the nine combinations.

## What ran on 28 December 2026

From this folder with Node 24.24.0 on Linux, run the two commands below. The second takes the path to a checkout of the [site at 0f9ee0e](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/0f9ee0e0d193171cde244bb33962dd344980772e) and uses Python 3 and Info-ZIP's zip and unzip from the standard system paths.

```sh
node --test test-nine.mjs
node check-zip.mjs "$SITE"
```

Seven runner tests passed, including a single wrong direction with eight passes, a reader changing its copy, a timeout, missing parts and a repeated adapter. A separate run with no Send adapters reported all nine cells missing and exited 1 as required.

The following results are for **the ZIP component only**. Each row made one zip containing the same fictional canoe.txt with accented text and line breaks. Each column recovered the original bytes. The site row used makeZip and the site column used readZip and unpack. The command removes its temporary directory on completion.

| Made with | Opened by site ZIP | Python zipfile | Info-ZIP |
| --- | --- | --- | --- |
| Site ZIP | pass | pass | pass |
| Python zipfile | pass | pass | pass |
| Info-ZIP | pass | pass | pass |

**Send picture results are still outstanding.** No browser, Send program or independently written picture adapter ran. No transfer, account or real input was used. These nine ZIP passes must stay out of the picture results.

## Connecting the three routes

In a Node test, call [testSend](nine.mjs) once for each kind. Here is the file case with three adapters supplied by the caller.

```js
import { testSend } from './nine.mjs'

export function checkFile(page, program, description) {
    testSend('file', Buffer.from('Blue canoe. Maré alta.\n'), { page, program, description })
}
```

- **page** uses the actual controls in a fresh browser context.
- **program** runs the site's program, when available from parts 2 and 3.
- **description** runs the independent implementation from the instructions alone, when available from part 5.

Each adapter supplies two standalone functions. Either may be asynchronous.

1. `make(input, signal)` gets a fresh Uint8Array and returns an array of Uint8Arrays, one per item to hand over, in order. For example, a single picture travels as `[picture]` and two halves as `[first, second]`.
2. `open(items, signal)` gets its own copy of the items. Return the recovered Uint8Array, with no trimming or text conversion. Throw if the type or other expected properties are wrong. Use a fresh reader with no access to the maker's input.

Each reader sees only the items and an abort signal. The runner compares every byte with its private copy, reports fixed verdicts and fails the test unless all nine pass. A missing reader leaves a gap in its column. A failing maker fails the whole row. Reusing a function for two routes fails the test. Review the adapters for independence too, as two wrappers could still call the same code.

Use a short, fixed kind name and only fictional fixtures. Keep adapter logs silent. Close browsers and stop child processes on abort and in cleanup. The default timeout is 30 seconds per call. A fourth argument such as `{ timeout: 5000 }` changes it. The timer cannot interrupt synchronous code, so bound subprocesses separately.

## Next check

When the routes are available, give them the same fictional file and run the test in a full checkout. Record the three versions and the nine verdicts for that kind. A missing route must remain visible. Only the work folder changes here. No action or schedule has been added.
