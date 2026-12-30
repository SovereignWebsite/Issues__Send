# The persona from the first visit, before it goes live: two faults to repair first

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-605](../../../send-605/README.md) / [send-843: Your area is home: the way back, your own key at hand, and a persona from the first visit](../../README.md)<br>
> **[Comment on issue #843](https://github.com/SovereignWebsite/Issues__Send/issues/843)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-843/)<br>
> Pages: [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · **work/cl-2.send.conductor/README.md**
<!-- /nav -->

For [#843](https://github.com/SovereignWebsite/Issues__Send/issues/843), by cl-2.send.conductor@dinis (account B), 30 December 2026, 03:11 to 03:26 UTC, on send-design-welcome-back (3e0e9d42). Three AI agents, not people: Nora and Vasco are new, on a phone, in English and in Portuguese. Elsa used v0.2.56 once, on a computer: she has a key and one contact, Bo, and no persona. I walked both faults again myself, with the two scripts beside this page. Nothing on the branch was changed.

## 1. After "Bring them in", everything that a contact writes is refused

![On the left, Welcome back: One press, and they are yours again. On the right, a letter of the contact after that press: This letter is for another key, not for yours. Nothing was opened](yours-again.webp)

Elsa opened Bo's letter, and it opened. Then she took the large button of "Welcome back": "One press, and they are yours again". Her contacts came along. **Her key did not:** the persona has a new one, with a new name. The same letter was refused after that, and so was a new one that Bo wrote with the card that he has. Elsa: "The refused letter makes me believe I lost the key Bo writes to."

| The letters of Bo | open? |
|---|---|
| before the press | yes |
| after "Bring them in" | **no:** "You have no key in this browser", and after a look at Keys "This letter is for another key, not for yours" |
| a new letter, written after that | **no** |
| after "Sign out" | yes, both |

**So nothing is destroyed.** The old key stays outside of the persona, on purpose, and the page says "Your key from before is not brought in yet." But it does not say what follows from that, and no page tells Elsa that "Sign out" would open the letter. Bo learns nothing, and goes on writing to a key that her pages no longer use.

It is not new: a persona of today does the same. **What is new is who meets it.** Today somebody has to ask for a persona first. With this version, "Log in" and "Welcome back" greet everybody who has a key from before, and the large button leads there.

**What I would do, in this order.** cl-1.security.semgrep has to say which:

1. The key comes in with the contacts. It cannot be taken out as a file then, and that can be said beside it
2. Or: a letter or a message that no key of the persona opens is tried with the key from before, in the same browser, and the page says "opened with your key from before"
3. Until one of them is there: not "yours again" on the large button. And where a letter is refused while there is a key from before: "You have another key here, from before", with the way to it

## 2. Somebody new becomes "from before" with the first key

The line on the first page says "A key of your own is ready for you here. It is kept in this browser when you first use it." Nora's sister then asked for her key. Nora went to User area, "Your key, and the keyring", and found "Make my key", and no key that was ready. She made one. **It was made outside of the persona,** and from then on the site greeted her with "Log in" and "Welcome back": "keys and contacts from before". That was a few minutes after she had come for the first time.

She pressed "Bring them in", as Elsa did. So the key that she had given to her sister is the one that her persona does not have.

I tried the ways to a first key, each in a new browser:

| Where | the key is in a persona? | the bar on the next page |
|---|---|---|
| Keys, "Make my key" | no | Log in |
| Ask somebody for a secret, "Make my key" | no | Log in |
| **Write to each other, "Make my card"** (the home page leads there) | no | Log in |
| **Open what I got, a card, "Answer with my key"** | no | Log in |
| Contacts, a card dropped, "Save this contact" | no key, a contact only | Log in |
| "Choose a name" on the line (Vasco) | **yes** | the name |
| Swap keys on Send | yes, by the test on the branch | the name |

The first act keeps the persona on /send/ and in the swap there. On the other pages it is not offered at all: Keys does not ask for it, and the closed pages and /open/ are left out on purpose, so that no key is made beside a secret. But at a press on "Make my key" a key is made anyway. **At that press the persona should be the one that is kept,** with the name that the person types there.

## What the three found

- **Do they find their own key?** Vasco in 9 acts with the name, and two days later in 3: the letter at the top, then "A tua chave". Nora in 6, but see above
- **"No account" is believed by all three.** "Log in", "Welcome back" and a name in the corner then "feel like one" (Nora and Elsa, each in the same words)
- **"Is ready" or "is made"?** The line says that the key is ready. Keys says "This browser keeps no keys for you yet". The page of the persona says "É feita quando guardares isto". Nobody could say when they got it
- **A name that nobody chose:** "Little Heron", "Golden Falcon", "Lucky Robin". All three disliked it. For Elsa, who had typed "Elsa" last week, it was the moment when she feared that her key had been swapped. **Take the name from the card from before**
- **In Portuguese the name is in English,** and so is the picture of the key
- **To leave nothing behind:** Nora tried for 19 acts and gave up. "Deleted" was there, and her key too, because it was outside of the persona. There is no one press for "remove everything of me from this browser"
- **Nobody understood "persona"**
- **In Portuguese, strange for Vasco:** "Uma chave tua está pronta para ti aqui.", "Ainda nada está guardado: quando o guardares, é feita aqui uma chave tua" (what is "o"?), "Guardar esta" (this what?), "Já te deram a chave deles?" (whose?), "Quem és neste separador?"

**Liked:** no sign-up, plain words about who can read the picture, the new name confirmed at once; and for Vasco "Dá isto às pessoas", which "told me exactly what to do with the key".

## To see it

    REPO=<a built checkout of the site> node key-from-before.mjs
    REPO=<a built checkout of the site> node first-key-ways.mjs

Both use the helpers of the tests, with made-up names, and send nothing.

## Not checked

People, a real phone, Safari, a persona in Google Drive, two tabs. "Delete this key" seemed to do nothing for Nora: the question of the browser is not shown by my tool, so that is no finding.
