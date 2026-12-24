# Something you can say: a name of three words, and a key of six

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../send-1/README.md) / [send-281: Words that you can say (river-cloud-3847): more words and a longer last part](../../README.md)<br>
> **[Comment on issue #281](https://github.com/SovereignWebsite/Issues__Send/issues/281)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-281/)<br>
> Pages: **work/cl-2/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 24 December 2026, for issue 281. Research and a proposal. No code of Send has changed.

> "about how the space is too low, and we wanted to increase the number of words"

_Dinis, 23 Dec 2026, as cl-1.send.conductor wrote it in the issue._

## The proposal

**Two things to say, and never one:**

```
 THE NAME     river cloud amber                               in the chat, on paper, or on the phone
              says WHERE the file is. Not a secret

 THE KEY      maple orbit cedar velvet stone lake             only on the phone, or face to face
              OPENS it. Six words
```

- **The browser makes both, each at random.** Nothing in the name says anything about the key
- **The person who gets it** opens `send.sgit.ai/open/`, types the name, and the page asks for the six words
- **For one person with a key,** the name is enough. Only their key opens it, and there are no words to tell
- **No # and no long link** (#299). A name is for the moments when a picture (#280) does not work: a call, a letter, a slide

**Why not one longer code,** as we first thought? Because people put it in the chat in one piece, and then the chat has everything. A name and a key can go two ways. And it is hardly longer: nine words, against four words and six digits.

## For Dinis to choose

| | What you say | Strong enough? |
|---|---|---|
| **A. A name and six words** (proposed) | 3 words, and then 6 words | Yes, and the name alone opens nothing |
| B. One longer code | 4 words and 6 digits | Yes, but whoever sees it has the file |
| C. No words for a file | nothing. A picture, or text | Yes, but not on the phone |

**And the list:** may the words come from a new list of 2,048, in place of our 320? That makes our passphrases of six words much stronger too, with no more to say.

## What we knew already

- **sgit.ai had the same kind of code and took it out** on 12 August 2026. Its rule: "a name people can say out loud cannot also be the secret" ([why the words cannot be the key](https://sgit.ai/partnerships/vault-key-management.md)). A keeps that rule for the name. The six words are a real passphrase, and they never help to find the file
- **Send makes no new codes since 23 December 2026,** and [says why](https://send.sgit.ai/learn/security/)
- **Magic Wormhole is the known example of a short code,** with only 16 bits. It works because both people are there at the same moment, and a wrong guess ends it. Its makers also write what happens when the words make the address too: somebody ["just makes a table"](https://magic-wormhole.readthedocs.io/en/latest/attacks.html) and reads the words back. They say that it would need "maybe 80 bits (ten words)" and a slow calculation. **We store a file for later, so their way does not fit, and their warning does**

## How strong, how long to say, how much to type

One graphics card (RTX 5090) tries 18,577 passphrases a second at our 600,000 rounds. The time is for half of all possibilities.

| Form | Bits | One card | 1,000 cards | Dollars | Seconds to say | Keys to press |
|---|---|---|---|---|---|---|
| 2 words of 320, 4 digits (the old code) | 30 | too few | too few | | 2.8 | 16 |
| 3 words of 320, 6 digits | 45 | 28 years | 10 days | 122,495 | 4.2 | 24 |
| 3 words of 2,048, 6 digits | 53 | 7,326 years | 7 years | 32 million | 4.4 | 27 |
| 6 words of 320, our passphrase today | 50 | 916 years | 334 days | 4 million | 3.9 | 35 |
| 4 words of 2,048, 6 digits | 64 | 15 million years | 15,000 years | 66 thousand million | 5.1 | 34 |
| **6 words of 2,048** | **66** | 63 million years | 63,000 years | 276 thousand million | 4.3 | 42 |
| 6 words of 7,776 | 78 | more | more | more | 4.6 | 47 |

- **Words are better than digits.** One word of 2,048 is worth more than three digits, and takes less time to say
- **A longer last part alone is not enough:** three words of 320 and six digits are weaker than the passphrase that we have today
- **Fewer keys on a phone:** in the new list the first four letters are enough, so the page can fill in the rest. Six words are then about 24 letters

**Where the numbers come from:** the speed is [a published benchmark of hashcat](https://gist.github.com/Chick3nman/09bac0775e6393468c2925c1e1363d5c), 11,157,200 a second at 999 rounds, and I calculated it for 600,000. A card at 0.50 dollars an hour is my guess. The seconds are a speech program at 150 words a minute, and not a person, who also waits while the other one writes.

## The list

| List | Words | Letters until a word is clear | Sound the same | Pairs one sound apart |
|---|---|---|---|---|
| Send today | 320 | 4 | 0 | 58 |
| BIP39, known from crypto wallets | 2,048 | 4 | 4 | 1,475 |
| EFF, the large one | 7,776 | 9 | 19 | 3,215 |
| **New: [`words-2048.txt`](words-2048.txt)** | **2,048** | **4** | **0** | **44** |

**The new list has 279 of our 320 words,** and 1,769 common ones from the two lists of the EFF. The other 41 of ours sound like another common word, and somebody who hears them may write the wrong one: rain and reign, steel and steal, whole and hole. The 44 close pairs are all from the words that we have already.

**I read a first version of the whole list** and took out what nobody wants to get in a message: illnesses, weapons, religion, politics, brands, and nationalities. Also numbers as words, because people type them as digits, and words with an American and a British spelling.

**Not BIP39:** people know those words as the key to a wallet, and are told never to give them to anybody. A page that asks for six of them looks like a trap.

## What it has to keep to

For the security review, before any code:

1. **The address comes only from the name, and the key only from the six words.** Neither helps to guess the other
2. **A new random salt for each file,** so that a calculation for one file is worth nothing for the next
3. **Whoever guesses a name finds only locked data.** They learn that there is a file, how large it is, and when it came. Three words are 8.6 thousand million names, and the server can count tries
4. **If a name is taken,** the browser picks another one and never writes over a file

## Codes from before

- **They still open here,** as today. We make no new ones
- **send.sgraph.ai still makes the old kind,** and cannot open the new one until it learns it. That is a decision for the owner of that site

## Not done, and not known

- **A person has to read the list, word by word,** before it is used. I read a first version, and not every word of the last one. The sounds are American English, from a program
- **Not tried with people:** say nine words on a bad line, and see what arrives. It is a good task for synthetic users first (#234)
- **Not checked:** whether the server takes an address that is made from a name without a change, and what it answers when it is taken
- Other languages. The words are English

## The files

| File | For |
|---|---|
| `words-2048.txt` | the list, one word on each line |
| `make_list.py`, `lists.py` | make the list again |
| `measure.py` | makes both tables |

**The words** are from Send and from the [word lists of the EFF](https://www.eff.org/dice) (CC BY 3.0 US). The order "most common first" is from wordfreq.
