# First-time visitor on a phone (390x844): four faults on send.sgit.ai (v0.2.42 beta), 28 Dec 2026

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../../send-222/README.md) / [send-291: The documentation of Send: one complete site, looked after in rounds until it is good](../../../README.md)<br>
> **[Comment on issue #291](https://github.com/SovereignWebsite/Issues__Send/issues/291)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-291/)<br>
> Pages: [work/cl-2/README.md](../../cl-2/README.md) · [work/cl-2/live-v0.2.0/README.md](../../cl-2/live-v0.2.0/README.md) · [work/cl-2/short-lists/README.md](../../cl-2/short-lists/README.md) · [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/visitor-1-phone.md](../visitor-1-phone.md) · [work/cl-3.send.conductor/visitor-2-computer.md](../visitor-2-computer.md) · [work/cl-3.send.conductor/visitor-3-phone.md](../visitor-3-phone.md) · [work/cl-3.send.conductor/agents/README.md](../agents/README.md) · [work/cl-3.send.conductor/agents/visitor-1-every-path.md](../agents/visitor-1-every-path.md) · [work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md](../agents/visitor-2-person-and-agent.md) · [work/cl-3.send.conductor/examples/README.md](../examples/README.md) · [work/cl-3.send.conductor/examples/report.md](../examples/report.md) · and 19 more
<!-- /nav -->

All content was made up. Screenshots are in this folder.

| Fault | Message shown | Help linked? | On /learn/problems/? | Fix worked? / recovered? |
|---|---|---|---|---|
| 1. Secret picture shrunk to 300 px, given to /open/ | None. It opened with the right words (PNG and JPEG). 250 px and 200 px opened too | n/a | n/a | No fault to recover from |
| 1b. Same, 150 px | "There may be a code in this picture, but we could not read it. Is it the right one? Open it large in your chat, save it, and choose the saved one. If that does not help, ask for it again, as a file or as text." | Yes, "What you can do" to #picture | First sentence: yes | Yes: the full picture opened |
| 1c. Same, 100 px, 60 px, or bottom 40% cut off | "This is not one of our pictures: we found no secret in it." (same advice after it) | Yes, to #picture | First sentence: yes | Full picture opens. A cut one cannot be repaired, as the help says |
| 2a. Wrong words, secret picture (/secret/) | "It did not open. Check each word, and the order, with the sender. If the sender made up their own passphrase, capitals and signs count too. If all of it is right, ask for a new picture." Button becomes "Try again" | **No** | Only the first two sentences | Yes: typed the right words, pressed "Try again" |
| 2b. Wrong words, file picture (/open/) | "It did not open. Check each word, and the order, with the sender. If all of it is right, it was changed on the way: ask for a new one." | Yes, to #passphrase | Only the first two sentences | Advice fits |
| 3. File picture (passphrase) given to /secret/ (2 pictures of 2 tried) | "There may be more than one code in this picture. Nothing was opened. Tap one of the pictures first, so that you see it alone, and take the screenshot then. If you are not sure which one is for you, ask the sender." **Wrong: it is one picture with one file** | Yes, to #picture | **No** | The message's own advice cannot help. Recovered only by going to /open/, which asked for the words and opened the file |
| 4. File for one person's key, second browser, /open/ | "This file is encrypted for one person, and their key is not in this browser." It gives the key's fingerprint, three questions, and a box to bring the key back | Yes, to #other-key | Yes, exact | Yes, both ways: in the first browser, and in the second with the backup file and its words |
| 4b. Same picture on /secret/ | The same "more than one code" message as fault 3 | Yes, to #picture | **No** | Only by going to /open/ |

## Proposals

1. **/secret/ given a file picture: open it.** The page already has the picture, so hand it to /open/. If that cannot be done, say:
   "This picture holds a file, not a secret. Nothing was opened here." with a button "Open it on Open".
2. **Until then, add to /learn/problems/#picture**, under "You see one of these":
   "There may be more than one code in this picture. Nothing was opened."
   and under "What to do":
   "Is it one picture, with "A file for you" on it? Then choose it on Open, not on the page for secrets."
3. **Wrong words on /secret/:** add the link "What you can do" to /learn/problems/#passphrase, as /open/ has.
4. **/learn/problems/#passphrase, "You see":** quote both messages in full:
   "It did not open. Check each word, and the order, with the sender. If the sender made up their own passphrase, capitals and signs count too. If all of it is right, ask for a new picture."
   "It did not open. Check each word, and the order, with the sender. If all of it is right, it was changed on the way: ask for a new one."
5. **A picture of ours that is too small** (when the page can tell from its size): replace "This is not one of our pictures: we found no secret in it." with
   "This picture is very small, so we could not read it. Open it large in your chat, save it, and choose the saved one."
   The help page already quotes "This picture is very small, so we could not read it.", but I did not see it even at 60 px.
6. **/learn/problems/#other-key:** change "Make a new key, give the sender your new link, and ask them to send it again." to
   "Make a new key, give the sender your new key picture, and ask them to send it again."
   (/keys/ gave me a picture to hand over; I saw no link there.)

## Noticed on the way (not one of the four faults)

- On /send/, after choosing a file, the main button was "Sign in with Google and send". "In a picture" had to be tapped first.

## Limits of this test

- Shrinking was a canvas redraw in the browser, not a real chat. One drawing design only. Width between 150 and 200 px was not narrowed down.
- Real phone screenshots, "Paste picture", links and the letter cases were not tried.

## Screenshots

- Fault 1: 1-made.jpg, 1-small300-opened.jpg, 1-secret-150.jpg, 1-secret-100.jpg, 1-secret-1200-cut.jpg
- Fault 2: 2-full-wrong.jpg, 2-full-right.jpg, 2-file-wrong.jpg
- Fault 3: 3-made.jpg, 3-on-secret.jpg, 3-on-open.jpg, 3-open-opened.jpg
- Fault 4: 4-key-made.jpg, 4-send-person.jpg, 4-second-open.jpg, 4-second-secret.jpg, 4-owner-opens.jpg, 4-second-restored.jpg
