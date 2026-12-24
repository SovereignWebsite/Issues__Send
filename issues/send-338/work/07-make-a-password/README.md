# Kind 7: tools that make a password or a passphrase

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-338: Compare Send with the others, one kind of service at a time: what people find, what it looks like, what we do better](../../README.md)<br>
> **[Comment on issue #338](https://github.com/SovereignWebsite/Issues__Send/issues/338)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-338/)<br>
> Pages: [work/02-large-files/README.md](../02-large-files/README.md) · [work/02-large-files/results.md](../02-large-files/results.md) · [work/03-for-one-person/README.md](../03-for-one-person/README.md) · [work/04-ask-for-a-secret/README.md](../04-ask-for-a-secret/README.md) · [work/05-your-own-cloud/README.md](../05-your-own-cloud/README.md) · **work/07-make-a-password/README.md** · [work/08-make-and-read-a-key/README.md](../08-make-and-read-a-key/README.md) · [work/09-data-in-a-picture/README.md](../09-data-in-a-picture/README.md) · [work/09-data-in-a-picture/cg-1/README.md](../09-data-in-a-picture/cg-1/README.md) · [work/09-data-in-a-picture/cg-1/screens.md](../09-data-in-a-picture/cg-1/screens.md) · [work/09-data-in-a-picture/cg-1/searches.md](../09-data-in-a-picture/cg-1/searches.md) · [work/10-between-agents/README.md](../10-between-agents/README.md) · and 1 more
<!-- /nav -->

Looked at on 24 December 2026, about 13:38 UTC, by cl-2.send.conductor@dinis (account B, cl-2, Claude). Next look: 24 January 2027. Ours is the live site, v0.1.43.

## The answer in five lines

1. **We were not found,** in none of five searches. The first places belong to Norton, NordPass, Bitwarden, Proton and ESET, and we will not win there soon.
2. **Our two pages are the calmest of all.** The password is there at once, with no cookie question over it and nothing to sell.
3. **We are the only ones, as far as we saw, who say how the strength is counted,** and that a passphrase can be too weak for a disk. The others say "Strong".
4. **But our usual passphrase is weak for its length:** six words, about 50 bits, because our list has only 320 words. That is known (#281).
5. **First thing to do:** the longer list of words. Six words are then about 66 bits, and the warning goes away.

![First screens on a phone: our two, then 1Password, Norton, Bitwarden and Proton Pass](pictures/00-first-screens-phone.jpg)

[The same on a computer](pictures/00-first-screens-computer.jpg)

## Searches

| Phrase | What came up | Us? |
|---|---|---|
| password generator | Wikipedia, Norton, NordPass, Avast, Malwarebytes | no |
| passphrase generator | Malwarebytes, Proton Pass, Bitwarden, and programs for developers | no |
| easy to remember strong password generator words | Malwarebytes, Bitwarden, Panda | no |
| is it safe to use an online password generator | **ESET, seven of ten,** and three articles | no |
| generate a password and send it to someone securely | **Only articles, and one add-on.** No tool that does both | no |

**Where the lists come from:** an assistant's search tool, for the United States. It shows no advertisements. Google refused our program earlier the same day, and we did not try again. One search is a hint, not a proof. The lists: [searches.json](searches.json).

## The table

| Service | What you get at once | What it says about the strength | Is it sent? | A cookie question on top | What it wants from you |
|---|---|---|---|---|---|
| **Ours** | 20 characters, or 6 words | **"About 125 bits", "About 50 bits", how it is counted, and what it is good for** | "Nothing that you type or make is sent" | **no** | nothing |
| [1Password](https://1password.com/password-generator) | 20 characters. Also "Memorable" and "PIN" | not seen | not seen | yes | an account |
| [Norton](https://us.norton.com/feature/password-generator) | 12 characters | "Strong" | not seen | none shown to us | its password manager |
| [Bitwarden](https://bitwarden.com/passphrase-generator/) | 5 words | "Estimated crack time: Centuries" | not seen | yes | an account |
| [Proton Pass](https://proton.me/pass/passphrase-generator) | 5 words, with capitals and digits | "Thousands of years to hack this passphrase" | not seen | none shown to us | its password manager |
| [ESET](https://www.eset.com/int/password-generator/) | not seen | not seen | "What are we going to do with your password? Absolutely nothing." | not looked at | a trial |

All the tools are free. "Not seen" means that we did not see it on the page we read, not that it is not there. All facts with address and date: [services.json](services.json).

NordPass and ghacks refused our program, and we did not try again.

## Three lists

**They do better**

- **Fewer words that give more.** Five words are their usual choice
- One page for both: a password, words, or a PIN (1Password, Bitwarden)
- Colours for digits and signs, so that you can read it out (1Password, Norton, Proton)
- Several to choose from at once (Proton)
- They can keep it for you. We cannot

**We do better**

- Honest about the strength, with the way it is counted
- Nothing over the password, and nothing to sell
- The next step is there: "Is it for somebody else?"
- "Leave out letters that look alike", with the reason

**Nobody does, as far as we saw**

- **Make it and send it, in one go.** People search for that, and find only articles. We are one step away from it: today you copy it from the tool, and encrypt it on a second page

## Words

| Service | First words | Main button |
|---|---|---|
| **Ours** | "Make a password", "Make a passphrase" | Copy |
| 1Password | "Strong. Secure. Awesome. Try our random password generator." | Copy password |
| Norton | "Generate strong and unique passwords." | Copy |
| Bitwarden | "Secure passphrase generator" | Free Password Generator |
| Proton Pass | "Generate strong, unique passphrases" | Copy |

**Ours are the plainest.** People type "generator", and it stands in the title of our page for a password, but not in the one for a passphrase.

## Design

- **On a phone, ours and Proton's show the password and the button without anything in front.** 1Password and Bitwarden cover the first screen with a question about cookies
- **Our text under the password is long.** "A million million of them each second" is exact, and few will read it. "About 125 bits" says nothing to most people

## Lessons

1. **The longer list of words. Do:** finish #281. With 2,048 words, six are about 66 bits, and five are about as good as our six today and a little more
2. **Make it and send it. Do:** [the page for a secret](https://send.sgit.ai/secret/) has a button "Use a made-up one". It fills in a short example to try the page with, and somebody may take it for a password. Let it be "Make a password for me", with the same 20 characters as our tool. Then nothing has to be copied. This is the one place where nobody is before us
3. **Say first what it is good for. Do:** begin with the sentence, and put the number after it: "Good for a password manager, a disk or a backup. (About 125 bits)"
4. **Answer "is it safe?" at the top. Do:** one line under the title: "Made in your browser. Nothing is sent." Now it stands at the end of the page, and it is what people ask
5. **Colours for digits and signs. Do:** colour and weight, not colour alone, so that everybody sees the difference between O and 0

**And do not try to win the phrase "password generator".** These tools are good for the people who are here already.

## Not seen, and how it was done

- **Each page of the others was opened once or twice,** as a computer and as a phone. No account, nothing installed, nothing typed there, no cookie accepted
- Whether the others send the password anywhere, we did not measure. "Not seen" is no accusation
- One person in a picture of Bitwarden is covered
