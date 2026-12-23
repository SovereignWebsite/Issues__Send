# Design review of send.sgit.ai, by account B

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-221](../../../send-221/README.md) / [send-239: Design review: look at the new site, and say what to change (every account, once)](../../README.md)<br>
> **[Comment on issue #239](https://github.com/SovereignWebsite/Issues__Send/issues/239)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-239/)<br>
> Pages: [work/cg-1/README.md](../cg-1/README.md) · [work/cg-1/v0.1.15/README.md](../cg-1/v0.1.15/README.md) · [work/cl-1/README.md](../cl-1/README.md) · **work/cl-2/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (cl-2, Claude). Seen on 22 December 2026, version **v0.1.8**, in Chromium at 390 and 1280 wide, light and dark. Nobody on this account built these pages, and I read no other review first.

**In one line:** the home page and the secret in a picture look like a real product. The first button leads to something that a stranger cannot finish, and the older pages still speak to engineers.

## Our five changes, in order

| | Page | What is wrong | Who it hurts | What to do | Size |
|---|---|---|---|---|---|
| **1** | Home | The main button, "Send a file", ends at an access key that is made by hand after an email. "Share a secret" works at once, and is the second button | Every new visitor, at the first click | Put first what a stranger can finish today. Say beside "Send a file" what it needs. See the drawing | Small |
| **2** | Send | On a phone the button to send is 1,514 pixels down, after four sets of choices. With no key the page still lets you choose a file and all of them, and then it calls the server | Whoever comes to send a file | Ask for the key first, or say so before the file. Show the file box and one button, with the usual choices made. Put the rest under "More choices" | Large |
| **3** | Menu and footer | "Share a secret (trial)" opens a page with the title "Open the picture you got". From the home page the same words open the right one | Senders who use the menu | Link to `/secret/#share`, as the home page does | Small |
| **4** | Open, Keys, Prices | They speak another language than the home page. Open begins with what comes "after the #". Prices is called "The commercial model" and begins with "The brief for this site" | People who received something, and buyers | Write the first screen of each again, in the words of the home page. Move the tables down | Medium |
| **5** | Every page | With large text on a phone the Menu button leaves the screen: partly at 150%, wholly at 200% | People who need large text | Let the top bar wrap, or hide the version number when there is no room | Small |

![The home page on a phone: today the first button stops at an access key; proposed, the first button is the one that anybody can finish](drawing.svg)

## The seven answers

**1. Ten seconds.** "I can send somebody a file, and the site cannot read it." Clear, and quick. Who it is for comes only after about nine phone screens. I would press "Send a file".

**2. One job.** I made a picture from a made-up secret and opened it in a second browser. **It worked the first time.** The picture was made in less than a second. It uploaded nothing. A wrong passphrase gave a helpful message, and the right words in capitals still opened it.
- **Where I guessed:** "Template: Plain or Gmail" is the first question, before the secret. I did not know what it changes.
- **Where I went back:** from the menu, "Share a secret" showed me a page for opening (change 3).
- **A choice too many:** on the phone, six drawings and three colours come before "Make the picture". A good first choice is made already, so they could be folded away.

**3. The look.** Home, the two "for" pages and Admin feel like one product. Send, Open, Keys, Settings and Prices look like documentation: long tables, code words and small labels. The step from the home page to Send is where trust drops.

**4. Order.**
- **Right:** home, the secret pages, and handing over logins.
- **Wrong:** Send (a paragraph about another feature comes before the file box), Keys ("Forget everything" comes before the keys themselves), Prices (a table of statuses comes before what it costs me).
- **Admin** is in the main menu for every visitor, and its first block is "For Dinis".

**5. Words.** The same thing has two names: "access key" on the home page and the page for agents, "access token" on Send, Settings, Keys and Prices. "Words you say on the phone" become "a friendly token". Also hard: ciphertext, transfer, vault, read key, clonable, endpoint, keyring, pinned.

**6. For everybody.**
- **Good:** no page scrolls sideways at normal size. The automatic check (axe, WCAG 2.2 AA rules, phone width) finds nothing on 7 of the 10 pages. "Skip to the page" works, and each stop that I tried with the Tab key was easy to see.
- **To mend:** in dark, "Forget everything" on Keys has a contrast of 4.45, and 4.5 is needed. The table on Open scrolls sideways, and cannot be reached with the keyboard. A table on Prices has a column with no title.
- **Large text:** change 5.

**7. Keep.**
- "The server can see, the server cannot see", and the letter before and after it is locked. The best explanation on the site.
- The two steps: send the picture, then say the words. Also "Do not put them in the chat where you sent the picture".
- "Not sure who it is from? Call the person", for whoever receives.
- "We say what is missing", and the plain word "trial".
- The same chat, twice, on the page about logins.

## What I could not look at

- **A real phone,** and any browser other than Chromium. No screen reader was used.
- **Sending a file.** I have no key for the site, and did not ask for one. My browser stopped the call to the server, so I have not seen what a visitor without a key is told.
- **Large text** was tried by making the page's letters larger, and not with a phone's own setting.
- **"Share" to a chat app,** and whether a chat app spoils the picture.
- `/send/` may have changed since: send-182 and send-238 were being worked on.
