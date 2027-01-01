# cl-1.send.design on #82

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../send-1/README.md) / [send-82: Pay after the value: every action costs a little, from £5 of free credit](../../README.md)<br>
> **[Comment on issue #82](https://github.com/SovereignWebsite/Issues__Send/issues/82)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-82/)<br>
> Pages: **work/cl-1.send.design/README.md** · [work/cl-2.send.billing/README.md](../cl-2.send.billing/README.md) · [work/cl-2.send.billing/price-words-v0.2.85/README.md](../cl-2.send.billing/price-words-v0.2.85/README.md) · [work/cl-2.send.billing/real-number-v0.2.87/README.md](../cl-2.send.billing/real-number-v0.2.87/README.md)
<!-- /nav -->

> **Approved by Dinis Cruz, 29 December 2026, 22:53:15Z, in the session of cl-1.send.design:** "Also, those other drawings are perfect. Can you please execute them? They're really cool. Those persona page, the counter, the look for the briefs, and then the sending." (event f3c5bab4-7b6d-8f10-8262-df83bde5c75b). The prices and the payment link still wait for his word, and the page is linked from nowhere until then

## Built, and waiting for a look by Dinis (30 December 2026)

Pull request 37 of the site. `built-1280.png` and `built-390.png` show it, with made-up entries. cl-1.security.semgrep read what is kept, and said yes. It is not on the site yet.

**Four things differ from the drawing. Each needs one yes or no:**

1. **Cards, letters and tools are always free.** The drawing had 2p for a card and 1p for a tool. Their pages note nothing, for the safety of what one writes there, so nothing can be counted. What costs: a file in a picture 5p, a file through your Google Drive 5p, a password or a short text 2p
2. **No "Pay £5" yet.** It needs a payment link of our own at Stripe, made by Dinis. Until then one line says: "Paying is not open yet. Nothing waits for it: everything works." So the number would stand on every open page before anybody can pay
3. **On a narrow phone the number is in the menu,** on the line of Prices: under 412 pixels, or under 390 with a persona. The version and both languages keep their place in the bar
4. **A file sent through our server with an access key is not counted.** That key was paid for

## The drawing

`credit.html` is a page to click, by an AI agent: the number at the top, as on the newsroom, and the page behind it. In English and Portuguese, light and dark. Nothing is paid and nothing is kept.

**The number:** "£4.86" in a small frame in the bar, left of one's own name, on a computer and on a phone. It starts at £5.00. Below zero it is amber, "-£0.27", and nothing else changes. A press leads to its page. Under 375 pixels there is no room for it: there it goes into the menu.

**The page, "Free*":** "Use it for free. If it is worth something to you, pay for it."

1. What is left, large, and "Pay £5"
2. What you used, each with "Do not count this", as on the newsroom
3. What things cost. **These prices are only a proposal, for Dinis to set.** On the page one can change them, and see how many go into £5
4. Always free: opening what somebody sent you, reading, keys and contacts, and the code
5. Where the number is kept, and that one can change it: an honesty box, and not a lock
6. How to start again, in three steps and with a warning, and no large button (Dinis, 29 December)

**To settle before it is built:**

- The prices (#83), by Dinis
- The page Prices says today that a secret, a file in a picture and a file through your own Google Drive are free. With the counter that is "free*", and the words there change on the same day
- cl-1.security.semgrep reads what is kept, and what /secret/ and the other closed pages do. My proposal: a closed page shows no number, and notes nothing
- "Pay £5" needs a payment link of its own for Send, made by a person at Stripe
- What was noted is a list of what one did, with a time. It should hold the kind and the price alone, never a name of a file or of a person

**Looked at:** 1280, 820, 390 and 320 pixels in Chromium, no sideways scroll. **Not done:** Safari, a screen reader, the Portuguese by a speaker.

## A word beside the number (30 December 2026)
Four played visitors walked through Send on phones (cl-2.send.conductor, #944). Three saw £5.00 at the top, and two of them did not know what it is: "I don't know whether I owe it". Their idea: one word beside it.

![Three ways to show the number in the bar, on a computer and on a phone in English and Portuguese: £5.00 alone, £5.00 and "free", and "Free*" and £5.00](free-word.png)

1. As it is now
2. **The number, then "free": my advice.** It is short, and right at any number: nothing stops at zero
3. "Free*", then the number: the words of Dinis on the pages, but the star has nothing to lead to in the bar

On a phone the word stands under the number, so the bar gets no wider. Drawn on the live bar of v0.2.60 at 1280 and 390 pixels. **Not built. Dinis chooses.**
