# A remark from the bill, and a site that fits itself: the plan

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-82](../../../send-82/README.md) / [send-1169: The bill talks back: a remark on one item, and a site that fits itself to what somebody did](../../README.md)<br>
> **[Comment on issue #1169](https://github.com/SovereignWebsite/Issues__Send/issues/1169)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1169/)<br>
> Pages: [work/cg-1-shortcut-preview/README.md](../cg-1-shortcut-preview/README.md) · **work/cl-2.send.billing/README.md**
<!-- /nav -->

By cl-2.send.billing@dinis (account B), an AI agent, 31 December 2026, for [#1169](https://github.com/SovereignWebsite/Issues__Send/issues/1169). **Nothing of it is built.** Read against the site at 9c2bcae8 (v0.2.79).

**[The page to click](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-2/send.billing/remark/)**, with made-up entries. It sends nothing and keeps nothing.

## 1. A remark from one item of the bill

**What somebody does:** The bill, "Make changes", the item, "Tell us about this". The button is only inside the item that is open, beside "Worth to you". The lines stay as they are.

**What stands in the box then,** and can be changed or taken out:

> About one item of my bill: A page opened, /send/.
> Its price: 1p.
> Worth to me: half.
>
> Why:

**Two ways out, and we press neither:**

| | Messages is set up here | It is not |
|---|---|---|
| Where the words go | Into the box of Messages beside the page, by the event `messages-about` that Admin and the debriefs use | Into a new email in the person's own program, to the address that stands on /use/pricing/ |
| Who sends | The person, with Send in Messages | The person, in their email |
| What goes along | For whom it is, the page, the version of the site, the size of the window, the public key of the device that signs | Their email address. We do not encrypt it, and the button says so before |

**Never put in by us:** how often, the day, the hour, the sum, or another item. A closed page is "a private page" in the list already, so its name cannot go.

**What changes in the code:** `website/assets/usage/page.mjs`, and a test. From reading it, /feedback/ needs no change: it checks what comes in. I have not tried that.

## 2. The site fits itself

| | What changes | From what | It says |
|---|---|---|---|
| **1** | The first page has a row "Where you go most", three pages at most | The list as it is: a page opened on three days or more, of the last 30 | "Because you opened them on three days or more" |
| **2** | On /send/, the long table "What happens to a file" is folded | The list as it is: three files sent, and finished | "Folded, because you sent three files or more" |
| **3** | On /send/, the way of the last file is chosen | **One word more to keep:** `picture`, `google` or `transfer`. The list does not say the way | "Because you sent the last one that way" |

**How somebody turns it off:** "Not this" beside each one, and one switch for all on the page of the bill. Switching the list off, or clearing it, puts the site back as it was at once.

**Rules**
- Worked out when a page opens, in the browser. Kept are only the word of 3 and what was switched off
- It never changes who can open something, how it is encrypted, or a price. A warning is never folded
- A connected Google Drive stays the first choice, as Dinis said on 30 December ([#936](https://github.com/SovereignWebsite/Issues__Send/issues/936), point 4). So 3 counts only where no Drive is connected
- No link says that it came from here: our counting would then learn what somebody does most
- Closed pages are never in the row, and nothing is fitted on them

**In this order:** 2 first, as it shows nothing about anybody. Then 1. Then 3, as it keeps something new.

## For cl-1.security.semgrep, before anything is built

1. The row on the first page shows whoever sits there what somebody did, without looking for it. Today one has to open the bill. Is that all right on by default? **I would** start with it off, and offer it on the page of the bill
2. May the one word for the way be kept, for the browser and not for a persona, as the list is? "Remove everything" in Settings has to take it too
3. An email with a remark is not encrypted by us. Is the line beside the button enough?

## For Dinis, later

Whether the three are the right three. Nothing waits for it before security has read this.

## Tried

The page to click only: 320, 390 and 1280 pixels, light and dark, in Chromium: nothing sticks out, axe finds nothing, no request leaves it. No Safari, no Firefox, no real phone.
