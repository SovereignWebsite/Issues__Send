# "What you sent": point 4 of issue 448

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-418](../../../../send-418/README.md) / [send-448: On a phone, send a photo through Drive and open it from a picture](../../../README.md)<br>
> **[Comment on issue #448](https://github.com/SovereignWebsite/Issues__Send/issues/448)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-448/)<br>
> Pages: [work/README.md](../../README.md) · [work/cl-2/README.md](../README.md) · [work/cl-2/drive/README.md](../drive/README.md) · **work/cl-2/sent/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 25 December 2026.

![On a phone: the page What you sent, with three made-up files. Each one has its day, its size, its place, how long it works, and its buttons](phone.webp)

A page of its own, `/sent/`, with the files that this browser sent. People reach it from the page after a sending, from the menu under "Keys and contacts", and from Keys.

| What the issue asks | What the page does |
|---|---|
| Recent files, with date and destination | The newest first, 20 at once, then "Show all". Each has its day, size, and our server or "your Google Drive" |
| If it still works | It says the end that was noted at sending. "Check if they still work" asks our server, with one press |
| Share again | Makes the same picture again, with Share on a phone, Copy and Save |
| Explain what cannot be done | One sentence each: a passphrase or one person, no access key, a file in Google Drive, ended, stopped |
| Keep keys hidden | No key is on this page. The tests look for them in it |
| Forget here is not stop | Two buttons, two questions. "Forget it here" says that it stops nothing |
| Never sync | The page asks nobody anything until the press |

## What a person should know

- **Google Drive:** we do not ask Google if a file is still there. The page links to the file in the person's own Drive, to stop it there.
- **The free sending without an access key:** such a file cannot be stopped from here, as today. The page says so, and when it ends.
- **Files sent before this version** have no end noted. The page says that it does not know, until one presses the check.
- **Not in the list:** secrets, and files that are whole inside a picture. This browser keeps nothing of them, and the page says so.
- **Whoever uses the browser can see the list,** as on Keys today. The page says that too.
- The check tells our server the addresses of the files, all in one go, and never a key. It counts as no download.

## The patch

[sent.patch](sent.patch) is made on `send-61-join` (f14847f3). It also applies on `send-61-photo-tool` (4f4ae1ed). It does not apply on `send-61-words` alone, where one line of `ci.yml` differs.

- New: `website/pages/sent/index.html`, `website/assets/app/sent.js`, `tests/test_sent.mjs` with its line in the CI list, and a row in the list of what exists (as v0.1.62; the number is yours).
- At sending, the entry in the keyring also notes the end and the most downloads. Nothing else is kept that was not kept before.
- `keys-picture.js` has "Share the picture" on phones now, so Keys has it too.
- Two pages were at their limit of weight, so three comments in the code are shorter.

## Checked

- The gate passes, with the same 21 advisories as before.
- The 9 new tests pass, with the accessibility check, at 1280, 390 and 320 px. Among them: the picture from "Share again" opens the file in another browser, byte for byte; a stopped file is gone from the server; a file that was forgotten here is still there; a name with HTML in it stays a name.
- These suites pass too: keys_picture, google, policy, device, access, app, file, modes, problems, obs, badges, free, speed, home, agents.

## Not checked

- A real phone, a real Google Drive and the real server. The server in the tests is the pinned release, in memory, and the Drive entries are made up.
- The other suites did not run here. GitHub runs them all.
- No security read yet. What to look at: the link to Google Drive, and that one press gives our server several addresses together.
