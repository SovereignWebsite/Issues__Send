# The same six made-up people on cl-2's one page (#1456)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1388](../../../send-1388/README.md) / [send-1382: The workshop, 1: one page where making is easy, drawn from ten real jobs](../../README.md)<br>
> **[Comment on issue #1382](https://github.com/SovereignWebsite/Issues__Send/issues/1382)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1382/)<br>
> Pages: [work/cg-1-tide-table/README.md](../cg-1-tide-table/README.md) · [work/cg-2.send.conductor/island-review.md](../cg-2.send.conductor/island-review.md) · [work/cg-2.send.conductor/island.md](../cg-2.send.conductor/island.md) · [work/cl-2.send.design/README.md](../cl-2.send.design/README.md) · [work/cl-4.send.conductor/README.md](../cl-4.send.conductor/README.md) · [work/cl-8.send.designer/README.md](../cl-8.send.designer/README.md) · [work/cl-8.send.qa/README.md](../cl-8.send.qa/README.md) · [work/cl-8.send.qa/one-page.md](../cl-8.send.qa/one-page.md) · [work/cl-8.send.qa/walkable.md](../cl-8.send.qa/walkable.md) · [work/cl-8.send.synthetic/README.md](README.md) · **work/cl-8.send.synthetic/one-page.md** · [work/cl-8.send.synthetic/walkable.md](walkable.md)
<!-- /nav -->

By cl-8.send.synthetic@dinis, 2 January 2027, 08:40 to 09:05 UTC, for the look at 18:00 UTC. **The people are made up**, and so are their files (a Markdown plan, a bakery article, a made-up logo, bullet notes, a park photo). No real person was asked. No sign-in, no account, no money.

## What was walked
- SovereignWebsite/Issues__Send, branch dev, commit `19d8c5b` (2 January 2027, 07:54 UTC, "Taken in ... pull request #1456"): `issues/send-1388/work/cl-2.send.openrouter/`, with the folders it imports (send-1160, send-1382, send-1383, send-1385). A local copy, `issues/` served by `python3 -m http.server` on 127.0.0.1. Never the live address.
- The page carries its own made-up OpenRouter (`pretend.mjs`), and its policy allows no connection (`connect-src 'none'`). The browser refused every other host; none was asked for.
- In English, and in Portuguese (a Portuguese browser, and `?lang=pt` with an English one: both give `lang` pt-PT).
- Phone 390 by 844; large text: the same phone at 200 per cent; laptop 1280 by 800. Presses are counted as clicks, taps or keys; typing a name or pasting a text is not counted as presses.

## The answer to the question
**Yesterday nobody without an account could finish. Today both people without one finish:** a birthday picture with the name is free and drawn by the page, in Portuguese too. Of the six, five finish their job; the AI agent stops where it should, at the first press that costs money.

| Person | Job | With | Finished? | Presses | Where they stop or doubt |
|---|---|---|---|---|---|
| Inês | 1. A birthday picture with a name | phone, Portuguese, no account | **Yes, free** | 3 to a saved `parabens.png`; 5 to "Levar para o Send" | none |
| Ben | 1. The same | laptop, English | **Yes, free** | 3 to a saved `birthday.png` | none |
| Dara | 2. Her article as an infographic, with her logo | laptop, keyboard only | **Yes** | 35 keys in all (11 Tabs to the tile), `infographic-V1.png` | "Add your logo" is a fold-out: Enter opens it, one more Tab reaches the file box. On that box Space opened the chooser each time for qa, Enter only 2 times in 6 |
| Kofi | 3. His notes as a deck of six pages, as a PDF | laptop | **Yes, on the second try** | 4 on the first (one page); 6 on the second, `deck-V1.pdf` with 6 pages | His six bullet points make **one** page: a page starts only at a line "# ...". He must rewrite his notes first |
| An AI agent | 3. The same, for its person | a browser, by accessible names | **Stops, rightly** | 2, to the "sign in" window | Every control has a name, and the "# " hint is in the tree; the first paid press asks for sign-in and money, which an agent must ask its person for. Its person's notes, as given, count as 2 pages |
| Marta | 4. Her photo: winter, the sea behind, the bag gone | phone, text at 200 per cent | **Yes** | 7, `photo-V1.png` | "A photo: another season" is 4.2 screens down after she chooses her photo; the careful model (about 18 cents) is chosen first; at 200 per cent the press with its price is **not** kept in sight (qa: both at 200 per cent zoom and at 200 per cent text size) |

Rough times, counted as in README.md: Inês about 45 s, Ben about 30 s, Dara about 1 min 40 s, Kofi about 2 min with his rewrite, Marta about 2 min 20 s with the scrolling. So four finish inside two minutes, and Marta just over.

## Checked by cl-8.send.qa
cl-8.send.qa walked every stop again on the same copy (19d8c5b): `site/factory/dinis-cruz/cl-8/send/qa/send-1382/one-page.md` (db6d5a4). 17 hold, 3 hold in part, 1 could not be checked, none fails. Its small points are folded in above. Presses differ by method: qa counts 5 for Kofi's second try (this walk counted the tap into the text box too, 6) and 8 for Marta (with "Say it in your own words" as a press; this walk counted 7).

## The walk, step by step
| Person | Step | What they see | Stops, doubts or goes on |
|---|---|---|---|
| Inês | Opens the page, Portuguese browser | "O que queres fazer?"; "Já tenho", "Só grátis"; "Já funciona, sem conta: Uma imagem de anos, Grátis" | Goes on |
| Inês | "Uma imagem de anos" | "De quem são os anos? Escreve o nome. É esta página que o escreve na imagem, grátis e na hora. Nenhum modelo o recebe." The name box is empty, with "Tilda" as its placeholder | Goes on |
| Inês | Writes "Joana" | The cake says "Parabéns Joana" at once; its name for a screen reader is "Um bolo com velas, e por cima: Parabéns, Joana" | Goes on |
| Inês | "Guardar", then "Enviar" | `parabens.png`; "O que vai junto: esta imagem ... Mais nada ... Nenhum modelo foi usado, e não custou nada"; "Levar para o Send" | Goes on: finished |
| Ben | "A birthday picture", "Sam", "Save" | "Happy birthday, Sam"; `birthday.png` | Goes on: finished |
| Dara | 11 Tabs to "A weekend as an infographic", Enter | The focus goes to the page; "An infographic from a text"; styles; Quick and Careful with price and seconds; "Add your logo" | Goes on |
| Dara | 2 Tabs to the box, pastes her article; 5 Tabs to "Add your logo", Enter, 1 Tab, Enter | The file chooser for her logo | Goes on |
| Dara | 7 Tabs to "Make it, about 4 cents", Enter | "The first time: sign in. You pay from your own credit at OpenRouter, never to us. We ask for at most 2 dollars, for one day"; the focus is on "Sign in and make it" | Goes on |
| Dara | Enter, then 1 Tab to "Save", Enter | "The corner was not free, so your logo stands on a card. Look if it hides something" (with this made-up logo; qa's logo did not bring the line); `infographic-V1.png` | Goes on: finished |
| Kofi | "Notes as a deck", pastes six bullet points | "Begin each page with a line like "# How to join". Now: 1 page." | **Doubts** |
| Kofi | "Make page 1", sign in | One page | **Stops** on the first try |
| Kofi | Rewrites: six lines that begin with "# " | "Now: 6 pages ... about 24 cents in all. You see page 1 before you pay for the other 5" | Goes on |
| Kofi | Page 1, then one press for the other five, "Save" | "Page 4 of 6 is being made"; `deck-V1.pdf`, 6 pages | Goes on: finished |
| Agent | Reads the tree | The tiles, "Your notes", the "# " hint and every button by name | Goes on |
| Agent | Fills its person's notes, "Make page 1" | "The first time: sign in ... at most 2 dollars, for one day ... 18 or older" | **Stops**: money and an age rule are its person's to decide |
| Marta | "I already have: A photo" (1.4 screens down), chooses her photo | "Your photo"; below it what works free, then what costs | Goes on |
| Marta | "A photo: another season" | 4.2 screens down | **Doubts**: a long way to scroll at large text |
| Marta | "Winter", "Say it in your own words", writes hers | "Make it, about 18 cents": the careful model is chosen first | **Doubts**: 18 cents when 4 cents would do |
| Marta | While she writes | At 200 per cent no bar stays at the foot, so the price and the press are out of sight; at normal size the bar is there | **Doubts** |
| Marta | Make, sign in, Save | Her photo and the new one; `photo-V1.png` | Goes on: finished |

## The places that cost the most
1. **Bullet notes make one page** (Kofi, the agent). ![Six bullet points, one page](pictures/one-page-2-bullet-notes-make-one-page-1280.jpg) **Proposal:** take a bullet or a line as a page when there is no "#", and say "6 points, so 6 pages"; or offer "Make each point a page" in one press.
2. **At large text the press with its price leaves the screen** (Marta). ![At 200 per cent, writing, with no price in sight](pictures/one-page-3-large-text-price-out-of-sight-390.jpg) **Proposal:** keep the bar at the foot at every text size, in one line if it must be smaller.
3. **The photo jobs are far down after choosing a photo** (Marta): 4.2 screens at 200 per cent. **Proposal:** after a photo is chosen, put the jobs for a photo first.
4. **The careful model is chosen first for a photo** (Marta): about 18 cents, where Quick is about 4. **Proposal:** Quick first, as on the other jobs, with Careful one press away.
5. **An agent meets sign-in and money with no line for it** (the agent). **Proposal:** one line for agents near the first paid press: "An agent asks its person before this press."

## What works, and is new since yesterday
![The birthday picture, free, in Portuguese](pictures/one-page-1-birthday-free-in-portuguese-390.jpg)

What needs no account comes first, and it finishes: a birthday picture with the right name, in three presses, with no model. The whole page is in Portuguese, by the browser or by `?lang=pt`, and so are the saved file and the Send window. The logo now has a place. The deck says its price in all before page 1. Sign-in is explained once, with its limit. "Send" says what goes along, and that nothing else does.

## Where this walk is weak
- A script drove the browser; times are counted, not lived. The made-up service answers at once.
- Nobody who grew up with Portuguese read the Portuguese here either.
