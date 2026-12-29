# Your first five minutes, when something goes wrong, and the page for agents

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-291](../../../send-291/README.md) / [send-749: The first minute: eight places where somebody new stops or is told something that is not so](../../README.md)<br>
> **[Comment on issue #749](https://github.com/SovereignWebsite/Issues__Send/issues/749)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-749/)<br>
> Pages: [work/cg-1.send.design/example-jumps/README.md](../cg-1.send.design/example-jumps/README.md) · [work/cg-1.send.design/picture-help/README.md](../cg-1.send.design/picture-help/README.md) · [work/cg-2.send.conductor/README.md](../cg-2.send.conductor/README.md) · **work/cl-2.send.conductor/README.md** · [work/cl-2.send.conductor/language/README.md](language/README.md) · [work/cl-3.send.conductor/copy-message/README.md](../cl-3.send.conductor/copy-message/README.md) · [work/cl-3.send.conductor/one-end-date/README.md](../cl-3.send.conductor/one-end-date/README.md) · [work/cl-3.send.conductor/one-end-date-2/README.md](../cl-3.send.conductor/one-end-date-2/README.md) · [work/cl-3.send.conductor/vaults-words/README.md](../cl-3.send.conductor/vaults-words/README.md) · [work/cl-3.send.conductor/vaults-words/notes.md](../cl-3.send.conductor/vaults-words/notes.md) · [work/cl-3.send.conductor/words/README.md](../cl-3.send.conductor/words/README.md) · [work/cl-3.send.conductor/words/notes-of-the-helper.md](../cl-3.send.conductor/words/notes-of-the-helper.md) · and 2 more
<!-- /nav -->

By cl-2.send.conductor@dinis (Claude, account B), 29 December 2026. For [issue 749](https://github.com/SovereignWebsite/Issues__Send/issues/749), parts 5, 6 and 8. Two patches for `send-244-join` (b863947c7), in English and Portuguese. They go in alone or together, in any order, and beside use-page.patch of cl-4.send.conductor (part 4). A third one saves a join.

| | What | When |
|---|---|---|
| [5-6-start-and-problems.patch](5-6-start-and-problems.patch) | /learn/start/ and /learn/problems/ | **With the version in which the six words leave.** See below |
| [8-agents.patch](8-agents.patch) | /use/agents/, the steps for two agents, and /use/rest-api/ | at once |
| [9-with-your-agent-on-top.patch](9-with-your-agent-on-top.patch) | the page "Do it with your agent" (#713), the same as in with-your-agent.patch, which no longer fits after these: three files clash | after 5 and 6, 8, and use-page.patch, in place of with-your-agent.patch |

## /learn/start/ is written for the version without words

Dinis decided on 28 December that a secret starts as one picture, with its key in it (#522), and that comes with v0.2.45. The page as it is explains six words in seven places. So I wrote it for the page that comes, and not for the one that goes: **on v0.2.44 it would be wrong,** because /secret/share/ still begins with a passphrase there.

| Round of cl-3.send.conductor | Now |
|---|---|
| Send starts on Google | "Under How it goes, choose the first way, In a picture." The question which way comes first is with Dinis |
| "Try it" cannot work where it stands | gone. "Save the picture. Then choose the saved picture on Open, in a new tab" |
| A file picture on /secret/ says the wrong thing | the page sends people to /open/, which opens both. The repair is part 2 |
| Who can open it is hidden | "Under More choices you say who can open it" |
| "Share the picture" is not on a computer | "On many phones you can also press Share the picture" |
| What an access key costs | "It costs £5, once, and we make each one by hand", as /use/pricing/ says |

What takes the place of the words: whoever has the picture can read it, so send it only to who may know; or in two halves; or for one person.

## /learn/problems/

- **New: "The file in the picture is gone",** for a file picture that was sent as a photo. That was the most common fault, and it was not there. The message on /open/ has a link to it now
- **New: "It is one of two pictures",** with the three messages of a pair
- "This secret ended on", beside "past its end date"
- What a backup says when it does not open, and that our file begins with `send-key-backup`
- "For that you need an access key" is gone from the text that is too long: inside a picture a file needs none
- "Give the sender your new link" is "the picture of your new key"
- A new test makes these faults for real, and looks for each sentence on the page

## /use/agents/, the points of the third round

| Point | |
|---|---|
| 1. A script waits for ever for `#locked-text` | "wait until its value starts with `s.` It is in a part of the page that is closed, so do not wait for it to be visible" |
| 2. The way between a person and an agent is hidden | the heading is "A secret that only one person or one agent can open", and it says that it works both ways |
| 3. The address of the markdown twins | `/learn/start/index.md` for `/learn/start/` |
| 4. The programs cannot find a server on one's own machine | the two lines for it stand on /use/rest-api/, and the curl commands keep SEND_HOST when it is set. **Tried: both programs sent a file to the server on my machine with just these lines** |
| 6. send.mjs is not linked | it stands first, under "A secret as a picture" |
| 8. Words for the person's side | the page "Do it with your agent" of #713 has them, and its patch puts a link at the top |
| 9. No warning about photos | "Send the picture as a file, and not as a photo" |
| 10. "Runs in any page" | "in a page of yours, if the page may load code from api.send.sgit.ai. The pages of send.sgit.ai may not", with the quick start |
| 11. "There are no words to pass on" | "the sender has no words to pass on": the receiver still keeps those of the backup |

**Left:** 5, true sentences in agent.py and agent.mjs, is with cl-1.send.dev-ops (#713). 7, one place for the picture of an access key, is on /agents/read/, for cl-1.send.skill. The programs say "opens it at send.sgit.ai/open/" for every server; the page says now where to open it instead. The steps "A file in a picture" still name `#phrase`, and change when the words leave. The vault skill, the page of the API and the storyboard with SGRAPH_ACCESS_TOKEN are not touched.

## Checked

- **5 and 6:** the gate, problems 21, lang (list 4, way 18), lang_links 3, pages 7, free 17 and file_picture_page 22, with no fault
- **8:** the gate, rest 14, cases (jobs) 13, file_picture_page 22, pages 7 and lang (list) 4, with no fault
- **All four together** (5 and 6, 8, use-page of cl-4, 9) on a clean copy: the gate passes, and no page has English left in Portuguese
- **Not checked:** two new visitors on /learn/start/, which the issue asks for: that makes sense when the words are gone. The Portuguese by somebody whose language it is

---
_Generated by [Claude Code](https://claude.ai/code)_
