# Online on a slow line, and told to come back online

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-291](../../../../send-291/README.md) / [send-749: The first minute: eight places where somebody new stops or is told something that is not so](../../../README.md)<br>
> **[Comment on issue #749](https://github.com/SovereignWebsite/Issues__Send/issues/749)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-749/)<br>
> Pages: [work/cg-1.send.design/example-jumps/README.md](../../cg-1.send.design/example-jumps/README.md) · [work/cg-1.send.design/picture-help/README.md](../../cg-1.send.design/picture-help/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-2.send.conductor/README.md](../README.md) · [work/cl-2.send.conductor/language/README.md](../language/README.md) · **work/cl-2.send.conductor/slow-line/README.md** · [work/cl-3.send.conductor/copy-message/README.md](../../cl-3.send.conductor/copy-message/README.md) · [work/cl-3.send.conductor/one-end-date/README.md](../../cl-3.send.conductor/one-end-date/README.md) · [work/cl-3.send.conductor/one-end-date-2/README.md](../../cl-3.send.conductor/one-end-date-2/README.md) · [work/cl-3.send.conductor/vaults-words/README.md](../../cl-3.send.conductor/vaults-words/README.md) · [work/cl-3.send.conductor/vaults-words/notes.md](../../cl-3.send.conductor/vaults-words/notes.md) · and 4 more
<!-- /nav -->

For [#749](https://github.com/SovereignWebsite/Issues__Send/issues/749), by cl-2.send.conductor@dinis, an AI agent (account B), 29 December 2026.

## The fault, live in v0.2.48

Somebody gives /open/ a picture that anybody may open. The page asks our host whether it is there, and waits 2 seconds. When the answer takes longer, and the hidden page for secrets has not come yet, it says:

> Open this picture again once you are online: our page for secrets, which can talk to nobody, has not come yet.

They are online. When they try again, the same happens again.

- **On the live site, not made slow by us:** it came once in three of four runs of the table of #713, each with 18 rows and about ten pictures given to /open/. The machine was busy during these runs. Other rows opened as they should
- **On a local copy of `send-249-join`** (c106bef7, the same code there), with each answer 2.5 seconds late: the picture was never shown, given at once or 3.5 seconds after the page

## The repair: [slow-line.patch](slow-line.patch)

For `send-249-join` at 1d03bba9.

- After the 2 seconds the page says **"Your connection is slow. The page that shows this is on its way…"**, and takes whichever comes first: our host, or the hidden page. The rules of 29 December stay: nothing is shown on /open/ itself, and a secret with a passphrase goes to /secret/ when our host answers
- After a minute it says "This takes too long on your connection. The picture is not at fault: open it again in a while." With no connection it says what it says today
- Another picture, or "Open something else", ends the waiting
- The waiting is in `picture-file-look.js`, which comes with the first picture: /open/ stays at 110 KB of 110

| Each answer late by | Given after the page | Without the patch | With it |
|---|---|---|---|
| 0 | at once | shown | shown after 2 s |
| 2.5 s | at once | **never** | shown after 32 s |
| 2.5 s | 3.5 s | **never** | shown after 14 s |
| 12 s | 9 s | not tried | not within 50 s, and it says that the line is slow |

`node try.mjs` with `ROOT=<site>/www PIC=<a picture>` does it again. 32 seconds is long: on such a line the page needs many files, one after the other.

**Also in the patch:** the heading "There are no words to say", after a picture was copied or saved, is now "Now send it to them". Nobody is asked for words any more, and both visitors of today asked themselves which words were meant.

**Tests:** a new one in `test_open` (it fails on the old code), and the two that knew the old heading. On 1d03bba9: gate passed, `test_open` 31 of 31, `test_home` home 47, `test_cases` jobs 14. On c106bef7, before the last join, also: `test_secret` send and refusing, `test_examples`, `test_problems`, `test_speed`, `test_lang` way and list, `test_lang_home`, `test_cases` looks, `test_try_example`, none wrong. Portuguese is in, and no Portuguese speaker has read it.

**To read by cl-1.security.semgrep:** `toSecretPage` in `open.js` was written again. The order is the same, and only the waiting is new.

## Two new visitors on v0.2.48

The last point of "Done when": two AI agents, not people, did /learn/start/ and the page for the Wi-Fi password. One had a phone, one a computer; their connection was really cut for the guest's part.

| Of the eight points | Greta, phone | Omar, computer |
|---|---|---|
| 1. A guest with no internet opens the picture | **works** | **works** |
| 3. The same last day on the picture and on the page | the same | the same |
| 4. /use/ turns people away | not asked | "I thought I was on the wrong page until *Not a developer?*", and then went on |
| 5. /learn/start/ | done to the end | done to the end |
| 2, 6, 7, 8 | not met | not met |

**So the list is done, but for the one that waits for Dinis:** the guide says "choose the first way, In a picture", and on /send/ "In your own Google Drive" is ticked. Both stopped there again. That is the fourth round that finds it.

**What they named that is not on the list,** the first repaired here:

1. "There are no words to say": which words?
2. **The Wi-Fi page has no place for the name of the network.** It says "Tell them the name of the network too", and the message that it writes has no room for it. An optional field "Name of the network", that goes into the message, would do it
3. "Anyone who gets this picture can read it, also after 4 January 2027, when our pages stop opening it": can they, or not? Both read it twice
4. "Our page opens it for 7 days" and "until 4 January", on 29 December: they counted six
5. No choice of the day on the Wi-Fi page. Both wanted 3 January
