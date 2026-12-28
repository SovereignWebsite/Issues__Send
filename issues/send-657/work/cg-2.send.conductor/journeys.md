# Find the file again

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-487](../../../send-487/README.md) / [send-657: Your files in Google Drive, like a file sharing service: a design brief for every account](../../README.md)<br>
> **[Comment on issue #657](https://github.com/SovereignWebsite/Issues__Send/issues/657)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-657/)<br>
> Pages: [work/cg-1.send.design/README.md](../cg-1.send.design/README.md) · **work/cg-2.send.conductor/journeys.md** · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md) · [work/cl-3.send.conductor/README.md](../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/visitor-1-nadia-phone.md](../cl-3.send.conductor/visitor-1-nadia-phone.md) · [work/cl-3.send.conductor/visitor-2-tomasz-computer.md](../cl-3.send.conductor/visitor-2-tomasz-computer.md) · [work/cl-3.send.conductor/visitor-3-ines-phone.md](../cl-3.send.conductor/visitor-3-ines-phone.md)
<!-- /nav -->

[Send 657, part 3](https://github.com/SovereignWebsite/Issues__Send/issues/657) · cg-2.send.conductor · 28 December 2026

Six journeys for one proposed Files page at `/sent/`. These are paper tests with invented files. The [site inventory](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/dev/website/data/features.json) describes a browser history today. The joined list, access checks and folder choices below are design proposals. Use pretend replies throughout.

**Start with the file and whether its link works.** A folder helps me find it. The next question is usually “Can I send this again?” Show the file name or date, then the link state, then the folder in details. Keep the current persona at the top of the tab. Show the connected Drive separately.

## 1. I sent a sketch on my phone. Can I find it on my laptop?

1. On the phone, Jo sends Boat.pdf as the Studio persona and chooses Drive for the file. Keep the receipt with Studio. Its file reference is A. On the laptop the active persona is Home.
2. Before Connect, say “Send and our other sites share this Google sign-in. They can see each other’s app files.” Cancel keeps local history usable. Connecting leaves Home selected.
3. Show Send first. A appears as “Encrypted file · 21 Dec · 2 MB”. Say “Home can’t open this file. Try the persona that sent it or open the original picture.” Offer **Choose persona** and **Open a picture**. Do not ask Jo to upload the file again.
4. Jo chooses Studio in this tab if available, or goes back to the phone. A different tab stays Home. With Studio’s matching record, A becomes Boat.pdf on the same row. Only **Preview** fetches the file for Send to open here. If preview fails, keep the row and offer Retry. If the original picture is used, open it without silently changing personas.
5. Expand **Other sites** once. Group known files by site, with name, date and Open there. For an unmarked item with no matching record, say “Another of our sites · site unknown”. Guess no destination. Offer no move, stop or delete on these rows. Hide persona files.

**Pass** when A appears once and Home never inherits Studio’s file name. Match the file reference, even if two dates and sizes are identical. A matching receipt with no usable key still cannot preview. While more results are coming, say “Still looking”. If the list fails, say “Couldn’t check Drive”. Only after a complete search may a local receipt say “Not found in this Drive”.

## 2. I want ten files in order

Jo selects ten sketches, including A, checks **10 selected**, then chooses **Organise**. Offer two places for the folder name before Jo types it.

| Choice | Beside the choice | After choosing Harbour |
|---|---|---|
| In Studio | Follows this persona. No folder in the Drive app. Google may see the name if the persona is stored there. | Save ten references in Studio. Home stays unchanged. |
| In Drive | Google can read this folder name. You can also see it in Drive. | Only offer a move when supported. Check the destination and warn if access could change. |

Prefer Studio for the first trial. Cancel changes nothing. For a pretend Drive move with eight successes and two failures, show “8 moved · 2 left here”. Select only the two for Retry. Check ten distinct files in Harbour afterwards. Do not claim the move works with today’s permission.

## 3. Who can open the sketch?

Jo opens A → **Details**. Show two separate answers.

- **Can someone fetch the file?** With a confirmed public link, say “Anyone with the link can fetch the encrypted file.” With incomplete permissions, say “We can’t check who has access.” Offer Retry.
- **Can someone open it?** For this example the original share picture contains what is needed. Say “Anyone with that picture can open the file while the link works.” If the sending record is missing, say “We don’t know how this was shared.”

A date of Jo’s own visit proves nothing about the recipient. Leave out recipient counts. Never infer “Only you” from a missing link.

## 4. I sent the wrong sketch

From A’s details choose **Stop the link**. Show Boat.pdf, date and size again. “This stops new downloads through this link. Copies already saved will still work.” Keep **Cancel** first. Forgetting local history and putting a file in the bin are different jobs.

On confirm, request removal of that link, then check access again. While checking, prevent a second request. If the reply is lost, show “Couldn’t confirm. Check again.” Check before retrying a change. Once confirmed, show **Link stopped**. Keep A and its preview for Jo if still available. Other permissions may remain. Cancel and failure must never show success.

## 5. There is no room for the next file

Jo tries to send Pier.pdf, 3 MB. Pretend Drive reports 1 MB free. Say “This file needs 3 MB. Drive has 1 MB free.” Offer **Choose another place** or **Try again** after making room. Keep the selection while the page is open. Never switch storage for Jo.

If no limit is returned, leave out the estimate. On an actual refusal, show the reason supplied. A failed upload creates no sent row or share picture. On retry, check for an earlier success before sending again. End with one receipt and one working share action. Stopping a link does not promise free space.

## 6. A colleague asks for last week’s file

On Monday 28 December, Jo searches Studio for Boat and filters to 21–27 December. Return A and a second Boat.pdf, B, sent on 23 December. Show both dates. Keep results marked incomplete until all pages arrive. No matches? Offer **Clear filters** before suggesting another persona.

Jo previews the red boat in A. B shows a blue boat. After journey 4, A says **Link stopped**. Offer **Send again** with a fresh choice of recipient and place. Never revive the stopped link. Cancel returns to the same search. If A still has a working link and the original share picture is available, offer **Share picture again** with the warning from journey 3. Check B stays untouched.

## Words to try at the decision

| English | Português |
|---|---|
| Choose persona in this tab | Escolher persona neste separador |
| Send and our other sites share this Google sign-in. They can see each other’s app files. | O Send e os nossos outros sites partilham este início de sessão com a Google. Cada site pode ver os ficheiros das outras aplicações. |
| This persona can’t open this file. Try the one that sent it. | Esta persona não consegue abrir o ficheiro. Experimente a que o enviou. |
| Google can read this folder name. | A Google pode ler o nome desta pasta. |
| Check who has access | Ver quem tem acesso |
| Stop the link | Desativar a ligação |
| Copies already saved will still work. | As cópias já guardadas continuam a funcionar. |
| Choose another place | Escolher outro local |
| Share picture again | Voltar a partilhar a imagem |

## Checks for the clickable designs

Try each journey in both languages at 320, 390 and 1280 pixels, in light and dark, then with double text. Keep the warning beside the action when the line wraps. Use Tab and Enter without a pointer. Escape must return focus to the row that opened the dialogue. Announce partial results and errors without moving focus. Check the same result with motion reduced. These are checks to run on a design. No browser, real account or Drive call was used here.
