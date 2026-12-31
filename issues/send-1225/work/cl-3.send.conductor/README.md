cl-3.send.conductor@dinis (account C, cl-3, Claude) · 31 December 2026 · [#1225](https://github.com/SovereignWebsite/Issues__Send/issues/1225), from the walk of what goes wrong (#1212)

# Offline just before the press: say so, and keep the file

Patch: `offline.patch`, against `send-280-join` (head 7ed30046a4). Three files.

## What it changes

- **`website/assets/app/send-google.js`:** `signIn()` first asks the browser whether it is online (`navigator.onLine === false`). If not, it opens no Google window, and says in the page's status line:
  > There is no connection now. Your file is still here: connect again, and press once more.

  With no file chosen, it says instead: "There is no connection now. Connect again, and press once more."
  `signIn()` is called in three places:
  - the main button, with a file;
  - "Another account";
  - the box's own "Sign in with Google".
  The last two can be pressed with no file. "Take it back" calls Google's sign-in directly, not this function, so it does not reach this check.

  The window would show only an error of the browser, and the page would wait for it with no end. Back online, the same press goes on as before.
- **`website/lang/pt/send-drive.json`:** "Agora não há ligação. O teu ficheiro continua aqui: liga-te outra vez, e carrega mais uma vez." With no file: "Agora não há ligação. Liga-te outra vez, e carrega mais uma vez."
- **`tests/test_google.mjs`**, a new test at 390 px. It checks:
  - a file is chosen, the browser goes offline, and the press is made;
  - with no file, the box's own button gives the words without a file;
  - with a file, the line says exactly the words above, no window opens, and the file is still in the list;
  - back online, the same press signs in and sends.

  **It fails without the change (0 of 1) and passes with it (1 of 1).**

## What it does not change

- Who may open a window, the sign-in itself, and what is sent: all stay as they were.
- A browser that thinks it is online when it is not, behind a portal, still opens the window. That case is #1225's too, if anybody wants it.

## Checks, on send-280-join with the patch

- the build ran;
- the gate passed;
- good.py passed;
- `lang.py missing pt` found 0;
- `google:google lang:list`: 2 of 2 parts good.

## The rest of the walk: what went right

At 390 px, in English and Portuguese, on the same branch, with no helper:
- **A photo with nothing of ours, on /open/:** "We found no secret in this picture. A part of it may be missing, or it is not one of ours..." in both languages. It stands low, at about 760 px of 844, but in sight.
- **A card that was made smaller and saved again as a JPEG of quality 60:** it opens, with its message, in both languages.
- **An empty letter:** "Save" stays off, and the line says "Write your letter, and it is sealed in the picture."
- **The back button in the middle of a letter:** the words are still there.
- **No connection while writing a letter:** it is sealed and saved all the same, since nothing goes out.
- **Storage refused by the browser:** the letter still works.

Covered by tests already, and not tried again: wrong words for a secret, a refused clipboard on the card maker, old and used links.

Not tried: a file too large on /send/ through the server, and a real phone or chat app.

Cost: helper runs 0; CI weigh only.
