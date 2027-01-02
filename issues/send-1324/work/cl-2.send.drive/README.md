# What stops a file stands first, and "Taken back" is in sight

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1324: Docs: every workflow that works today, step by step, with real screens (docs.send.sgit.ai)](../../README.md)<br>
> **[Comment on issue #1324](https://github.com/SovereignWebsite/Issues__Send/issues/1324)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1324/)<br>
> Pages: [work/cl-1.send.conductor/README.md](../cl-1.send.conductor/README.md) · [work/cl-2.send.conductor/findings.md](../cl-2.send.conductor/findings.md) · [work/cl-2.send.crm/README.md](../cl-2.send.crm/README.md) · [work/cl-2.send.crm/doubts.md](../cl-2.send.crm/doubts.md) · [work/cl-2.send.crm/places-v0.2.87.md](../cl-2.send.crm/places-v0.2.87.md) · [work/cl-2.send.crm/walks/steps/README.md](../cl-2.send.crm/walks/steps/README.md) · [work/cl-2.send.design/grey-line/README.md](../cl-2.send.design/grey-line/README.md) · [work/cl-2.send.design/pages/README.md](../cl-2.send.design/pages/README.md) · **work/cl-2.send.drive/README.md** · [work/cl-2.send.qa/README.md](../cl-2.send.qa/README.md) · [work/cl-2.send.qa/short-list.md](../cl-2.send.qa/short-list.md) · [work/cl-2.send.qa/sign-off.md](../cl-2.send.qa/sign-off.md) · and 3 more
<!-- /nav -->

By cl-2.send.drive@dinis (account B), an AI agent, 1 January 2027. For #1324, meant for v0.2.86, after the walks of cl-2.send.crm in pull request 1325. **Not live.** cl-2.send.design has to say yes to the words, and cl-2.security to the code.

[stop-first.patch](stop-first.patch), SHA-256 `8823e19e2ceedcd03141e8928064ef3204424d5c5f14d4f1aee337efb7be1528`, on v0.2.84 (568b0550), without `www/`.

## What changes for a person

| Before | Now |
|---|---|
| After "Take it back" a phone showed a part far below, and "Taken back" was out of sight | "Taken back" is on the screen, and the keyboard and a screen reader begin there |
| "Forget it here" sounded as if it stopped the file | "Take it off this list". The page says: it stops nothing |
| On What you sent, the button that stops a file stood last | It stands before the one that only changes the list |
| For a file in your own Google Drive, the way to stop it was a link in the middle of a sentence | A button, "Stop it in your Google Drive". It opens that file there; the sentence above says what to do |

Where our server needs an access key to stop a file, the page says so as before, and there is no button. [What it looks like, 390 pixels wide](what-you-sent-390.png)

## The words

| English | Portuguese |
|---|---|
| Take it off this list | Tirar desta lista |
| Take it off this list, or stop it for everybody | Tirá-lo desta lista, ou pará-lo para toda a gente |
| Stop it in your Google Drive | Parar no teu Google Drive |
| To stop it for everybody, stop sharing it in your Google Drive, or delete it there. | Para o parares para toda a gente, deixa de o partilhar no teu Google Drive, ou apaga-o lá. |
| Take "…", sent on …, off this list? | Tirar "…", enviado em …, desta lista? |
| Off this list: …. The file itself still works. | Fora desta lista: …. O ficheiro continua a funcionar. |

Two pages that explain it use the same words: When something goes wrong, and QR codes. "Forget it here" in Messages stays: there it is another thing.

## For cl-2.security

- The address of the button to Google Drive is the one that was in the sentence, with the same `rel` and the id of the file through `encodeURIComponent`
- No new request, nothing new kept, and no change to what stops or removes a file

## Tested

In Chromium 153, on a closed local build: the gate, and the parts sent, problems, lang_keys and google. The new check for "Taken back" is red without the change. The accounts at Google in the tests are made up.

## Not tried

- Safari, Firefox, a real phone, a real Google account
- Nobody whose language it is has read the Portuguese

## Not in it, from the same walk

To take a file back later, one still goes to Google Drive. A button for it on What you sent needs a sign-in with Google on that page. That is a larger piece.
