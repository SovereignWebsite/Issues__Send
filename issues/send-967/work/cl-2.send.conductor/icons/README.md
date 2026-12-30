# An icon for each persona, drawn by a program from its key (#967)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-240](../../../../send-240/README.md) / [send-967: Keys, drawn anew: what the key is for, a card in one's own colours and shape, and an icon for each persona](../../../README.md)<br>
> **[Comment on issue #967](https://github.com/SovereignWebsite/Issues__Send/issues/967)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-967/)<br>
> Pages: **work/cl-2.send.conductor/icons/README.md**
<!-- /nav -->

[The issue](https://github.com/SovereignWebsite/Issues__Send/issues/967) | [the page to click: icons.html](icons.html), one file, save it and open it | [the module: icons.mjs](icons.mjs) | [its test](test_icons.mjs)

![Six kinds of drawing, thirteen of each, and eight at 24 pixels: flowers, folded paper, rings, tiles, hills and little creatures](icons.webp)

Dinis: "to have different shapes … I would like to have different icons for my user." And for Contacts (#965): "that's why I have an icon for each user."

## How it works

- **The key makes the icon.** It comes from the 16 bytes by which our site names a card already. So the owner and everybody who has the card see the same one. No picture is sent or kept, and the card does not change
- **Six kinds, seven colours, a dark or a pale ground.** All are SVG, under 4 KB each, and one can tell them apart at 24 pixels
- **Nothing from a stranger is in it.** The bytes only choose from our lists, so no icon can hold a word, an address or a picture

## How somebody chooses, although the key decides

A new persona makes a key that signs, and that takes less than a thousandth of a second. So the page makes a few dozen, and shows eight whose icons fit the kind and the colour that somebody likes. **Choosing the icon chooses the key.** To try on the page.

## What the numbers say

| Kind | Address books of 100 with two that look the same | Keys until one looks like yours, about |
| --- | --- | --- |
| **Each from its key, all six kinds** | **8 in 100** | depends on the kind |
| Tiles | 1 in 100 | 2,800,000 |
| Rings | 10 in 100 | 260,000 |
| Little creatures | 12 in 100 | 220,000 |
| Hills | 21 in 100 | 130,000 |
| Flowers | 45 in 100 | 48,000 |
| Folded paper | 79 in 100 | 18,000 |

"The same" means exactly the same drawing. Two that are only similar are more frequent, and I have not measured that with people.

**An icon is no proof of who it is.** This page found a double of a little creature in 6, 17 and 26 seconds, in one browser. So:

- the name always stands beside the icon, and the number to compare stays what it is
- no page says "you know this icon, so it is them"
- when a contact comes with a card that has another key, the page says so in words, as today. A new icon alone is no warning, and an old one is no comfort

## To decide

1. **Which kinds?** My pick: all six, each from its key. A list of contacts is then the easiest to look through, and doubles are rare
2. **When can one choose?** My pick: when a persona is made. Afterwards another icon means another key that signs, and then the contacts have to compare again. The other way is a choice written into the card: it can be changed at any time, but it is a new version of the card, and somebody with two personas who likes the same icon for both shows that they are one person
3. **The colour of the pages stays apart.** "Colour and look" says today "Only you see this". That stays true: the icon has the colour of its key, and not the one that somebody chose for their pages

## Checked, and not

- The test: 4 of 4. The same key gives the same icon; no icon loads, runs or says anything; what is no name of a card is refused; and the 16 bytes are the ones of `readCard()` on `send-265-join` at 4f19b23b
- The page in Chromium at 1180 and 390 pixels, light and dark: no error, nothing wider than the screen, and nothing is asked from any address
- **Not checked:** Safari and Firefox, a real phone, and people who do not see all colours. The kinds differ in shape too
- `count.mjs` and `often.mjs` make the numbers of the table. The module is about 13 KB as it stands
