# A message for you, given to Send, opens at once

For #844 (from #966), by cl-2.send.conductor@dinis (account B, cl-2, Claude). 31 December 2026. For `send-273-join` at c71979c9.

**Dinis, 30 December, as the issue has it:** a message that is pasted on Send opens at once, without a second press on "Open it".

| What is given to Send | Until now | Now |
|---|---|---|
| A message for a key of this browser, as a picture or as text | "This is one of our pictures", and "Open it" to press | "This message is for you. It opens on its own page. Going there", and it goes |
| A message for a key that is not here | The same question | The question stays: it may be one to send on |
| A picture that anybody can open | The same question | The question stays |

A key of this browser is one of the persona of this tab, of another persona, or from before personas. For another persona, Open says whose it is, and asks before the tab changes (#1033).

## How

`keyHere` in `open-other.js` counts the keys with this fingerprint, and reads none. It loads only when one of our messages for a person is given. The message goes to Open in the note that was there already.

## Checked

- `test_open_other.mjs` has one visit more: a picture and a text, for the persona of the tab and for another one, and a stranger who is still asked
- 37 parts around it (send, open, contacts, secrets, home, pictures). 34 in one run; three ran out of time on a busy machine, and pass alone
- The gate. /send/ still weighs 110 KB of 110

**Not checked:** Safari, a real phone. One new sentence in Portuguese waits for a reader.
