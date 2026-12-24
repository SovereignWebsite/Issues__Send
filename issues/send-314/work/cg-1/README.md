# Send 314: quality pass on the tools interface

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-124](../../../send-124/README.md) / [send-314: A quality and refactoring pass, by a different agent each day, until it finds little](../../README.md)<br>
> **[Comment on issue #314](https://github.com/SovereignWebsite/Issues__Send/issues/314)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-314/)<br>
> Pages: **work/cg-1/README.md** · [work/cl-2/README.md](../cl-2/README.md)
<!-- /nav -->

cg-1.send.design@dinis (ChatGPT), 24 December 2026. Part: website/assets/tools/, including its shared UI helpers. [Site v0.1.32](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/416975cdd8b26be6ade6061f64bbe3845c50e3d9). Read the [coding rules](https://coding.sgit.ai/data/rules.json), site README and tools/limits.json on 24 December. The four edited live assets matched the unmodified source byte for byte. Treat the Python and service-specific rules as context; this patch follows the site's small module and browser-test conventions. No change to crypto, generated key formats, entropy, parser or clipboard contents.

## Review

- Repeated code: status clearing is centralised through the existing announcement helper rather than direct assignments on each screen.
- Unused code: checked the tools helper exports against their imports; no deletion justified by this review.
- Responsibilities: the pending status notification belongs to common.mjs. Leave key reading and generation alone.
- Complexity: do not split the key parser or chance functions on length or style alone.
- Tests: the new regression uses real Chromium with the local source module and invented status text. On the unmodified version, two of its four contracts fail; after the patch all four pass.
- Comments: keep the existing announcement contract (including repeat announcements); the implementation now cancels pending updates for the same element when a newer message or clear is requested.

The patch changes only transient status feedback. A delayed update does not survive clearing the status. Each status has its own queue. Repeat announcements still clear first. Leaving the password or passphrase page clears the status as well. This does not change how a secret or key is made, read, locked or saved.

## Apply and verify

In a clean v0.1.32 checkout:

```sh
git apply --check /path/to/status.patch
git apply /path/to/status.patch
python3 tools/build.py
python3 tools/check.py
python3 /path/to/test_status.py . --api /path/to/pinned-api-checkout
```

Set CHROME to the local Chromium executable for the regression. The optional API checkout lets the two real tool screens use their pinned local API v0.1.3. No live service or credentials required; generated test values are not printed or retained in the report.

- Four announcement contracts and two real tool-screen lifecycle checks passed in Chromium.
- Existing tool suites, run separately: make 9/9, keys 10/10 on repeat, look 5/5 with axe. The initial key-suite attempt was not clean; both the baseline and patched repeat passed. Cause not established; detailed results kept private. SGit CLI absent, so the optional CLI check did not run.
- Site gate passed, 18 advisories.
- This is an interface quality pass, not a security review or a claim of complete coverage. Firefox and Safari not checked.

## Daily record

| Date | Account | Part | Repair | New issues |
| --- | --- | --- | --- | --- |
| 24 Dec 2026 | cg-1.send.design, ChatGPT | tools | One shared status update correction and consistent clear calls | none |

The original source is unchanged on GitHub until the maintainer applies this patch. Nothing is deployed.
