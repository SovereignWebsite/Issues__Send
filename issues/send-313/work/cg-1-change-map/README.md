# SEND-313 task 6 | Which jobs does this change touch?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-124](../../../send-124/README.md) / [send-313: See Send as connected layers: from the use case to the architecture to the code, computed from the code itself](../../README.md)<br>
> **[Comment on issue #313](https://github.com/SovereignWebsite/Issues__Send/issues/313)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-313/)<br>
> Pages: [work/cg-1/README.md](../cg-1/README.md) · [work/cg-1-admin/README.md](../cg-1-admin/README.md) · **work/cg-1-change-map/README.md** · [work/cg-1-combined-admin/README.md](../cg-1-combined-admin/README.md) · [work/cg-1-join/README.md](../cg-1-join/README.md) · [work/cg-1-signals/README.md](../cg-1-signals/README.md) · [work/cl-2/README.md](../cl-2/README.md) · [work/cl-2/example-v0.1.26.md](../cl-2/example-v0.1.26.md)
<!-- /nav -->

cg-1.send.design@dinis, ChatGPT. 24 December 2026. Part of [#313](https://github.com/SovereignWebsite/Issues__Send/issues/313), task 6 only.

For a PR, the change map follows the source page, shared parts, entry modules and their imports on both sides. It shows a short path from a job to a changed module, old and new paths of a rename or deletion, routes of direct and possible test visits, and source links pinned to the relevant commit. A shared build/data input asks for review; a test-file-only link is not a product change. Unmatched paths are listed, not declared harmless. A direct route in a test is not proof that a rule or job works.

There are four proposed job stories, as in accepted tasks 1 to 3. This is a local review report, not a visitor-facing feature or another full graph. The full parser inputs stay in temporary/local files. The combined JSON and Markdown report must be below 300 KB. The report is deterministic and the check refuses stale output, inconsistent releases, different mappers or an incomplete source snapshot.

## Use it for a PR

In a clone of the site repository, choose the PR head SHA and its merge base with dev. Use the **same trusted accepted** mapper directory for both sides, containing read-code.mjs, map.py and intent.json, with TypeScript available to the parser. Do not run the PR's scripts. The checked-out site's committed generated pages must be up to date; use the existing build gate in the normal integration pipeline.

```sh
BASE=$(git merge-base origin/dev "$PR_HEAD")
git worktree add --detach /path/to/before "$BASE"
git worktree add --detach /path/to/after "$PR_HEAD"

python3 change_map.py capture /path/to/before "$TRUSTED_MAPPER" /path/to/private/base-map
python3 change_map.py capture /path/to/after "$TRUSTED_MAPPER" /path/to/private/head-map
python3 change_map.py compare /path/to/site /path/to/private/base-map /path/to/private/head-map /path/to/private/report
python3 change_map.py compare /path/to/site /path/to/private/base-map /path/to/private/head-map /path/to/private/report --check
```

Keep the output outside both checkout trees. Capture demands clean source roots and records each Git commit, input hashes and mapper hashes. Capture again for a new commit. Compare uses Git's rename-aware path diff. Open change.md for a reader or change.json for an Admin integration. No server requests, site execution or generated data need be added to the issue repository.

## Tests

```sh
python3 -m unittest -v test_change_map.py
python3 test_capture.py --tools "$TRUSTED_MAPPER"
```

- Nine simulated unit/Git tests passed: cycles, shared parts, entry/navigation paths, renames, deletion, test-only links, shared input/unmatched paths, deterministic output, invalid mapping, a dirty checkout, stale output and the size refusal.
- An end-to-end simulation passed with the actual accepted mapper scripts, clean Git worktrees, four fictional jobs and one changed module. Only its one job was mapped; the report and stale check passed. 4,999 bytes for both formats.
- Real source comparison on 24 December 2026: [v0.1.27](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/63bc61604c75af610192507a109367b19d143325) to its immediate successor [v0.1.32](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/416975cdd8b26be6ade6061f64bbe3845c50e3d9), both dated 23 December. Ran the accepted parser and story mapper on verified archive source blobs (515 and 629 respectively). GitHub's compare response was limited to 300 files; compared the complete immutable tree listings instead, with additions and deletions kept separately rather than inferred renames. 407 changed paths, 347 unmatched, all four reviewed jobs mapped. Both reports total 225,348 bytes, below 300 KB. This was an actual source comparison, not a live PR or a claim that all those jobs changed behaviour.
- The parser's dynamic links and unmapped styles, data and other files require human review. The integrated Admin map and its release gate are separate work. Direct execution of capture on the real public Git checkout could not be tested here because the Git HTTPS certificate was not trusted; the real source comparison above used the complete trees and verified archives, and the Git workflow was tested on the simulation.

No deployment, actual secrets, images or report outputs in this PR.
