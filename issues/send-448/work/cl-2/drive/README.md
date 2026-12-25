# "Drive connected": point 3 of issue 448

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-418](../../../../send-418/README.md) / [send-448: On a phone, send a photo through Drive and open it from a picture](../../../README.md)<br>
> **[Comment on issue #448](https://github.com/SovereignWebsite/Issues__Send/issues/448)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-448/)<br>
> Pages: [work/README.md](../../README.md) · [work/cl-2/README.md](../README.md) · **work/cl-2/drive/README.md** · [work/cl-2/sent/README.md](../sent/README.md)
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 25 December 2026.

![On a phone: the menu "Drive connected" on the home page, and at 320 pixels with a very long address. All names are made up](menu.webp)

Before, the name and "Sign out" stood in the bar of the box. The address of the account was in the page, and hidden. Now the bar says "Drive connected", and a press opens a menu.

| A person wants to | What there is |
|---|---|
| Know which account it is | Photo, name and address in the menu |
| Check that before sending | A line under the ways, once a file is chosen: "It goes to the Drive of maren@example.com" |
| See the files | "See them in Drive" searches Drive for the name that Send gives its files |
| Use another one | "Use another account": Google asks which one. Who closes that window or says no keeps the first account |
| Stop | "Disconnect" ends the sign-in at Google too, as "Sign out" did. It removes no file |

## What a person should know

- **Several accounts in one browser:** the link to Drive can open with another account. We could put the address in the link, but the account is in no address today, and I kept it so. The menu says it.
- **After a change of account** the sign-in of the first one is forgotten here, and ends at Google within the hour. We do not end it at once: with the same account chosen again, that would end the new sign-in too.
- **If Google does not say who it is,** the menu says that. Sending works all the same.

## The patch

[drive-menu.patch](drive-menu.patch) is made on `send-66-join` (1b68928d).

- New: `website/assets/app/drive-menu.js`. It loads after a sign-in, and never before.
- **The pages are lighter, not heavier:** /open/ goes to 110.42 KB and /secret/share/ to 125.39 KB. The styles of the menu are in `send-file.css`, which loads late.
- `google.js`: signing in can ask for another account, and "who is it" is asked once for each sign-in.
- A row in the list of what exists, as v0.1.67. The number is yours.

## Checked

- The gate passes, with the same 21 advisories.
- The suite google passes with 3 new tests: a "no" at the second sign-in, another account with an address of 77 letters, the menu inside the screen at 320 px, the file sent with the new sign-in, the account kept nowhere and in no address, the keyboard, and an account that Google does not name. With the accessibility check.
- These suites pass too: file, home, speed, inside, sent. On `send-64-join` also free, access, problems and device.
- The test "sign-in that goes wrong" failed once in six runs, while it waited for a token to be given back. The five runs after that were good, and four without the patch. I saw this one fail on a slow machine before.

## Not checked

- **The real Google.** The one in the tests is made up. To look at with a real account: that Google shows the choice of accounts, and that the search in Drive finds the files.
- A real phone, and the security read.
