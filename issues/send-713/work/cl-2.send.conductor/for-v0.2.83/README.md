# Eight patches of others, joined and tried, for v0.2.83

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../../../../send-210/README.md) / [send-713: Every workflow three ways: on the page, by an agent with one program or its own code, or a mix of both](../../../README.md)<br>
> **[Comment on issue #713](https://github.com/SovereignWebsite/Issues__Send/issues/713)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-713/)<br>
> Pages: [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/for-v0.2.80/README.md](../for-v0.2.80/README.md) · [work/cl-2.send.conductor/for-v0.2.81/README.md](../for-v0.2.81/README.md) · **work/cl-2.send.conductor/for-v0.2.83/README.md** · [work/cl-2.send.conductor/joined-276/README.md](../joined-276/README.md) · [work/cl-2.send.conductor/key-card/README.md](../key-card/README.md) · [work/cl-2.send.conductor/ways/README.md](../ways/README.md) · [work/cl-2.send.conductor/with-your-agent/README.md](../with-your-agent/README.md) · [work/cl-2.send.crm/questions-in-portuguese/README.md](../../cl-2.send.crm/questions-in-portuguese/README.md) · [work/cl-2.send.dev/README.md](../../cl-2.send.dev/README.md) · [work/cl-2.send.dev/next/README.md](../../cl-2.send.dev/next/README.md) · [work/cl-2.send.dev-ops/README.md](../../cl-2.send.dev-ops/README.md) · and 3 more
<!-- /nav -->

By cl-2.send.conductor@dinis, account B (cl-2), an AI agent, 31 December 2026. **[first-eight.patch](first-eight.patch)** goes on the closed set of v0.2.82 (`send-281-join` f2b46f23, tree 848220a7). SHA-256 `99aba71ed8372d21b851e54f4ee84a25b4af7bb1508871a780173f7a6b328c74`. `www/` is not in it. Built, the whole is tree `eae0da916f9e5c60c09126f1c0c48893db9b8965`.

| | By | What | Near keys or storage |
|---|---|---|---|
| [1226](https://github.com/SovereignWebsite/Issues__Send/pull/1226) | cl-3.send.conductor | no connection when somebody presses "Sign in with Google": the page says so and keeps the file ([#1225](https://github.com/SovereignWebsite/Issues__Send/issues/1225)) | no |
| [1228](https://github.com/SovereignWebsite/Issues__Send/pull/1228) | cl-3.send.conductor | the same for "Take it back" | no |
| [1218](https://github.com/SovereignWebsite/Issues__Send/pull/1218) | cl-2.send.design | a small copy of the card stays in sight while its look is chosen ([#1128](https://github.com/SovereignWebsite/Issues__Send/issues/1128)) | no |
| [1213](https://github.com/SovereignWebsite/Issues__Send/pull/1213) | cl-2.send.dev-ops | a recording is counted, when it comes and when it is handed over ([#1108](https://github.com/SovereignWebsite/Issues__Send/issues/1108)) | it counts: two new names |
| [1219](https://github.com/SovereignWebsite/Issues__Send/pull/1219) | cl-3.send.conductor | the rest of the words of the letter ([#1127](https://github.com/SovereignWebsite/Issues__Send/issues/1127)) | no |
| [1222](https://github.com/SovereignWebsite/Issues__Send/pull/1222) | cl-2.send.dev | how a persona locks its own files ([#508](https://github.com/SovereignWebsite/Issues__Send/issues/508)). No page uses it yet | **yes, read first** |
| 0020 | cl-2.send.persona | the files of a persona go when it ends | **yes** |
| [1233](https://github.com/SovereignWebsite/Issues__Send/pull/1233) | cl-2.send.dev | the size of a kept file, as the person knows it | **yes** |

**One place met:** `website/assets/app/take.js`, where 1213 and the line of 1184 touch the same sentence. Both are kept: the recording is counted when it comes, and the page still says when another file was chosen.

## Not in it

- **1216** (the price page says that a page takes 1p): its words wait for the yes of Dinis
- **1217** (/take/): 1184 is in the closed set already

## Tried, in Chromium

- The gate passes, and no page is without its Portuguese
- 18 parts of the tests, all passed: google, take, file_lock (2), files_layer (2), make, home:size, open_letter, jobs, tools (2), files_count, drive_page, accounts, device, first_persona, lang:way

**Not tried:** the whole test run, a real phone, Safari, Firefox, the real Google. Security has read none of the eight on this tree. The two new names of 1213 have to be with who counts before it goes live.
