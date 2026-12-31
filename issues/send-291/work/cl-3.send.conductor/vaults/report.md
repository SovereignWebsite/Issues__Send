# First-visit test: https://send.sgit.ai/vaults/

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../../send-222/README.md) / [send-291: The documentation of Send: one complete site, looked after in rounds until it is good](../../../README.md)<br>
> **[Comment on issue #291](https://github.com/SovereignWebsite/Issues__Send/issues/291)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-291/)<br>
> Pages: [work/cl-2/README.md](../../cl-2/README.md) · [work/cl-2/live-v0.2.0/README.md](../../cl-2/live-v0.2.0/README.md) · [work/cl-2/short-lists/README.md](../../cl-2/short-lists/README.md) · [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/visitor-1-phone.md](../visitor-1-phone.md) · [work/cl-3.send.conductor/visitor-2-computer.md](../visitor-2-computer.md) · [work/cl-3.send.conductor/visitor-3-phone.md](../visitor-3-phone.md) · [work/cl-3.send.conductor/agents/README.md](../agents/README.md) · [work/cl-3.send.conductor/agents/visitor-1-every-path.md](../agents/visitor-1-every-path.md) · [work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md](../agents/visitor-2-person-and-agent.md) · [work/cl-3.send.conductor/examples/README.md](../examples/README.md) · [work/cl-3.send.conductor/examples/report.md](../examples/report.md) · and 31 more
<!-- /nav -->

This test was run by an AI agent playing two first-time visitors. It is not a person, and the reactions below are simulated. 29 Dec 2026.

**Version:** /vaults/version.json is a 404 ("There is no page here"). The site's /version.json says `{"version": "v0.2.44", "date": "2026-12-28"}`; the header shows "v0.2.44 beta". The page footer says the encryption code is "release v0.1.3 of the Send API".

Screens (JPEG q70, all under 150 KB) are in this folder: v1-01 to v1-05, v2-01 to v2-04. Every input with a value and every key-shaped text was covered with a filled black bar before the shot.

## Visitor 1: phone (390x844, touch), small-business owner

**Ten seconds (v1-01).** "A vault is a folder of files, encrypted here, versioned like git" ... "It's somewhere to keep files safely, I think. 'Versioned like git' and `sgit clone` are for programmers, so maybe it isn't for me. There is a box that says Project files and a Create button, so I'd type a name and press Create."

**Steps**
1. Read the intro and the green box: "To create a vault, or to write to one, you need an access key: set one in Settings. Opening a read key needs nothing." Understood: "I need some kind of key first. I don't know what an access key is, or how it differs from the 'vault key' and 'read key' in the line above." Partial match.
2. Typed the made-up name "Shop receipts 2026" and tapped Create (the button is enabled although no access key is set). It showed "Loading the library, deriving keys, writing the first commit…", then "The access key is missing or wrong. Put the right one in Settings. EAUTH What you can do" (v1-03). Understood: "So I was right, I can't. What is EAUTH? I never had a key, so why does it say wrong?" Match on the outcome, poor on the words.
3. Tapped "set one in Settings" (v1-04): "You need one to send a file through our server ... It is for the server send.sgraph.ai ... You have none? Request a key by email. We make each one by hand." Understood: "I have to email someone and wait for a person to make me a key. And it's for a different website, send.sgraph.ai?" Stopped here: the visitor will not email anybody (and the test rules forbid it).
4. Scrolled /vaults/ to "How a vault differs from a transfer". The table helped a little ("Reach for it when: a thing is read repeatedly, updated, or browsed"), but "transfer", "commits", "a versioned tree of files" and "derived one way from the vault key" lost them.
5. Opened "Vaults and keys, in full" (v1-05). It is a table of four key types, prefixes like `sgit_private_vault_<passphrase>:<vault id>`, "persona", "merge", "rotating". "This is far too technical. I still don't know if I can keep my invoices here."

**Puzzling words:** vault key, read key, access key, write key (four keys before any file is stored), "versioned like git", `sgit clone`, commit, transfer, EAUTH, "derived one way", persona, send.sgraph.ai vs send.sgit.ai.

**Where they stopped:** Settings, at "Request a key by email. We make each one by hand." The /vaults/ page did say an access key is needed, but not what it is, what it costs, or how long it takes. Prices was not visited by this visitor.

**What they were never told:** whether a vault is free, how much fits, whether it works from a phone day to day, and what happens if they lose the key (only on the long page: "There is no reset").

## Visitor 2: computer (1280x800), was sent a vault key by a colleague

**Ten seconds (v2-01).** "Vaults: folders of encrypted files. It says 'The vault key stays on this device; the read key is the one you hand out.' My colleague sent me a vault key, so did they do it wrong, or is mine really a read key? I'd look for a box to paste it into. The only box here is to create a vault, so I'll click 'open a read key'."

**Steps**
1. Clicked "open a read key" in "No vaults on this device yet. Create one below, or open a read key and keep it." That went to /open/, "Open what you got. Somebody sent you a picture, a link or a text? Give it to this page." (v2-02). The words "vault" and "key" do not appear on that screen; the examples shown are picture cards ("A secret with a passphrase"). Understood: "Is this the right page? It's about pictures." Weak match.
2. Pasted into "You got a link or a text? Paste it here" a **made-up** vault-key-shaped string (fake words, fake id; no real key was used) and clicked Open. Result (v2-03): heading "Somebody sent you files", and under it "Vault not found: HEAD ref missing". Understood: "It says somebody sent me files and in the same breath that it isn't found. What is a HEAD ref? Is the key wrong, has my colleague deleted it, or did I paste the wrong kind of key?" No next step, no link, no retry box on that screen. Mismatch.
3. Went to Keys (v2-04): "This browser keeps no keys for you yet." and "A vault key that is not written down is a vault that is lost, and a key pasted into a chat is a key that is kept by someone else." Understood: "So my colleague shouldn't have sent it to me in a chat? Nobody told me what to do about that." Nothing here opens a vault.

**Puzzling words:** vault key vs read key (which one did I get?), "open a read key" (it opens a page about pictures), "HEAD ref", "keep it", "On this device".

**Where they stopped:** after "Vault not found: HEAD ref missing". With a real key they might have got further; that was not tried. The page never said that a vault key and a read key both open the vault.

## Three worst problems

1. **Four kinds of key before anything happens.** Exact words: "The vault key stays on this device; the read key is the one you hand out." and "To create a vault, or to write to one, you need an access key". Better: "To make a vault you need an access key from us. We send it by email; say here what it costs and how long it takes (the real figures, which this test did not check). [Ask for one]. When you make a vault, this page creates two keys for you: one that lets you change it (keep it to yourself) and one that only lets people read it (give that one out)."
2. **The error after opening says files were sent, then that nothing was found, in jargon.** Exact words: "Somebody sent you files" / "Vault not found: HEAD ref missing". Better: heading "We could not open this vault", then "The key may be mistyped, or the vault may have been removed. Ask the person who sent it to check it and send it again. [Try another key]".
3. **The Create button lets you try, then blames a key you never had.** Exact words: "The access key is missing or wrong. Put the right one in Settings. EAUTH". Better: grey out Create until a key is set, with "You need an access key to make a vault. You have not set one yet. [Get an access key]" and drop the code EAUTH from what people see (or put it under "Details").

Also worth fixing: the link "open a read key" lands on a page about pictures; on /vaults/ add a box "Got a vault key or a read key? Paste it here", or make /open/ say "a link, a picture, or a vault key".

## What I did not try

No access key was requested or set; nothing was signed in ("User area" not opened), paid for, emailed or posted. No real vault or key was opened; the site offers no example or test vault for vaults (Examples page has none; "test agents" are for personal keys and were not tried). Prices, the storyboards, the Portuguese page, `sgit clone`, the keyring import, the phone icon, and the desktop menu's other pages were not tried. The Create test used only a made-up vault name. One made-up key-shaped string was pasted into /open/.
