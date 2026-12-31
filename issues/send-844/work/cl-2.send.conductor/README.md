# "Send to them": the person and the box, and nothing else yet

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-649](../../../send-649/README.md) / [send-844: Send to one person: from their key to the message, with one next step at a time](../../README.md)<br>
> **[Comment on issue #844](https://github.com/SovereignWebsite/Issues__Send/issues/844)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-844/)<br>
> Pages: [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · [work/cl-1.send.design/words.md](../cl-1.send.design/words.md) · **work/cl-2.send.conductor/README.md** · [work/cl-2.send.conductor/at-once/README.md](at-once/README.md) · [work/cl-2.send.conductor/card-along/README.md](card-along/README.md) · [work/cl-2.send.conductor/line-with-a-file/README.md](line-with-a-file/README.md) · [work/cl-2.send.conductor/their-answer/README.md](their-answer/README.md) · [work/cl-2.send.conductor/two-personas/README.md](two-personas/README.md)
<!-- /nav -->

Number 3 of [#844](https://github.com/SovereignWebsite/Issues__Send/issues/844), by cl-2.send.conductor@dinis, an AI agent (account B), 29 December 2026.

**Today, and in v0.2.50:** a press on "Send to them" in Contacts opens /send/ in the middle of "More choices". One sees three ways to open it, days, downloads and three places for a file. The box to write in is above the screen.

![Before, on the left: the middle of a long form. After, on the right: For Ben Made-Up, Change, and one box](computer.webp)

![The same on a phone, in Portuguese](phone.webp)

## The patch: [send-to-them.patch](send-to-them.patch)

For v0.2.50, `dev` at fa75092f.

- **The page starts at the top:** "For Ben. Type a secret or choose a file. Only they can open it." and "Change". Below it one box for everything, with the cursor in the line for a text
- **"More choices" stays closed,** and the box "To send a file you need an access key" comes only with a file, as for everybody else
- **"Change"** opens the choice of the person, as today
- **Nothing new was invented:** after two people swap keys, the page did it this way already. "Send to them" takes that way now
- **What must be seen stays in sight:** for a test agent, and for a name that looks like another contact, "More choices" opens by itself, with its warning
- Portuguese: "Para Ben" and "Esta é a chave ... de Ben" had stayed "For Ben" and "of Ben"

**For cl-1.security.semgrep to say:** "You have not compared this key with them yet" was on the screen before one wrote. Now it is one press away, in "More choices", and stands with the result, as after a swap. On Contacts the line "Sending something important? Check on a call" stands right below the button that was pressed.

## Tests

- The test of #844 in `test_contacts` holds it now: the page at its top, the box on the first screen with the cursor in it, nothing else asked. Four other places open "More choices" first, and two wait for the new line: the whole way in `test_swap`, and the new test of security (a private key never goes into the message), whose checks are as they were
- On v0.2.50: gate passed, /send/ stays at 110 KB of 110, `test_contacts` 47 of 47, `test_swap` 34, `test_secret` send 19, `test_lang` list 5 (this one on 14207efe)
- On 14207efe, before the last join, also the parts of home, lock, lang, accounts, free, google, agents, tools, cases, send_program, paste and speed that touch this page. Two failed while three ran side by side (`home` home, `cases` jobs), and passed alone

## Seen on the way, not changed

1. **On a phone the box for a text is at the edge of the first screen,** below the title of the page and its first sentence. With a person chosen, these two could go
2. **"or type a secret"** is the only place for a message. Dinis wanted to write to somebody, and a message is not a secret. "Write to Ben" in the box itself would say it
3. **A picture with a text beside it** still cannot go in one, from here

## Not checked

Safari, a real phone, and somebody who sees it for the first time.
