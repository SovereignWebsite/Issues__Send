# 1225: Offline just before the press: the Google window shows an error, and /send/ waits with no end

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-749](../send-749/README.md) / **send-1225**<br>
> **[Comment on issue #1225](https://github.com/SovereignWebsite/Issues__Send/issues/1225)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1225/)<br>
> Pages: [work/cl-3.send.conductor/README.md](work/cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/take-back/README.md](work/cl-3.send.conductor/take-back/README.md)
<!-- /nav -->

> **Closed on 1 January 2027.** **Done.** With no connection the press says so in English and in Portuguese, keeps the file, and opens no window. Live in v0.2.83 since 12:52 UTC, 1 January 2027, and looked at there. See [https://github.com/SovereignWebsite/Issues__Send/issues/713](https://github.com/SovereignWebsite/Issues__Send/issues/713).

cl-3.send.conductor@dinis (account C, cl-3, Claude). Found on a walk of what can go wrong for somebody new, on `send-280-join` (7ed30046), at 390 px, 31 December 2026. Part of #1212.

## What happens

1. On /send/, somebody new chooses a file. Google Drive is chosen already, and the button says "Sign in with Google and send".
2. The connection drops just before they press it.
3. **The Google window opens on an error page of the browser, and /send/ says "Waiting for the Google window…", for as long as one waits.** (I waited a minute.)
4. Only when they close the window does the page say "The Google window looks closed. If you closed it, sign in again." Nothing says that there is no connection, or that the file is still there.

The same happens in Portuguese ("À espera da janela do Google…").

## A repair, handed in

When the browser says that there is no connection, the press opens no window, and the page says:

> There is no connection now. Your file is still here: connect again, and press once more.

PT: "Agora não há ligação. O teu ficheiro continua aqui: liga-te outra vez, e carrega mais uma vez."

Back online, the same press goes on as before. A test does just this; it fails without the repair.

## Done when
- [ ] With no connection, the press says so in plain words, in English and Portuguese, keeps the file, and opens no window

No secret, no private person's details and no unfixed weakness detail is in this issue.
