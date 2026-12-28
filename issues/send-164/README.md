# 164: Share a secret as a picture, with nothing kept: the first thing we take to market

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../send-1/README.md) / **send-164**<br>
> **[Comment on issue #164](https://github.com/SovereignWebsite/Issues__Send/issues/164)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-164/)
<!-- /nav -->

> **Overtaken in part, 28 Dec 2026:** the column "with a passphrase" goes for new secrets ([#522](https://github.com/SovereignWebsite/Issues__Send/issues/522)). Live today: pictures sealed with words still open on send.sgit.ai.

## The idea

**You type a password, and you get a beautiful picture. You send the picture in any chat. The other person drops it on our page and reads the password.** Nothing is stored, by us or by anyone.

From Dinis, by voice, 22 Dec 2026: this is a workflow to "go to market, very quickly" with. It belongs to a group of uses that "require no state", no server and no back end, "because that's what allows us to scale".

![Cards made by ChatGPT, each a picture that says what it is and how to open it](images/the-image-is-the-invitation.jpg)

_From our article The image is the invitation, CC BY 4.0._

```
 SENDER, in a browser          ANY CHAT OR EMAIL           RECIPIENT, in a browser
 types the secret       -->    a picture: a butterfly, --> drops the picture on the page
 it is encrypted there         a planet, a landscape       reads the secret
                               with the data in it
 nothing is kept               see "Three ways" below      nothing is kept
```

**This one goes first.** Dinis, 22 Dec 2026: "we try to get that live as soon as we can. Because that's the first use case that adds lots of value."

**The secret travels as a picture, with a plain link to the page that opens it.** Dinis, 22 Dec 2026, after he tried the page: "we should be moving away from using the # to send the secret, I should be sent as an image with the user also given the link to open it". So the first version sends pictures, and a QR code is one kind of picture. [An early version](https://sovereignwebsite.github.io/Issues__Send/issues/send-68/work/secret/) that still uses a link can be tried, with made-up secrets only.

## Three ways to open it

| | Simple, no passphrase | Simple, with a passphrase | **The better way, which we promote** |
|---|---|---|---|
| The recipient needs | Nothing | The passphrase | A key, made in their browser once |
| What travels | A picture | A picture, and the passphrase by another road | One picture |
| If someone else gets the picture | **They can read it** | They still need the passphrase | It is useless to them |
| Task | [send-169](../send-169/) | [send-169](../send-169/) | [send-170](../send-170/) |

The picture says which of the three it is, [send-177](../send-177/).

## What we have already, in two halves

| | The strip | The cards |
|---|---|---|
| Made by | The newsroom, 20 Dec 2026 | ChatGPT, 21 Dec 2026 |
| What is good | It carries 4.2 KB of real data, and survived our tests of squeezing it | 23 designs that tell a person what to do |
| What is missing | It says nothing to the person. Short secrets are not read every time, and never on a dark card ([send-166](../send-166/)) | The data is only a sample, with no encryption |
| See it | [Try it](https://newsroom.sgit.ai/demos/secret-strip/index.html) | [The article](https://newsroom.sgit.ai/articles/the-image-is-the-invitation.html) |

**One product needs both,** and joining them is [send-168](../send-168/).

## Small tasks

- [send-165](../send-165/) Choose the smallest version of secret sharing that we can put in front of people
- [send-166](../send-166/) Bring in the picture engine: a strip that carries real, encrypted data
- [send-167](../send-167/) Design the picture around it: a card that explains itself **ChatGPT**
- [send-168](../send-168/) Join the two: the beautiful card on top, the strip that works underneath (after [send-166](../send-166/), [send-167](../send-167/), [send-177](../send-177/))
- [send-169](../send-169/) The simple way: a picture that opens on its own, or with a passphrase (after [send-68](../send-68/), [send-177](../send-177/))
- [send-170](../send-170/) The better way, and the one we push: a picture that only one person can open (after [send-166](../send-166/), [send-29](../send-29/), [send-177](../send-177/))
- [send-171](../send-171/) Let a company put its own pictures on it (after [send-168](../send-168/))
- [send-172](../send-172/) Find other ways to send a secret without keeping anything, and try the best two
- [send-173](../send-173/) Check that it is safe before anyone uses it for something real (after [send-178](../send-178/))
- [send-174](../send-174/) Plan how we bring it to people, and who we start with (after [send-165](../send-165/))
- [send-177](../send-177/) Decide what the picture says about itself: its type, how it opens, its colours and a checksum
- [send-178](../send-178/) The page for everyone: type a secret, choose a template, send it (after [send-169](../send-169/), [send-181](../send-181/))
- [send-209](../send-209/) Open our pictures on the home page of send.sgit.ai: drop, paste or choose
- [send-180](../send-180/) Make the page easy to find for people who search for a way to share a password (after [send-165](../send-165/))
- [send-181](../send-181/) Give a secret an end date, and refuse to open it after that (after [send-177](../send-177/), [send-169](../send-169/))

How we treat privacy is a reason to choose us, and has an issue of its own: [send-179](../send-179/).

Several of these wait for nothing, so different agents can start at the same time.

## Who it is for

People who need nothing kept are a group of their own among our users, see [send-90](../send-90/): someone who shares a password once, on any computer, and never comes back. Many of them will come, and each one costs us almost nothing.

## Not for real secrets yet

Both halves are prototypes that nobody has reviewed for security. That is [send-173](../send-173/), and it comes before launch.

## Done when

- [ ] Two people who do not know Send share a password with a picture, on their phones, in under two minutes
- [ ] The better way works, and most people who come back use it
- [ ] The security review is done, and every finding has an answer
- [ ] It is public, and we know after a month whether people come back and tell others

## Fields

- Owner: not set
- Account: any
- Platform: every one we connect
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026
- Related: [send-19](../send-19/), [send-27](../send-27/), [send-29](../send-29/), [send-31](../send-31/), [send-62](../send-62/), [send-67](../send-67/), [send-68](../send-68/), [send-82](../send-82/), [send-90](../send-90/), [send-116](../send-116/)

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
