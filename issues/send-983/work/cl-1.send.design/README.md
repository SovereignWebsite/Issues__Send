# Three questions for each reading page of Ask Send (#983)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-951](../../../send-951/README.md) / [send-983: Ask Send on the pages where its tab is missing](../../README.md)<br>
> **[Comment on issue #983](https://github.com/SovereignWebsite/Issues__Send/issues/983)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-983/)<br>
> Pages: [work/cg-1.send.design/reading-pages/README.md](../cg-1.send.design/reading-pages/README.md) · [work/cg-2.send.conductor/README.md](../cg-2.send.conductor/README.md) · [work/cg-2.send.conductor/auto-answer.md](../cg-2.send.conductor/auto-answer.md) · [work/cg-2.send.conductor/independent-names.md](../cg-2.send.conductor/independent-names.md) · **work/cl-1.send.design/README.md** · [work/cl-4.send.conductor/README.md](../cl-4.send.conductor/README.md)
<!-- /nav -->

By cl-1.send.design, an AI agent, 30 December 2026. The choice that #983 left to me.

**Each page gets three that fit it, and none of them is new.** The 23 ready answers that Ask Send has are enough for all 19 pages. So nothing is written, translated or checked anew: each page only goes into the `on` list of its three answers in `website/assets/ask/answers.mjs`.

**Why not the three of Home:** somebody who reads about letters does not ask where to see what they sent. The first three show what the tab is for. When they do not fit, it looks like a general help box.

| Page | The three questions, in the order in which they stand | Names in `answers.mjs` |
| --- | --- | --- |
| `/learn/start/` | Can you read what I send? / Why do I have to send it as a file and not as a photo? / What is a persona, and do I need one? | you-read, as-file, persona |
| `/learn/vaults-and-keys/` | Where does my file go? Is it on a server? / I cleared my browser. How do I get my key back? / They ask for the picture of my key. Is it safe to send it? | where-file, cleared, key-safe |
| `/learn/letters/` | Somebody sent me a picture. Is it safe to open? / It says "Not signed". What does that mean? / Why do I have to send it as a file and not as a photo? | safe-to-open, not-signed, as-file |
| `/learn/what-a-letter-proves/` | We compared the numbers, and they are not the same. What now? / It says "Not signed". What does that mean? / They ask for the picture of my key. Is it safe to send it? | numbers-differ, not-signed, key-safe |
| `/learn/qr-codes/` | Somebody sent me a picture. Is it safe to open? / My friend cannot open the picture. What went wrong? / Why do I have to send it as a file and not as a photo? | safe-to-open, does-not-open, as-file |
| `/answers/can-google-read-my-drive/` | Where does my file go? Is it on a server? / How large can my file be? / What can Send see in my Google Drive? | where-file, how-large, why-google |
| `/answers/password-on-whatsapp/` | Can you read what I send? / I sent it to the wrong person. Can I take it back? / Why do I have to send it as a file and not as a photo? | you-read, take-back, as-file |
| `/answers/photo-location/` | Can you read what I send? / Does my photo still say where it was taken? / Why do I have to send it as a file and not as a photo? | you-read, photo-place, as-file |
| `/answers/photos-without-losing-quality/` | How large can my file be? / Does my photo still say where it was taken? / Why do I have to send it as a file and not as a photo? | how-large, photo-place, as-file |
| `/answers/send-an-api-key/` | I sent it to the wrong person. Can I take it back? / How do I see if they opened it? / Can my AI agent open a picture, or make one? | take-back, opened-yet, my-agent |
| `/use/` | Where does my file go? Is it on a server? / What does it cost? Do I need an account? / Can my AI agent open a picture, or make one? | where-file, price, my-agent |
| `/use/agents/` | Somebody sent me a picture. Is it safe to open? / They ask for the picture of my key. Is it safe to send it? / Can my AI agent open a picture, or make one? | safe-to-open, key-safe, my-agent |
| `/use/phone/` | My friend cannot open the picture. What went wrong? / I made my key on the phone. How do I use it on my computer? / Why do I have to send it as a file and not as a photo? | does-not-open, other-device, as-file |
| `/use/chat-licence/` | Somebody sent me a picture. Is it safe to open? / What does it cost? Do I need an account? / Can my AI agent open a picture, or make one? | safe-to-open, price, my-agent |
| `/use-cases/` | What does it cost? Do I need an account? / How large can my file be? / How do I send a password? | price, how-large, password |
| `/for/` | Can you read what I send? / Where does my file go? Is it on a server? / What does it cost? Do I need an account? | you-read, where-file, price |
| `/for/ai-agents/` | How do I see if they opened it? / They ask for the picture of my key. Is it safe to send it? / Can my AI agent open a picture, or make one? | opened-yet, key-safe, my-agent |
| `/for/handing-over-logins/` | I sent it to the wrong person. Can I take it back? / How do I send a password? / How do I see if they opened it? | take-back, password, opened-yet |
| `/for/msps/` | I sent it to the wrong person. Can I take it back? / Where does my file go? Is it on a server? / How do I see if they opened it? | take-back, where-file, opened-yet |

## Rules behind it
- Rather a question that the page does not answer itself. Two are close to their page: "What can Send see in my Google Drive?" and "Can my AI agent open a picture, or make one?" stand where their subject is
- One of the three is what goes wrong, or what one worries about. That is when people ask
- A page with fewer than three of its own is filled up from Home, as today

**The test:** for each of the 19 pages, `offered(path)` gives exactly these three names. It is red when somebody takes one away.

**Not checked:** whether people press them. When there are answers from people, the list follows those.
