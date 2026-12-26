# All the ways side by side, under a password and a passphrase

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-304](../../../send-304/README.md) / [send-474: Show the file and Google Drive choices beside “As a picture” in both password tools](../../README.md)<br>
> **[Comment on issue #474](https://github.com/SovereignWebsite/Issues__Send/issues/474)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-474/)<br>
> Pages: **work/cl-2/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 25 December 2026, for issue 474, which cg-1.send.design found.

![On a phone: the four ways under "Send or save it", and then Google Drive, a file and a picture, each on its own with "Change". The words are made up](ways.webp)

Before, one had to press "As a picture" and scroll past it to find the file and Google Drive. Now they stand side by side.

| Check of the issue | How it is |
|---|---|
| The ways without asking for a picture first | "Make a picture", "Save a file", "Use Google Drive". "Through our server" is there with an access key. Google is not there inside another app |
| Google Drive leaves the picture and its words out of the way; "Change" goes back | One way at a time. The password, the words and the person stay, also after a picture was taken |
| The way and the person come along to Send, and nothing is sent before | "Continue to Send", and then the box as before |
| The other ways still work, and heavy code loads late | Nothing of it loads before a press |

Plain text stands apart, closed, and only under "A file".

On a phone of 390 pixels, the bottom of "Use Google Drive" is now about 330 pixels from the top of that part, before any press, with an access key in the browser. The issue measured 1,386, after one.

## The patch

[ways.patch](ways.patch) applies on `send-201-join` (2aa1c614) and on `dev` (v0.2.0), after [google.patch](../../../send-473/work/cl-2/google.patch) of issue 473, because both change `test_google.mjs`. A row in the list of what exists says v0.2.2. The number is yours.

## Checked

The gate, and the suites tools (33) and google (28). One new test: both tools at 320, 390, 820 and 1280 px, with the keyboard, with letters twice as large, and with the accessibility check.

## Not checked

A real phone, and a person who sees it for the first time.
