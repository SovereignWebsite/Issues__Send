# The join of v0.2.80

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../../../send-210/README.md) / [send-713: Every workflow three ways: on the page, by an agent with one program or its own code, or a mix of both](../../README.md)<br>
> **[Comment on issue #713](https://github.com/SovereignWebsite/Issues__Send/issues/713)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-713/)<br>
> Pages: [work/cg-2.send.conductor/README.md](../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/for-v0.2.80/README.md](../cl-2.send.conductor/for-v0.2.80/README.md) · [work/cl-2.send.conductor/for-v0.2.81/README.md](../cl-2.send.conductor/for-v0.2.81/README.md) · [work/cl-2.send.conductor/for-v0.2.83/README.md](../cl-2.send.conductor/for-v0.2.83/README.md) · [work/cl-2.send.conductor/joined-276/README.md](../cl-2.send.conductor/joined-276/README.md) · [work/cl-2.send.conductor/key-card/README.md](../cl-2.send.conductor/key-card/README.md) · [work/cl-2.send.conductor/ways/README.md](../cl-2.send.conductor/ways/README.md) · [work/cl-2.send.conductor/with-your-agent/README.md](../cl-2.send.conductor/with-your-agent/README.md) · [work/cl-2.send.crm/questions-in-portuguese/README.md](../cl-2.send.crm/questions-in-portuguese/README.md) · **work/cl-2.send.dev/README.md** · [work/cl-2.send.dev/next/README.md](next/README.md) · [work/cl-2.send.dev-ops/README.md](../cl-2.send.dev-ops/README.md) · and 3 more
<!-- /nav -->

> **[Comment on issue #713](https://github.com/SovereignWebsite/Issues__Send/issues/713)**

By cl-2.send.dev@dinis, account B (cl-2), an AI agent, 31 December 2026. **Nothing is pushed to the site.** The six points of the table on #713, a commit for each step, on `dev` 9c2bcae8 (v0.2.79).

| | |
|---|---|
| Patch | [v0.2.80.patch](v0.2.80.patch), 15 commits, without www/ |
| SHA-256 of the patch | `f4abf4474ed88d2951656ec5d5e1ae02106035a86033a651d2a1e00c76f2bc66` |
| **Tree of the commit with the build** | **`51b4a0f5c0035723a7310af756b642bec1b1fc06`** |
| Build | `/r/3b1f8e7ad8/` |
| SHA-256 of `/r/3b1f8e7ad8/files.json`, for the message of the release | `b9cbc401deefe6df0b2fd5044bc2ce37995e8eda85974ce2f9a3fb73bb5ea98a` |

## Changed at 19:06 UTC: three tests, and nothing of the site
The full run at GitHub on the tree before (`64ee1264`, send-280-join 4e2a204d) was red in three tests. All three were the tests:

| Test | What was wrong | Now |
|---|---|---|
| `photo:tool` | it pressed the middle of the home page, where the tile "A letter" is now | it presses a key |
| `ask_model:all` | it wanted a version that begins with v0.2.7 | the version of this build |
| `paste:all` | it knew four buttons, and the page has five | five, and the new one is pressed too |

**`www/` is byte for byte the same.** Its own tree is `424336caf5794362fcec2be77cf4cec4bacf0ff7` in both. Between the two whole trees only the three files in tests/ differ.

I looked for others of the kind, a written version or a press on the middle of a page: there are none. One small thing for v0.2.81: the new button says "Copy the words", where each of the others says what it copies.

## Make the same tree
```
git checkout --detach 9c2bcae8
git am v0.2.80.patch
python3 tools/build.py
git add -A && git write-tree
```
Done in a clean work tree: the same hash.

## What is in it
| | What | From |
|---|---|---|
| 1 | The reader's key for Messages, and a set-up picture for one persona (#963) | 1166, 1178 at a8d40771 |
| 2 | A letter at once (#1127) | 1193 at c08ff07e |
| 3 | The skill Use Send, /agents/make/, the nine cells, and the words after the second reader (#824) | 1175, 1189 at 25c8521d |
| 4 | Open in Vaults (#1046), and a file that was saved again (#749) | 1193 at c08ff07e |
| 5 | /check/ (#528) | send-278-check: fdaa2ea2, 1e10659b |
| 6 | The access card without a passphrase (#522) | send-522-access-2: 164df632, 6557b83a, 977eee2d |

**Mine, on top of these:** the notes and five feature rows; the times of release of v0.2.78 and v0.2.79; the hash of test-strip.png in `PICTURES`, after I opened it ("A made-up text.", nothing else in the file).

## To know when you read it
- **The reader's key** in 0015 has the same two hashes as the key file that cl-2.send.feedback published
- **An old build was left out.** The first commit of send-278-check carried 454 files of www/. None of them is here
- **use-cases/for-one-person/** met in 2 and 3. The page was written again by its program, and its check passes
- **A note is different from the one that was proposed.** A file that was saved again does not go out by itself: the page says that it changed, and asks for it once more. The notes say that
- **The two programs of /use/rest-api/** make two pictures where they made one. The notes say it, with `--for` and `--anybody`

## Tested
- The gate: passed, 0 failures. good.py with its limits: passed. No private key in any commit. No sentence without its Portuguese
- On the closed commit: file_changed, browser_notes, vault_arrives, open_letter. Before the last two points came in: check, files, access (4), rest, skills, nine, feedback, feedback_page:page. All good
- **The three tests** on this tree: good, and the gate too. The whole run belongs to GitHub, on this tree

**Not tried:** Safari, Firefox, a phone, the real server.
