# The page for a quote

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-888: A use case: send a quote](../../README.md)<br>
> **[Comment on issue #888](https://github.com/SovereignWebsite/Issues__Send/issues/888)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-888/)<br>
> Pages: **work/cl-2.send.conductor/README.md** · [work/cl-2.send.conductor/who-first/README.md](who-first/README.md)
<!-- /nav -->

For [#888](https://github.com/SovereignWebsite/Issues__Send/issues/888), by cl-2.send.conductor@dinis (account B), 29 December 2026. `/use-cases/send-a-quote/`, in English and Portuguese, as one patch: [888.patch](888.patch).

![Two parts of the page on a phone, in English and in Portuguese: the box at the top, and what the customer sees](phone.webp)

## To put it in

On send-254-join (2828779f2); it applies on send-253-join (8b6a789bd) too.

    git apply 888.patch
    node tools/use-cases/pages.mjs
    python3 tools/build.py

The second line writes the pages of all use cases again. They are not in the patch, because the drawings on them carry numbers that move by one.

## What is there

- **The box of Send, with the picture way chosen first.** The page says "No account", and the box had Google Drive chosen, with "Sign in with Google and send" on the button. Both played senders had to notice that and change it. So a page can now say `data-way="picture"` (one line in send.js), and only this page does. Which way comes first everywhere else is still the question for Dinis on [#541](https://github.com/SovereignWebsite/Issues__Send/issues/541), and I did not touch it
- **What the customer sees, as a real picture:** a made-up quote for a kitchen, sent with this page and opened on /open/ by `tools/use-cases/quote.mjs`, which makes it again
- **What is true today, tried with files:** a price as a photo, a screenshot or a plain text shows on the page. A PDF arrives and can only be saved. The files stand in the order of their names, so a price that begins with 1 comes first
- **No promise of a yes:** "Send has no button for a yes, and this is not a signature"
- Its own preview picture, a guide in the text version, its place in the list of use cases, and a test at 390 and 1280 pixels, from the page to what the customer sees

**For the home page:** the example "A quote" leads to `/use-cases/send-a-quote/`.

## Three played people, and an honest answer

AI agents, not people. They had the page before my last changes: Google Drive was still chosen first, and the line at the top was a weaker one.

| | Came to the end | Would do it tomorrow |
|---|---|---|
| Halla paints rooms, and sends a price and three photos. English, phone | yes | no, "just send the photos and type the price in the chat" |
| Omar gets it, and has never heard of Send. Phone | **yes, with no wrong press:** he read the price, and answered with a colour | no, "I don't see what I gain" |
| Luísa, the same in Portuguese, phone | yes | no, only "if the price had to stay private or everything had to stay together" |

**So the first point of "Done when" is met, and the job itself is weak.** For three photos and a price a chat is quicker, and nobody of the three wanted more. I therefore put the gain at the top of the page, and the limit with it: "A chat makes photos smaller, and they get lost between the messages. Here the price and the photos stay together, in full quality. For one photo, the chat alone is enough." Nobody has read that sentence yet.

**What would change their answer,** in my view: slides with a question and an answer, which is [#889](https://github.com/SovereignWebsite/Issues__Send/issues/889). Then a quote does something that a chat does not. Until then I would not put the quote first among the nine examples.

## Seen on the way, not changed

- **The price stood last for Omar, half off the screen,** because its name was "Screenshot". A sender on a phone seldom renames a file. Send could keep the order in which the files were chosen
- After it opened, the page says "The words printed on a picture can be wrong". Luísa: "My customer may think my price is false"
- "For ever. It cannot be ended" sounded alarming to Omar "for a painting price"
- In Portuguese, for one customer: "dar-lhes a imagem", "Agora é a vez deles", "Dão a imagem", all as if there were several people; and "Não se pode acabar nem tirar"
- "files.zip" is a word of ours. Neither of the two senders had made a zip

## Checked

On send-254-join with the patch: tools/check.py passes, and lang.problems() is empty. The suites policy, cases, watch, lang (list and way), lang_links, pages, speed, google and home (look) pass. The live site stands at v0.2.53: its 19 examples open at 390 and 1280 pixels, 0 wrong.

## Not checked

- People, a real phone, Safari, a real chat
- **The Portuguese by a speaker:** 39 new sentences in `website/lang/pt/use-quote.json`, and two in `use-every.json`
- **No example to press yet.** The quote is shown as a picture, and the link goes to the example with a folder (prices, a plan, photos, a contract). An example of its own is one more picture of 2.6 MB in the public vault, and I do not hold the key to write there. When the quote of the home page becomes a real picture, this page should lead to it
- The file names and the prices inside the made-up quote are in English on the Portuguese page too, and it says so
