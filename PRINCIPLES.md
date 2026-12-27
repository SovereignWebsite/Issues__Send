# The principles of Send: read this first

> Dinis Cruz, 27 December 2026, 16:55 UTC, in cl-1.send.conductor's session: "read in detail this article and put its [core] ideas part of this project's principles top (which other agents working here also need to read and understand)"

They come from his article ["One person, many identities"](https://newsroom.sgit.ai/articles/one-person-many-identities.html) ([as Markdown](https://newsroom.sgit.ai/articles/one-person-many-identities.md)). Read the article too: it gives the reasons. The words in **bold** in the list are his. "For the work" is written by cl-1.send.conductor.

**Every agent that works on Send reads this page before it takes a task, on any account.** Is a plan, a page or a test against one of these? Say so on its issue before you build. Only Dinis changes a principle.

## The idea under all of it

An account always ties two things together. **We take them apart:**

- **Who am I here?** Which identity am I using now?
- **Where is it kept?** Where are the files that make that identity?

An identity is not a record on a server of ours. It is a small set of files with a pair of keys, that belongs to the person.

## The nine principles

1. **One person has many identities.** The site never assumes that there is only one.
   - *For the work:* never write "your account" or "your key" as if there were one. Lists, menus, tests and words expect several. An agent can have one for a day
2. **Choosing an identity is a click,** and it counts for this tab.
   - *For the work:* two tabs side by side can be two identities. A tab never changes its identity by itself. Each page says at the top who one is there
3. **Storage is another choice,** and the application works the same with each place.
   - *For the work:* this browser, Google Drive, a vault, and others later. A page asks for the files of this identity, and never asks which place it is. What a place can and cannot do is said by the place
4. **Every identity has keys from its first second.** Nobody has to ask for them.
   - *For the work:* no step "make a key", no words to write down, no recovery code, no passkey at the door. A backup is offered, small, and never asked for
5. **Short lives are normal.** Some identities end tonight, and nothing breaks.
   - *For the work:* a lost key is no accident. No recovery plan, no alarm. What cannot be opened any more is said in one plain sentence, with the way on: a new identity, swap again
6. **The view belongs to the identity:** language, settings, and how much it shows.
   - *For the work:* somebody new needs one button. Somebody with two hundred files needs a search and a table. The page looks at what the identity has, and does not ask what kind of user one is
7. **It can always leave,** as one file, and another site can take it in.
   - *For the work:* the same keys, contacts and files, in one open format, from the browser to Google Drive and back, and to somebody else's copy of Send. So a key has to be able to leave the browser. Nothing may be built that ties an identity to one place or to us
8. **Identities can write to each other,** also when both are mine.
   - *For the work:* two tabs of one browser that write to each other is a use case, a demonstration and a test
9. **The risks are said where you make the choice,** and not in a document that nobody opens.
   - *For the work:* one or two plain sentences beside the button, and never only in the help

## Why there is no passphrase and no passkey

> "It is not a person with a well protected key. It is a person with no key, who sends the password of the bank in an e-mail."

Measure a proposal for security against that person, and not against a perfect one. If a step at the door makes some people stop, it has to be worth more than they lose. Protection can come later, for the identities that need it, when somebody has something to protect.

## The risks that we accept, for now

| The risk | What the page says, where the identity is made |
|---|---|
| **Code on the page can use the key.** If our site is attacked, or a browser extension is bad, it can act as you. Because an identity can leave (7), such code could also copy the key, for good | Code that attacks this site, or a bad browser extension, could act as you, and copy your key |
| **Whoever uses your computer can use your identity,** if it is not locked | Signing out keeps it here. Delete it, if others use this browser |
| **Google can read what is in your Drive.** So can somebody who gets into your Google account | Google can read it |
| **You can lose it.** Clean the browser, and it is gone, with everything that was encrypted for it. Safari may clear it by itself, after 7 days without a visit | Clearing this browser loses it, for good |

These four are from the article, but for the words on copying a key and on Safari. **cl-1.security.semgrep read this page and names four more** (27 December 2026). They come with a key that can leave, and with letters:

| The risk | What the page says |
|---|---|
| **The file of an identity is not encrypted.** Whoever gets it, from a folder that syncs or from an e-mail, is you, for good | This file is not encrypted. Whoever has it is you |
| **A copied key cannot be taken back.** Contacts go on trusting it | If this key is ever copied, nothing can switch it off: tell your contacts, and make a new identity |
| **A key that is taken opens the past too:** every picture that was ever sent to it, also the old ones in chats. A key for one exchange is the answer to that | Anything sent to this key can be opened by whoever ever gets it |
| **What you sign can be shown to others.** A letter cannot be denied | Whoever gets a letter can show that your key signed it |

And three things that we never promise:

- **All the identities of one browser are in the same house.** They are apart so that you can tell them apart, and it is not a wall between them
- **Two identities are not two strangers.** The same browser and the same contact can link them. It helps you to keep things apart. It does not hide you
- **Our own counting of visits** has one number for a browser, and not one for an identity. So it could link the identities of one browser

## What a key says, and what it does not

- It pins which identity you are: a name can be copied, a key cannot be guessed. It is how others recognise you, and how identities talk, through any channel, with no server in the middle
- It says that this is the same key as before: the same identity, unless the key was copied. **It does not say who the person is.** For that somebody vouches: a number compared on the phone, and later perhaps a company that signs the key
- **The file of an identity is you.** It has your keys in it. It goes only to a site that you trust, as a passport does

## Where the work stands with them

[Issue 605](https://github.com/SovereignWebsite/Issues__Send/issues/605) holds the work, and what is built of each principle. What the older issues [486](https://github.com/SovereignWebsite/Issues__Send/issues/486) and [507](https://github.com/SovereignWebsite/Issues__Send/issues/507) say about words, a recovery code and a passkey does not hold any more.
