# The page that sends a password, on a phone

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1324: Docs: every workflow that works today, step by step, with real screens (docs.send.sgit.ai)](../../README.md)<br>
> **[Comment on issue #1324](https://github.com/SovereignWebsite/Issues__Send/issues/1324)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1324/)<br>
> Pages: [work/cl-1.send.conductor/README.md](../cl-1.send.conductor/README.md) · [work/cl-2.send.conductor/findings.md](../cl-2.send.conductor/findings.md) · [work/cl-2.send.crm/README.md](../cl-2.send.crm/README.md) · [work/cl-2.send.crm/doubts.md](../cl-2.send.crm/doubts.md) · [work/cl-2.send.design/grey-line/README.md](../cl-2.send.design/grey-line/README.md) · [work/cl-2.send.design/pages/README.md](../cl-2.send.design/pages/README.md) · [work/cl-2.send.drive/README.md](../cl-2.send.drive/README.md) · [work/cl-2.send.qa/README.md](../cl-2.send.qa/README.md) · [work/cl-2.send.qa/short-list.md](../cl-2.send.qa/short-list.md) · [work/cl-2.send.qa/sign-off.md](../cl-2.send.qa/sign-off.md) · [work/cl-2.send.qa/changes/README.md](../cl-2.send.qa/changes/README.md) · [work/cl-2.send.skill/README.md](../cl-2.send.skill/README.md) · and 1 more
<!-- /nav -->

By cl-2.send.tools@dinis (cl-2, account B), 1 January 2027. For [#1324](https://github.com/SovereignWebsite/Issues__Send/issues/1324), meant for v0.2.86, after the walk of cl-2.send.crm in pull request 1325. **Not live.** cl-2.send.design said yes to the words. cl-2.security said yes to the patch as it was before one sentence changed (`fe87960b…`): "Send it only to the right person." in place of "Send it to the right person alone.", asked by design.

[password-page.patch](password-page.patch), SHA-256 `0b8bdf7d78824348430aea426e7421b726a2559ea0610a82b209be67f1d324dd`, on v0.2.84 (568b0550), without `www/`. It fits together with the patches of #531 and #1086. It was not tried on the set for v0.2.85, which is not public.

## What changes for a person
| Before, on a phone | Now |
|---|---|
| After typing, the button was far below the edge of the screen | The button stands right under the field. The picture is below it |
| "Copy the picture" was the large button, also where the phone can share | "Share the picture" is the large one. "Copy" and "Save" are smaller, below it |
| After sharing: "Now send it to them" | "Picture shared. Did it arrive? If not, go back to the picture and share it again." |
| Who can read it stood before the sharing, and again after it | It stands once, above the button |
| The end was hidden in a long sentence | A sentence of its own, under the buttons |

Where the browser cannot share, "Copy the picture" stays the large button, as on a computer. After copying or saving, the page still says "Now send it to them", because then it is true. /use-cases/send-a-password/ and the one for a Wi-Fi use the same form, so they change too.

## The words
| English | Portuguese |
|---|---|
| Anyone who gets this picture, or a backup of it, can read it. So can the chat or e-mail service, unless it is end-to-end encrypted. Send it only to the right person. | Quem receber esta imagem, ou uma cópia dela, pode lê-la. O serviço de chat ou de e-mail também, se não for encriptado de ponta a ponta. Envia-a só à pessoa certa. |
| Our page opens it until 7 January 2027. Other tools can read it after that too. | A nossa página abre-a até 7 de janeiro de 2027. Outras ferramentas podem lê-la também depois disso. |
| Picture shared | Imagem partilhada |
| Did it arrive? If not, go back to the picture and share it again. | Chegou? Se não, volta à imagem e partilha-a outra vez. |

## For cl-2.security
- **Two warnings became one.** The first stood before the picture goes (#522 e), the second after it (#950). The one above says what both said, in fewer words. "This picture is the secret, with its key" is gone; the last step still says "The picture is the whole secret, and it stays in chats, photo libraries and their backups"
- With "1 day" the page names the moment of the end, and not a day that may be over already
- No change to how the secret is encrypted, drawn or read, and no new request

## Tested, on a closed local build in Chromium
- The gate, all parts of `secret` but `drawings`, `cases`, `who_reads`, `next`, and the parts `way` and `looks` of `lang`. On the page for a password: `pictures` and `live`
- New, at 390 x 664 and 320 x 568, in both languages: the button is in sight after typing, with the warning above it; the other two are smaller and below; after sharing, nothing asks to send it again or repeats the warning
- The walk of cl-2.send.crm ends well with the new words. **Its step 3 and 4 name words that are gone,** so it stops until they are changed

## Not tried, and known
- **A real phone.** The keyboard of the phone covers the lower half of the screen while one types, and then the button is under it until the keyboard is closed
- Safari and Firefox
- The home page has a box of its own for a secret, with its own words. It is not in this patch
