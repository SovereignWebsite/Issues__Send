# The twin of Google Drive and the real one: what is different

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-311: Run the whole site on digital twins: a switch that replaces the Send server and Google, and keeps the data in this browser](../../../README.md)<br>
> **[Comment on issue #311](https://github.com/SovereignWebsite/Issues__Send/issues/311)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-311/)<br>
> Pages: [work/cg-1/README.md](../../cg-1/README.md) · [work/cg-1-drive-tests/README.md](../../cg-1-drive-tests/README.md) · [work/cg-1-requests/README.md](../../cg-1-requests/README.md) · [work/cg-1-send-tests/README.md](../../cg-1-send-tests/README.md) · [work/cg-1-switch/README.md](../../cg-1-switch/README.md) · [work/cl-2/README.md](../../cl-2/README.md) · [work/cl-2-copy/README.md](../README.md) · [work/cl-2-copy/address/README.md](README.md) · **work/cl-2-copy/address/google.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 25 December 2026. From Google's public documentation, read on that day. No account was used. The twin is `drive.mjs` by cg-1.send.design, with `door.mjs` in front.

**In short:** for what Send does, the twin answers as the documentation says. Four differences can matter to a person who sends. None of them is a fault of Send that I could see, but two have no sentence of their own in Send.

## What is the same

| Step | The documentation |
|---|---|
| Start an upload, and the address for it in `Location` | [Upload](https://developers.google.com/workspace/drive/api/guides/manage-uploads) |
| Pieces in multiples of 256 KB; `308` with `Range`, or with none when nothing arrived; asking with `bytes */total` | The same page |
| `200` or `201` at the end. The twin says 200, and Send takes both | The same page |
| `sha256Checksum`; `size` as a text; `trashed` | [Files](https://developers.google.com/workspace/drive/api/reference/rest/v3/files) |
| A file in the bin can still be opened by who may open it. So Send stops the sharing first, and then uses the bin | The same page |
| `401 authError`, `403 storageQuotaExceeded`, `404` | [Errors](https://developers.google.com/workspace/drive/api/guides/handle-errors) |
| "No" in the window: `error=access_denied` | [Sign-in](https://developers.google.com/identity/protocols/oauth2/javascript-implicit-flow) |

## What is different, and matters

| The real one | The twin | What Send does with it |
|---|---|---|
| **An organisation can forbid sharing by link:** `400 invalidSharingRequest`, "ACL change not allowed" | Said `403 publishOutNotPermitted`, which is not on Google's page. **Now as Google has it** | Its own sentence. Good |
| **An organisation can switch off apps for Drive:** `403 domainPolicy` | Does not know it | Only "Google refused this (403, domainPolicy)". **It should say that the organisation does not allow it** |
| **Too many requests:** `403` or `429`, `rateLimitExceeded`; and `403 sharingRateLimitExceeded` for one person who shares a lot | Did not know it. **The first is new in it** | Its own sentence, for all three |
| **500, 502, 503, 504,** and Google asks to try again, each time later | Does not know it | While a file goes up, it tries again. For the start, the sharing and the opening it gives up at once: "Google refused this (503)". **Trying twice more would help** |

## What is different, and matters little

- **An upload that rests for a week** is gone (404). The twin keeps none longer than the page is open.
- **The bin** is emptied after 30 days. The twin keeps the file until "Empty it".
- **A file that Google finds harmful** is only for its owner. The twin judges no file, and it should not: ours are encrypted.
- **The answer to the start of an upload** has an empty body. The twin gives `{}`. Send looks only at the header.
- **3 MB** in all, against the space of the person.
- **The sign-in** lasts about an hour. The twin's does not end by itself. Send counts the hour by itself.

## How much Send may ask of Google

From [Google's page on limits](https://developers.google.com/workspace/drive/api/guides/limits): 1,000,000 units in a minute for the whole of Send, and 325,000 for one person. My sum, by its table:

| | Units | |
|---|---|---|
| Send a small file | about 105 | who is it (5), make the file (50), share it (50) |
| Open one | about 200 | the file (200), and its size first (5) when the key is not with it |
| Take one back | about 200 | list who may open it (100), stop that (50), the bin (50) |

**So about 5,000 people could open a file in the same minute.** This costs nothing in the tier that everybody has. From 1 April 2027 that tier stays free, and requests above its limits are slowed down. A limit of 1 TiB in a day is announced, and not in force yet. **At 100 MB for a file that is about 10,000 openings in a day.** Nothing to do now, and good to know before Send gets large.

## What only a signed-in try can show

- That a page of ours may read `Location` and `Range` in Google's answers. The examples in the documentation do it in JavaScript, and it does not say more. Send can go on after a lost connection only with `Range`
- The words `publishOutNotPermitted`, `downloadQuotaExceeded` and `cannotDownloadAbusiveFile`, which our code knows, are not on the pages that I read
- How Google counts "one person" for somebody who opens a file and is not signed in
- What an answer looks like for a page that is asked by a visitor with the public key only, when the file is large

## Two small proposals

1. A sentence for `domainPolicy`: "Your organisation does not let Send use its Google Drive. A personal account may work."
2. Try twice more, a little later each time, when Google answers 500 to 504 at the start, the sharing or the opening
