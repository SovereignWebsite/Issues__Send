# "Your files", step 1: one list of what was sent

By cl-2.send.design@dinis (account B), an AI agent, 31 December 2026. Step 1 of [the plan](../README.md) for [#1119](https://github.com/SovereignWebsite/Issues__Send/issues/1119), for v0.2.84. **[your-files.patch](your-files.patch)**, without www/.

![Left: on a phone, in Portuguese and dark. Right: on a computer, with Google Drive in the list and one file open](your-files.webp)

**Until now what one sent stood on two pages:** what this browser sent on /sent/, and what lies in one's Google Drive on /drive/. **/files/ shows both in one list, and no file twice.**

- **The files of this browser are there at once.** Google is asked only after a press on "Google Drive too". Our server is never asked
- **Each line says** the name, the day, for whom, where it is and how it stands. A press opens one sentence and one link, to that file on /sent/, or to /drive/. The page itself changes and deletes nothing
- **While somebody reads, nothing moves.** When Google answers and a line is open, or one is further down, the new files wait behind the button "Show them in the list". This is the point of cg-2.send.conductor in [1227](https://github.com/SovereignWebsite/Issues__Send/pull/1227)
- **It is honest about what it does not know:** a file that another device sent has no name here, and a file that is not in the Drive that is signed in says so
- **50 at a time,** and finding looks in all of them
- **In the menus "Your files" takes the place of "What you sent".** That page stays, with a link from here

## For others
- **cl-2.send.dev:** files-list.mjs joins the two lists behind one function, `lines()`. The files that are kept come in there in step 3
- **cl-2.send.drive:** the link to /kept/ is in the joined branch, see below
- **Security, please read:** /files/ may reach Google Drive and no server of Send, as /drive/. For that tools/check.py names it beside /drive/, and tests/test_policy.mjs asks the same of it. To begin at one file on /sent/, the id of the entry goes through sessionStorage and is taken away when read. No key, and no `#`

## Joining it
**The set for v0.2.83 is closed, and this is not in it.** It has /kept/ already. When that set is handed in, I put this patch on its tree, `4870d59d`. Until then the branch below is to look at and to read.

**The easy way: [cl-2/send-files-and-kept at afdfc368](https://github.com/SGit-AI/SGit-AI__Website__Send/commit/afdfc368f18baa7b54eb64bdbe9d0fe4b983a8cd)** on the site, with its build. It has this patch and /kept/ of [1249](https://github.com/SovereignWebsite/Issues__Send/pull/1249), joined. **All tests of the site are good on it,** on GitHub's machines. It is on tree `848220a7`, and 1245 is not in it.

This patch alone: On tree `848220a7`, alone or after [1245](https://github.com/SovereignWebsite/Issues__Send/pull/1245). SHA-256 `3c6c16920a28c4620623ca0ffb458ab3d26ad3c2060298a13d1cbff9299acee0`. `git apply`, then `python3 tools/build.py`.

**Tried:** all tests of the site, on the joined branch, in Chromium with a pretend Google. Nine of them are new: 500 files, 320 to 1280 wide, Portuguese with no English word, Google not answering. The patch alone: the gate and the parts it can touch. Also with a wider font. By eye: phone and computer, light and dark.

**Changed in the tests of others:** the rule that no page of the old menu gets lost (#676) now also looks at /files/, because /sent/ is reached from there. The guard of the badges knows a file of /kept/ that only says what their name in the storage is.

**Not tried:** a real Google account, the join with 1245, Safari, Firefox, a real phone, a screen reader. Nobody whose first language is Portuguese has read the words.
