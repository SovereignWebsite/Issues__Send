# s291w: words for /vaults/ (and the /open/ message for a missing vault)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-291](../../../../send-291/README.md) / [send-749: The first minute: eight places where somebody new stops or is told something that is not so](../../../README.md)<br>
> **[Comment on issue #749](https://github.com/SovereignWebsite/Issues__Send/issues/749)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-749/)<br>
> Pages: [work/cg-1.send.design/example-jumps/README.md](../../cg-1.send.design/example-jumps/README.md) · [work/cg-1.send.design/file-choices/README.md](../../cg-1.send.design/file-choices/README.md) · [work/cg-1.send.design/picture-help/README.md](../../cg-1.send.design/picture-help/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/file-changed/README.md](../../cl-2.send.conductor/file-changed/README.md) · [work/cl-2.send.conductor/language/README.md](../../cl-2.send.conductor/language/README.md) · [work/cl-2.send.conductor/slow-line/README.md](../../cl-2.send.conductor/slow-line/README.md) · [work/cl-3.send.conductor/copy-message/README.md](../copy-message/README.md) · [work/cl-3.send.conductor/one-end-date/README.md](../one-end-date/README.md) · [work/cl-3.send.conductor/one-end-date-2/README.md](../one-end-date-2/README.md) · and 7 more
<!-- /nav -->

Base: origin/send-246-dev at 8850221ba42d54236320169dd04f6a0b8946d2da. origin/send-246-words changes none of the three items (its source changes are /for/ai-agents/, /for/, groups, versions, CSS).
Patch: words.patch (sources only, no www/, no website/pages/use-cases).

## Item 1, a vault key whose vault is not there: done
Before (on /open/, under "Somebody sent you files"): "Vault not found: HEAD ref missing" (the vault library's own message, with no code, shown as it is).
After: "We could not open this vault. The key may have a mistake in it, or the vault is not on this server. Ask the person who sent it to check the key and send it again." then, small, `ENOVAULT` and the usual "What you can do" link to /learn/problems/#key.
How: website/assets/app/ui.js only (SENTENCE.ENOVAULT, codeOf() maps a message starting "Vault not found" to ENOVAULT, HELP.ENOVAULT = 'key'). open.js is untouched: nothing else on /open/ changes. The same words also show on /vaults/ when a kept key's vault is gone (same failed() path).
/learn/problems/ quotes messages word for word (README, test_problems): its #key section gains the quoted line and one sentence: "For a vault, ask the person who sent the key to check it and send it again: the whole key, with the part after the colon."
Note: "removed" from the suggested words was not used: our pages cannot delete a vault, so "not on this server" is what is true.

## Item 2, Create with no access key on /vaults/: done
Before: a note above "On this device", away from Create: "To create a vault, or to write to one, you need an access key: set one in Settings. Opening a read key needs nothing."
After: the note is inside the create form, right before Create, still shown only when this browser has no access key for the server (cfg.token, as before; no key read or printed): "Making a vault needs an access key, and none is set in this browser. How to get one (/use/pricing/#get-a-key). You have one? Put it in Settings (/settings/). Opening a read key needs none." With no key, #create gets aria-describedby="token-notice" so a screen reader reads it with the button.
"from us" was left out: on another server the key is not from us.
EAUTH: already outside the sentence (small.code after it, by failed()); the new test asserts that.
Files: website/pages/vaults/index.html, website/assets/app/vaults.js.

## Item 3, /examples/ sentence: dropped (coordinator's change of scope)
Written, tested (test_examples 24/24), then removed with its Portuguese and test. Kept apart in item3-dropped.patch.
Evidence for the coordinator: on send-246-dev the sending box (home, /send/) has no passphrase choice any more (8850221ba), but /secret/share/ ("Send a password") still has the "Passphrase" switch ON by default with suggested words (website/parts/secret.html line 58 `checked`; secret.mjs resets it to true). The dropped sentence spoke only of passwords on /secret/share/: "When you send a password of your own, Send also suggests a passphrase: words that you tell the other person another way, not in the chat with the picture. It is on at first, and you can switch it off." If step e part 2 removes it there too, the sentence would be wrong.

## Portuguese
tools/lang.py add pt: vaults (3), problems-google (2), open-wrong (the ENOVAULT sentence, read by /open/ and /vaults/). unused --remove took the two old vaults lines. `lang.py missing pt` and `unused pt` both return nothing.

## Tests (NODE_OPTIONS=--max-old-space-size=2048, --test-concurrency=1, SEND_API, AXE set)
New, in tests/test_problems.mjs:
- "a vault key whose vault is not there": made-up read key built from parts (['0f'.repeat(32), 'nosuchvault1'].join(':')), /open/ then Open it: the words + ENOVAULT in #progress, in sight, on /learn/problems/ under #key with the link, small code ENOVAULT, no "HEAD ref"/"Vault not found" in main; errorText() of the library's Error gives the same.
- "/vaults/ with no access key says so before Create": note in sight, exact words, inside the form and before #create, both links, aria-describedby; Create gives the EAUTH sentence with EAUTH only in small.code; with a key the note is hidden and no aria-describedby.
Results:
- node tools/use-cases/pages.mjs: 14 pages written
- python3 tools/build.py: built 129 pages
- python3 tools/check.py: gate PASSED (0 failures, 36 advisory, as on base)
- python3 tools/good.py . --limits tools/limits.json: all ok
- test_problems: 23 pass, 0 fail (with the 2 new)
- test_home: 82 pass, 0 fail
- test_free: 17 pass, 0 fail (includes the /vaults/ no-free-key test that checks #token-notice is visible)
- test_app (vaults create/add/open): PASSED
- test_examples after dropping item 3: 23 pass, 0 fail
- test_lang: 30 pass, 0 fail (before and after dropping item 3)
Nothing under .github/ touched; no test removed or weakened. No security weakness found, so no private.md.
