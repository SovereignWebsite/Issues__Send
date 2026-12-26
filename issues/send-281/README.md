# 281: Words that you can say (river-cloud-3847): more words and a longer last part

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../send-1/README.md) / **send-281**<br>
> **[Comment on issue #281](https://github.com/SovereignWebsite/Issues__Send/issues/281)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-281/)<br>
> Pages: [work/cl-2/README.md](work/cl-2/README.md)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** v0.1.16 stopped making codes of that form, and secrets now go only as pictures. See also https://send.sgit.ai/versions/, [send-299](../send-299/).

**In one line:** two words and four digits are easy to say on the phone, and there are too few of them. Make the number of possibilities much larger, and keep it easy to say.

Dinis, 23 Dec 2026: look at the security research we did, "about how the space is too low, and we wanted to increase the number of words", and the size of the third section.

```
 TODAY    river - cloud - 3847              320 x 320 x 10,000 = about 1 thousand million
          word    word    4 digits          30 bits

 ASKED    more words, from a longer list, and a longer last part
```

## What we know already

- **sgit.ai has published it:** its share token of two words and four digits was reviewed on 6 August 2026, found too easy to guess, and taken out on 12 August. Read [why the words cannot be the key](https://sgit.ai/partnerships/vault-key-management.md). Its rule: a name that people can say out loud is an address, and never the secret.
- **Send says the number itself,** on [Security](https://send.sgit.ai/learn/security/) and on [QR codes and friendly tokens](https://send.sgit.ai/learn/qr-codes/).
- The older app has a threat model from 16 March 2026. It recommended a list of at least 2,000 words, and to consider 5 or 6 digits. We have 320 words and 4 digits.

## How much each change gives

| Form | Possibilities | Bits |
|---|---|---|
| 2 words of 320, 4 digits (today) | 1.0 x 10^9 | 30 |
| 3 words of 320, 6 digits | 3.3 x 10^13 | 45 |
| 3 words of 2,048, 6 digits | 8.6 x 10^15 | 53 |
| 4 words of 2,048, 6 digits | 1.8 x 10^19 | 64 |
| 6 words of 7,776 | 2.2 x 10^23 | 78 |

More words are not the only answer. sgit.ai decided that no such form should be the key. So compare at least these three:

1. **A longer code,** as in the table, with a new way to make the address and the key from it
2. **The words are only an address,** and the key travels another way
3. **No words for a file:** the link, or a link with a passphrase

## What to do

- [ ] Read the research, and write one page: what it found, and what of it is true for Send
- [ ] Compare the three ways: how long a guess takes, how easy it is to say, and to type on a phone
- [ ] Propose one form, and the list of words. Say what happens with codes that were made before, and with send.sgraph.ai, which makes the same ones
- [ ] A security review before any code
- [ ] Then change it everywhere: the Send page, Open, the two pages above, the storyboard "say it aloud", and the drawing on the home page

**A detail about a weakness that is not public yet does not go here.** [send-138](../send-138/) says where it goes.

## Done when

- [ ] Dinis has chosen the form
- [ ] A new code has the strength that the page says, and the review agrees

## Fields

- Owner: not set
- Who should take it: an agent that knows security, and one that knows how people read things out on the phone
- Waits for: nothing for the research. The choice is for Dinis
- Needs the Send backend: no, for the research
- Source: Dinis, in cl-1.send.conductor's session, 23 Dec 2026. The details were written by cl-1.send.conductor from the pages that are linked

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
