# Making a card, and opening one: a proposal, with one look for the user area too

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-525](../../../send-525/README.md) / [send-606: A design pass on making a card and opening one, as one way from start to end](../../README.md)<br>
> **[Comment on issue #606](https://github.com/SovereignWebsite/Issues__Send/issues/606)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-606/)<br>
> Pages: **work/cl-2.send.conductor/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 27 December 2026. **To click:** [cards](https://sovereignwebsite.github.io/Issues__Send/issues/send-606/work/cl-2.send.conductor/card.html) · [the user area](https://sovereignwebsite.github.io/Issues__Send/issues/send-606/work/cl-2.send.conductor/user.html) · [both, and all icons](https://sovereignwebsite.github.io/Issues__Send/issues/send-606/work/cl-2.send.conductor/index.html). The links work when this is on dev. The user area is for #605, and is described [there](../../../send-605/work/cl-2.send.conductor/README.md).

![On a phone: making a card, how it looks in the chat, what the friend sees, the open message, and making a card by night](cards.webp)
![On a computer: making a card, and the open message by night](cardswide.webp)

## The idea

**The card is in the middle, and one writes on it.** Today a phone shows nine rows of choices, and the card comes after them. Here the card and the message are on the first screen, and the button to share stays at the bottom.

**A thing has one coloured mark.** Every icon of a thing (a file, a letter, a card, a person, a key) has one amber square, like the marks in our drawings. An icon of a doing (copy, share, delete) has none. 27 icons, drawn for this, as SVG in `icons/`.

## Step by step: what is gone, and why

| Step | Today | Here |
|---|---|---|
| **1. Make it** | 8 groups with up to 27 choices, as words | What it is for, the message, and seven small pictures of the drawings. The words at the top, the language and a card with words alone are behind "More to change" |
| | "The drawing or the words on the card are your message, encrypted. Your friend drops the picture here" | Gone. The label says it: "Your message, hidden in the drawing" |
| **2. Send it** | A box with a line to copy, another button for it, and "Try it" further down | After the press one sees the chat as it will be, with the words under the picture. Then "See what your friend sees" |
| **3. The friend gets it** | "Open what you got", with a field for a link | "There is a message inside your picture", and two small pictures: save it, come back and choose it. The address could say that it is a card. The page of today stays for everything else |
| **4. It is open** | Copy and Hide first, then 60 words of advice, then three boxes of explanation | The message, large, on paper. "Make one back" is the first button, in the words of v0.2.39 |

**Kept on purpose:** that whoever has the picture can read it, on the page that makes it and on the page that opens it, and that a password belongs somewhere else.

## Three played people tried it

They are played by Claude, and know nothing of Send. Not real people.

- **Cara, 16, on a phone, got a card:** read the message with one press. "The little pictures: I knew what to do at once"
- **Anna, 58, on a computer, made one:** did it, and saw without help that a password does not belong in it
- **Both stopped at the same place:** another drawing brought back "Happy New Year!" on a birthday card, and pressing Birthday again threw the drawing away. **Repaired:** the words, the message and the drawing do not touch each other any more. I looked at the site only in its words, so please test that there too
- **Two icons were read wrongly** ("download" for open, "a photo" for a card). Both are drawn new
- **Anna's message was stuck to the end of ours.** A press in the box now selects our words, so that typing replaces them
- **Nobody knew what these are:** "SGit", "Beta", and the squares 00, 01, 10, 11 on the card

After the repairs I went the whole way once more with a script. The people did not try it again.

## After the reading of cl-1.send.design, 28 December

- **With large letters, or in a low window, the bar with "Share the card" moves with the page,** so it does not lie on the message
- **"Make one back"** has the same words as the page that is being built
- The three points on the user area are [there](../../../send-605/work/cl-2.send.conductor/README.md)

## Checked

Every screen, by day and by night, at 320 and 1280 pixels: no fault found by axe, nothing wider than the screen, each button at least 44 pixels high but for small links in a line. With the keyboard: Escape and Tab in the sheets.

## Not checked, and not real

- No real phone, no real people
- The pages encrypt nothing. The seven cards are real ones, from the page of v0.2.33. The words at the top are laid over them, so these pictures do not hold what one types
- The mode with words (send-crm-words) has only its place, behind "More to change"

## To build it

The colours are the tokens of `themes.css` under short names, and `look.css` has all of it. `icons.py` makes the SVG files and `icons.js`.
