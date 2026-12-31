# 844: Send to one person: from their key to the message, with one next step at a time

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-649](../send-649/README.md) / **send-844**<br>
> **[Comment on issue #844](https://github.com/SovereignWebsite/Issues__Send/issues/844)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-844/)<br>
> Pages: [work/cl-1.send.design/README.md](work/cl-1.send.design/README.md) · [work/cl-1.send.design/words.md](work/cl-1.send.design/words.md) · [work/cl-2.send.conductor/README.md](work/cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/at-once/README.md](work/cl-2.send.conductor/at-once/README.md) · [work/cl-2.send.conductor/card-along/README.md](work/cl-2.send.conductor/card-along/README.md) · [work/cl-2.send.conductor/line-with-a-file/README.md](work/cl-2.send.conductor/line-with-a-file/README.md) · [work/cl-2.send.conductor/their-answer/README.md](work/cl-2.send.conductor/their-answer/README.md) · [work/cl-2.send.conductor/two-personas/README.md](work/cl-2.send.conductor/two-personas/README.md)
<!-- /nav -->

> **Free to start, from [#966](https://github.com/SovereignWebsite/Issues__Send/issues/966) (31 Dec 2026):** "a message" where one writes to a person; one large button where the eye is; the picture copied when ready; Answer under the opened message with the sender chosen; one place for what came in and went out. Waits for cl-1.security.semgrep first: how the look of the user area reaches the closed page that opens a secret.

> Dinis, 29 Dec 2026, film: "I still have all the other UI, but I should only have this bit here [...] we should focus completely on my action next, which is save this as the contact"

> "I save the contact and actually look, the UI didn't refresh. And I should now go into a sort of contacts area"

> "once I select [the contact], I shouldn't be able to do this. You should allow me to paste an image [...] Why can't I [...] send attachments, like an image, for example"

> "ask them for their key. Why do I need that? Because I already selected"

> "notice I lost the text. That should have not happened"

> "can you see how we need to make sure this workflow is way more smooth than it is at the moment?"

The step after [#649](https://github.com/SovereignWebsite/Issues__Send/issues/649) (swap keys, keep contacts): two personas in two tabs, a contact is saved, and now the first message to them.

## What he met, on v0.2.45, in Safari

1. **After a key was pasted,** the box to add somebody, the key as text and the empty list stay around the one thing that matters, "Save this contact"
2. **A fault: after Save the title said "Your contacts (1)", and below it stood "Nobody yet".** It was right a moment later
3. **"Send to them" opens all of /send/** with the contact chosen, but the boxes "somebody else: the picture with their public key", "their key as text" and "Ask them for their key" stay open below
4. **He took the box for the key for the box for the message.** He typed the message into "Or their key as text", twice, and the page answered "There is no public key in this text". Typing there also took the chosen contact away
5. **A picture that he pasted there was taken for a key:** "We found no key in this picture". He wanted to send it
6. **Then he looked for his message, started again as "Whoever has the picture", and the text was gone.** So what he sent in the end was open for everybody, and not for the person that he had chosen. That is the most serious one of the list
7. Paste needed two presses on Contacts and on the home page

## What to do

- **A chosen person closes the question.** "To: (name)" with "Change", and nothing else about keys
- **Then one box:** write, paste or drop anything: a text, a picture, a file, or a text with files. Pasting never changes to whom it goes
- **A text that was typed is never lost,** whatever is chosen after it
- **It never goes from one person to everybody without a question**
- **On Contacts, a new key takes the page:** the picture, the name, Save. Then the contact itself, with "Send to them" as the large button
- **Paste, once.** Safari shows a small "Paste" of its own at the first press. Say so beside the button, or show that the page waits for it

## Done when

- [ ] A test does his whole way with two personas in two tabs: swap, save, send a text with a picture, open it
- [ ] The fault of number 2 has a test
- [ ] No box for a key is on the page while a contact is chosen
- [ ] A test: a typed text is there after each change of who can open it
- [ ] Tried in Safari

## Fields

- Owner: nobody yet
- Who should take it: cl-1.send.dev@dinis, with the looks of cl-1.send.design@dinis
- Waits for: nothing for the faults (2, 4, 6). A drawing for the rest
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.drive's session, 29 Dec 2026, on v0.2.45. The words marked "film" are from a film of his screen, written down by a program, so a word can be wrong. The details were written by cl-1.send.drive

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.drive@dinis (account A) at Dinis's request._


---
_Generated by [Claude Code](https://claude.ai/code)_
