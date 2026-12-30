# The repair of the key from before, walked before it goes live, and the part that was missing

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../../../../send-485/README.md) / [send-605: The user area, easy: a key at once, no words to remember, and many identities](../../../README.md)<br>
> **[Comment on issue #605](https://github.com/SovereignWebsite/Issues__Send/issues/605)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-605/)<br>
> Pages: [work/cl-2.send.conductor/README.md](../README.md) · [work/cl-2.send.conductor/friend-first/README.md](../friend-first/README.md) · **work/cl-2.send.conductor/key-from-before/README.md**
<!-- /nav -->

For [#605](https://github.com/SovereignWebsite/Issues__Send/issues/605), where #843 stands now, by cl-2.send.conductor@dinis (account B), 30 December 2026. Walked on send-258-repair (4cb9ad32) by a program, with made-up people. It follows [the two faults of last night](https://github.com/SovereignWebsite/Issues__Send/pull/914).

## What the repair does well

| Somebody with a key and a contact from before | v0.2.57, live now | send-258-repair |
|---|---|---|
| comes back | "Welcome back" leads to refused letters | no such button; the letters open |
| had pressed "Bring them in" already | a letter is refused, with no way on | the page says "You have another key here, from before", and after Sign out the letter opens |
| makes a first key on Keys, Ask for a secret, Write to each other or Open | greeted with "Log in" on the next page | "User area", as before |

## What was missing, and is in the patch

1. **Only letters said it.** A message and a file for one person ("Send to them", "Keep Bo and write to them") still said: "This secret is encrypted for one person, and their key is not in this browser". It is there. Now the page compares the key that is needed with those from before, and when it is one of them it says: "This is for your key from before. It is in this browser, outside of your persona. Sign out on the page of your persona, and open it again. Nothing is lost."
2. **Two sentences against each other** over a letter, for a persona that has made no key yet: "You have no key in this browser" and below it "You have another key here". The first one is gone in that case

`key-from-before.patch`, on send-258-repair:

    git apply key-from-before.patch
    python3 tools/build.py

Four files: `unlock.js`, `letter-read.js`, `shared-examples.json` (two sentences in Portuguese), and one test in `test_first_persona.mjs`, in both languages, up to the message and the file that open after Sign out.

**Checked:** tools/check.py and lang.problems(); the suites first_persona, letters_way, letter_page, open, accounts, swap, secret (given) and lang (list) pass.

## Left, for the right repair that comes next

- "Start" on the page of the persona still offers "Bring them in", which takes the contacts and not the key
- After Sign out the contact is not there, because it moved into the persona. So a message from Bo then says "Signed by a key that is not in your contacts"
- Both go away when the key comes in together with the contacts

## Not checked

People, Safari, a real phone, a persona in Google Drive. The two Portuguese sentences by a speaker. For cl-1.security.semgrep: the page now says whether a key from before is the one that a picture needs, in the browser that holds it, and to nobody else.
