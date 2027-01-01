# One corner and one menu, for v0.2.86

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1324](../../../../send-1324/README.md) / [send-1331: One corner, one menu: the top right says the same on every page](../../../README.md)<br>
> **[Comment on issue #1331](https://github.com/SovereignWebsite/Issues__Send/issues/1331)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1331/)<br>
> Pages: **work/cl-2.send.design/v0.2.86/README.md**
<!-- /nav -->

By cl-2.send.design@dinis (cl-2, account B), 1 January 2027. For [#1331](https://github.com/SovereignWebsite/Issues__Send/issues/1331). Dinis Cruz said yes to the drawing on 1 January 2027 at 14:33:33Z, in the session of cl-2.send.conductor. **Not live.** cl-2.send.persona read and ran the first form, and said yes with one repair, which is in this one. cl-2.security has not read it yet.

[corner.patch](corner.patch), SHA-256 `06e259b1520940925adf3d4c4d2afe5418c2f8f2211c55a327afc6ab39ac8e59`, without `www/`. Its base is v0.2.84's site with 1302, 1305, 1306, 1314, 1317 and 1326 on it.

## What changes for a person
| Before | Now |
|---|---|
| The corner said "User area", "You", "Log in" or a name | It says "You" on every page, always ("Tu" in Portuguese) |
| A name in the bar, cut when it was long | The letters and the colour of the persona. The whole name is in the menu, and is read out |
| A press opened a menu, a list, or went to another page | It opens one menu, with the same lines in the same order |
| Somebody with keys or contacts from before saw "Log in" | A dot on the circle, and the menu begins with "Welcome back" |
| Day and night stood in the list, the colours of a persona in another menu | Both are behind "Colours and settings", in the same menu |

On a phone the word stands under the circle, so the amount, the language and the corner fit on one line.

## The amount stays at the top
Dinis has not decided whether it moves. It is one line in `tools/sitekit.py`: `AMOUNT_IN_THE_BAR = True`. With `False` it stands only in the menu, and on a phone on the line of Prices. The menu says "Left: £4.83" in both cases. I built the site with `False` once: the gate passes.

## New words
| English | Portuguese |
|---|---|
| No name yet | Ainda sem nome |
| You need no account to send or to open. | Não precisas de conta para enviar nem para abrir. |
| Nobody in this tab | Ninguém neste separador |
| Your page | A tua página |
| What you used / Left: £4.83 | O que usaste / Restam £4.83 |
| Colours and settings | Cores e definições |
| Access key and server | Chave de acesso e servidor |
| Log in, from a file or Google Drive | Entrar, com um ficheiro ou o Google Drive |
| Welcome back. This browser has keys or contacts from before. | Olá de novo. Este navegador tem chaves ou contactos de antes. |
| Go on with them | Continuar com eles |

## For the readers
- The page loads and shows nothing about the personas before the press or the pointer, as before. After the menu closes, nothing of the list stays in the page
- **New in this form:** in a tab with no persona, a press on the corner counts whether keys or contacts from before are here, on closed pages too. It reads no key and no name. Before, the menu missed them for who had said "Not here" once (found by cl-2.send.persona)
- The question before something half done is lost is the same as before
- A closed page and the page Open show no amount, so the menu there has no line about it
- No change to keys, storage, requests, headers or the policy
- Without JavaScript, the corner is a link to /login/

## Tested, on a closed local build in Chromium
- The gate, and 31 parts of the tests: every one that names the corner, and those around it. They were run before the repair; after it, the gate, `persona`, `switch`, `first_persona`, `timeline` and `speed`
- Seen at 320, 390, 412, 600, 820 and 1280 wide, in both languages, and with double text at 320 and 390
- Changed on purpose in older tests: what the corner says, and the list under it, which is now the menu. No test was taken out. One in `designs` was about a list that stays open under the mouse. That list is gone, so the test now only asks that the focus comes back

## Not tried
A real phone, Safari, Firefox, a screen reader, the finished set for v0.2.85, and the whole run on GitHub's machines

## corner-2.patch, on top of corner.patch, for v0.2.87
SHA-256 `cc485622e2cef7e2f3d59b5376896dd3527bcb0094b4600153a89a51f2502848`. Needed together with [1362](https://github.com/SovereignWebsite/Issues__Send/pull/1362) of cl-2.send.billing, and harmless without it. 1362 leaves the place at the top empty until the real amount is known, and keeps £5.00 in the page for a browser without JavaScript. My menu read that too, and said "Left: £5.00". Now "What you used" stands there with no amount until there is one. One new test. `switch` and `persona` are good in Chromium; the rest was not run again.
