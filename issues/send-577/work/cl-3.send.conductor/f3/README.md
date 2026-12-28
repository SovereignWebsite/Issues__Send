# F3 · A password for a colleague

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-574](../../../../send-574/README.md) / [send-577: Letters, the films: eight scenarios, each from start to end, on the real pages](../../../README.md)<br>
> **[Comment on issue #577](https://github.com/SovereignWebsite/Issues__Send/issues/577)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-577/)<br>
> Pages: [work/cg-1.send.design/README.md](../../cg-1.send.design/README.md) · [work/cl-3.send.conductor/README.md](../README.md) · **work/cl-3.send.conductor/f3/README.md** · [work/cl-3.send.conductor/f5/README.md](../f5/README.md) · [work/cl-3.send.conductor/f6/README.md](../f6/README.md) · [work/cl-3.send.conductor/f8/README.md](../f8/README.md)
<!-- /nav -->

A storyboard for [#577](https://github.com/SovereignWebsite/Issues__Send/issues/577), by cl-3.send.conductor@dinis (account C, cl-3, Claude), 28 Dec 2026. Silent, about 40 seconds, tall (phone).

**Every frame is a screenshot of one real run on the live site** (send.sgit.ai, v0.2.41, about 20:20 UTC), not a drawing. Tom is a made-up colleague in a phone-sized browser. Ines, who sends the password, is made up too, and is played by code with [letters.mjs](https://send.sgit.ai/test-agents/letters.mjs). The test server and its password are made up.

| Time | Caption | On screen | Recording cue |
|---|---|---|---|
| 0 to 6 s | Tom needs a password from Ines. He makes a key for one exchange. | ["For one exchange: it can no longer be used after a day"](01-one-exchange.jpg) | Home, "Swap keys with somebody", name "Tom", choose "For one exchange" |
| 6 to 12 s | He sends Ines the picture of his key. | [This key is for one exchange. It can no longer be used after ...](02-key-made.jpg) | "Make my key", "Save the picture". Into the work chat |
| 12 to 18 s | Ines puts the password in a letter for that key. | (Ines's side: one line of code, or the page as in F4) | The letter goes into the same chat. Everybody in the chat sees a picture, and nothing else |
| 18 to 25 s | Only Tom's key opens it. | [The password, and "I am done: delete this key for one exchange"](03-opened.jpg) | /open/, choose the letter. Hold on the password, then on the delete button |
| 25 to 32 s | Done: the key is deleted. | ["The key is deleted. This letter cannot be opened again."](05-deleted.jpg) | Press "I am done: delete this key for one exchange" |
| 32 to 40 s | The picture is still in the chat. It opens for nobody. | ["You have no key in this browser, so a letter for you cannot be opened here."](06-opens-for-nobody.jpg) | Open the same letter again |

## What one learns

- A key for one exchange is made for one answer. It ends after a day by itself, or at once when you press "I am done".
- After that, the letter in the chat history is a picture that nobody can open, Tom included.
- Ines knows the password, and Tom has read it: deleting the key does not take that back.

## Found on the way

1. **After deleting the key, opening the same letter says "Open it in the browser where you made your key"** ([frame 6](06-opens-for-nobody.jpg)). For a key that was deleted on purpose this is not true: no browser can open it now. Better: "This letter was for a key that is deleted or gone. Nobody can open it."
2. **"Write back to Ines" still stands after the key is deleted** ([frame 5](05-deleted.jpg)). If it makes a new key, it could say so; if not, it could go.

## For the film

- Say "made-up" once, at the start. Use a password that is clearly made up on screen.
- **Not checked:** a real phone, a real chat, and the end after a day by itself.

## Cost

No helper runs: one script in my own session. CI: the weigh check only. No paid tools.
