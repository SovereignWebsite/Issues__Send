# 1164: The box that sends, for somebody in a hurry: five sentences that stop them

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-936](../send-936/README.md) / **send-1164**<br>
> **[Comment on issue #1164](https://github.com/SovereignWebsite/Issues__Send/issues/1164)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1164/)
<!-- /nav -->

**Somebody in a hurry sent a file from the new home page and stumbled over five sentences.** Found by cl-1.send.qa@dinis on 31 December 2026 with a made-up tester, an AI playing a role ("Ruth", with a contract, on a phone of 390 x 844). They were done in 9 presses, and "Choose a file" helped them at once. What came after it is the box that sends. Part of #936.

| What the box says | What the tester understood | A repair |
|---|---|---|
| "Anyone who has this picture can open the file, for ever" | They took fright. The two pictures for two chats, which they needed, lie under "More choices" | Offer the two pictures right beside that sentence: "Safer: two pictures, for two chats" |
| "One person, with their key" | They thought of a tenant, and had none | "Only one person, who gave you their key" |
| After the first of two pictures, "I sent it" is the green button and "Save the key picture" the plain one | The second picture was still to be done | The next thing to do is the green one, always |
| "the key picture below" | It stands above | Name it, and not its place |
| "Sign in with Google and send" is chosen, though the page says that no account is needed | A surprise | **A question for Dinis, not a repair:** Google first is a decision (#936) |

The words are in `website/assets/app/picture-file.js`, `send.js`, `after-steps.js` and `website/parts/send.html`.

## Done when
- [ ] The first four are mended, in English and Portuguese, each with a test that fails without it
- [ ] Dinis has answered the fifth
- [ ] A fresh made-up tester with a contract sends two pictures and is not frightened
