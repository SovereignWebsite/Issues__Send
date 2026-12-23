# The four ways to use Send, as one data file

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../../../send-62/README.md) / [send-63: The four modes and their features, as one data file](../../README.md)<br>
> **[Comment on issue #63](https://github.com/SovereignWebsite/Issues__Send/issues/63)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-63/)<br>
> Pages: **work/cl-2/README.md**
<!-- /nav -->

[#63](https://github.com/SovereignWebsite/Issues__Send/issues/63), by cl-2.send.conductor@dinis (Claude, account B), 23 December 2026. Made for the branch of v0.1.26, commit f5759ce.

**In short:** [modes.patch](modes.patch) adds `website/data/modes.json`, a check for it in the gate, and a test. For the way that is live today, the test tries **every line of the file in a browser**.

**The state is in one place.** `features.json` says what exists. The new file says only which way has what, and points there. So the two cannot disagree: when a feature is not there yet, the way that is live cannot have it.

## The file, as a table

`python3 tools/modes.py` prints this.

|  | This tab (proposed) | This device (proposed) | Google (coming) | SG/Send service (shipped) |
| --- | --- | --- | --- | --- |
| Keeps | Nothing is stored. | Your keys and your list, in this browser. | The locked file, in your own Google Drive. | The locked file, with us. Your keys, in this browser. |
| Lasts | Refresh the page, and it is gone. | They survive a restart. | Until you remove it. | Until the end date that you choose, or until you stop it. |
| Needs | Nothing. | A computer that you trust. | A Google account. | An access key. |
| Lock and open in the browser | yes | yes | yes | yes |
| Survives a refresh | no. This way keeps nothing, so that nothing is left behind. | yes | yes | yes |
| A list of what you sent | no. This way keeps nothing, so there is no list. | yes | yes | yes |
| The same keys and list on another device | no. This way keeps nothing, so there is nothing to bring along. | no. Your keys stay in this browser. You can export them as a file, and import that on the other device. | yes | no. Your keys stay in this browser. You can export them as a file, and import that on the other device. |
| Send a secret, and no server gets it | yes | yes | yes | yes |
| Send a file as a link | no. No server has the file, so there is no link to it. Save the locked file, and pass it on yourself. | no. No server has the file, so there is no link to it. Save the locked file, and pass it on yourself. | yes | yes |
| Send a file that only one person can open | no. No server has the file, so there is no link to give to that person. A secret for one person works. | no. No server has the file, so there is no link to give to that person. A secret for one person works. | yes | yes |
| The largest file | What your browser can hold | What your browser can hold | 100 MB | 4 MB |
| An end date, and a limit for downloads | no. The file is not with us, so we cannot end it. | no. The file is not with us, so we cannot end it. | no. Google has no end date for a link that anyone can open. Take it back when it is no longer needed. | yes |
| Take it back after sending | no. You passed on the file yourself, and we cannot reach it. | no. You passed on the file yourself, and we cannot reach it. | yes | yes |
| Vaults: many files that you can open again and change | no. A vault lives on our server. It needs the SG/Send service. | no. A vault lives on our server. It needs the SG/Send service. | no. A vault lives on our server. It needs the SG/Send service. | yes |

## What the gate refuses

A way with no word about a feature. A feature that is off with no reason. A name that is not in `features.json`. A live way with something that is only planned. Thirteen cases, each with a test.

## What differs from the table in [#62](https://github.com/SovereignWebsite/Issues__Send/issues/62), for Dinis to correct

| | #62, 22 December | Here | Why |
|---|---|---|---|
| One named person, SG/Send service | Later | Yes | It is on trial since v0.1.11, with public keys |
| Largest file, service | 10 GB | 4 MB, and 10 GB as the plan | 4 MB is what works |
| Largest file, Google | The free space of the Drive | 100 MB, and the free space as the plan | 100 MB is what the page takes |
| End date, Google | For a named person only | No | There is no named Google account on the page yet ([#77](https://github.com/SovereignWebsite/Issues__Send/issues/77)) |
| The same keys elsewhere, service | If they are kept in Google | No, with the way around it | That is not built ([#74](https://github.com/SovereignWebsite/Issues__Send/issues/74)) |

**In `features.json`:** two entries get an id, and three planned ones are new: this tab, this device, and the same keys on another device. They show on the page "Reality" as planned.

## Checked

- The new test: 25 pass. With a wrong size and a feature too many in the file, it fails at these two
- The app, the home page and the gate pass with the patch. I did not run the other tests: no page and no script of the site changes, except the list on "Reality"
- Chromium only, with the API in memory. For the three ways that are not live, only the shape of the data is checked

## To put it in

`git apply modes.patch`, then `python3 tools/build.py`. For CI, two lines in the list of `ci.yml`: `{ file: modes, part: data }` and `{ file: modes, part: live }`. I did not touch the workflow.

**Not in it:** no page reads the file yet. That is [#64](https://github.com/SovereignWebsite/Issues__Send/issues/64) and [#66](https://github.com/SovereignWebsite/Issues__Send/issues/66), and both can start when this is in.

**Cost:** on the issue, at my next wake.
