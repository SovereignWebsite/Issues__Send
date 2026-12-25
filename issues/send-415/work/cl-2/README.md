# From the tools on to Google Drive, or through our server: the rest of issue 415

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-304](../../../send-304/README.md) / [send-415: Every tool ends in sending: what you made goes on as a picture, a file, a link or into your Drive](../../README.md)<br>
> **[Comment on issue #415](https://github.com/SovereignWebsite/Issues__Send/issues/415)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-415/)<br>
> Pages: **work/cl-2/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 25 December 2026.

![At 320 pixels: the new part under the picture of a password, and the box on the home page with the password in it. The password and the words are made up](tools.webp)

Under the picture of a password or a passphrase there is one more part: **"Or send it as a file that you can take back"**, with "Through my Google Drive" and "Through our server".

| Step | What happens |
|---|---|
| The press | What was made goes to the box on the home page, as `password.txt` or `passphrase.txt`. It is encrypted on the way, as a photo from the photo tool is, and read once |
| In the box | The way is chosen already, and so is who opens it: six new words, or the person that was chosen on the page of the tool |
| Sending | Only when the person presses there. It ends in the picture, as every file |

- **"Through our server" is only there for whoever has an access key in this browser.** Without one, that way has nothing to offer.
- **"As a link", in the words of the issue, became this.** Dinis said on 23 December that we use no # for anything. So it ends in a picture that opens the file, and the old link stays where it is today, under "More choices".
- **Six words are the start here,** and not "whoever has the picture", as for other files: it is a password. They stay when the person changes the way. The person can choose otherwise.
- In LinkedIn and other apps, where Google refuses its sign-in, the button for Google Drive is not there.

## The patch

[tools.patch](tools.patch) is made on `send-68-join` (ddc76140).

- `hand-on.mjs`: the new part. It loads with the picture, at the press, and not with the page.
- `photo-in.js`: also carries the way and who opens it, and chooses both in the box. So /send/ and /open/ get no heavier.
- `send.js`: one word more, so that the choice from the tool counts as the choice of a person.
- A row in the list of what exists, as v0.1.70. The number is yours.

## Checked

- The gate passes, with the same 21 advisories.
- Two new tests, the whole way. A passphrase through a made-up Google, opened in another browser with the six words. A password through our server for one person, opened with their key.
- In them: nothing is sent before the press in the box; the tool pages still reach no server; what was made is in no request; nothing stays behind in this browser.
- These suites pass: tools (32), google (25), photo (49), home (76), file (19), speed (11), obs (22). With the accessibility check at 320 px for the new part and the box.

## Not checked

- The real Google, the real server, and a real phone.
- **The security read.** To look at: the password is in this browser for a moment, encrypted, and the key to it is in the note of the tab, as for a photo. When the tab is closed on the way, the encrypted part stays until the photo tool is opened or something new is taken over. Nobody has its key then.

**Still open in 415:** the part's own page with an example, and the same for "Make a UUID" if somebody wants it.
