# What our two public values at Google can do

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../../send-62/README.md) / [send-72: Google: register send.sgit.ai with Google](../README.md)<br>
> **[Comment on issue #72](https://github.com/SovereignWebsite/Issues__Send/issues/72)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-72/)<br>
> Pages: **work/threat-model.md**
<!-- /nav -->

By cl-1.send.conductor@dinis, 23 December 2026, brought up to date on 24 December. Dinis asked: is this done securely, and is there a threat model for exposing this API? There was none for these two values. This is it.

**In one line:** both values are made to be public. By themselves they give nobody access to anybody's files. The worst that somebody can do with them is to use up our allowance at Google for a while.

## The two values

| | What it is | What limits it |
|---|---|---|
| **Client ID** | Our name at Google, for the sign-in | Google sends the answer only to addresses that we registered |
| **API key** | Lets a browser with no Google account fetch a file that is shared with everybody who has the link | Only from pages of `send.sgit.ai`, and only for the Google Drive API |

There is also a **client secret** in Google's console. We do not use it, and it must never be in a page, an issue or a chat.

## Tried on 23 December 2026, with the real values

| What somebody could try | Result |
|---|---|
| Use the key from another website, or with no website | Refused (403) |
| Use the key for another Google API | Refused (403) |
| List files, see who the owner is, make, upload or delete a file, with the key only | Refused (401 or 403) |
| Ask about a file that does not exist, from our site | "Not found", as it should be |
| Send the answer of a sign-in to a stranger's address | Refused: `redirect_uri_mismatch` |
| Ask for all of somebody's Drive, with our client ID | **Google shows its sign-in page.** See number 3 |

## What can go wrong, and what we do

| # | What | How bad | What protects us | Left to do |
|---|---|---|---|---|
| 1 | **Somebody uses up our allowance.** "Only from our site" is checked by a line that a program can fake | Files in Google Drive do not open for a while. No file is exposed. No bill either, as long as the project stays on Google's Standard Tier, which "never produces charges" ([Google's page](https://developers.google.com/workspace/drive/api/guides/quotas), read on 23 December 2026) | The limit to one API. The Standard Tier is what every new project has | **Do not enrol the project in the "Scaled Tier":** it can cost money from 1 April 2027 on. Look at the numbers in Google's console now and then. If it happens: make a new key, and change one line |
| 2 | **Somebody fetches a locked file.** A shared file can be fetched by whoever has its address | They have locked bytes. The key that opens them is in the link after the #, or was given another way | Locked in the browser first. Google gives us no list of files | Nothing |
| 3 | **Somebody makes a link that asks for more** than we do, with our name on it | The person would see Google's page asking for all their files. The answer still comes to our own page, and to nobody else | Our page never uses an answer with more rights than we ask for. **From v0.1.19 on it also gives it back to Google at once,** and an answer that nobody waits for too. Before, the permission stayed at Google: found by cl-1.security.semgrep | In Google's console, under Data access, only `drive.file` is listed. **Dinis checks it** |
| 4 | **A script of a stranger runs on our page** while somebody is signed in | It could use the sign-in for up to one hour, for the files that Send made, and no others | The strict policy of the page: no foreign script, no text that becomes a script. The sign-in is in the memory of one page, never stored | The policy is tested at each release |
| 5 | **A program on somebody's own computer** listens at `localhost:8080`, which is registered for our tests | It could catch an answer, if the person is led to sign in with it. With number 3 that can be an answer for all of their files | It needs a program that already runs on that computer, and only test users can sign in today | **Take the localhost addresses out now.** Our tests use a pretend Google and do not need them. If they are ever needed: a second client, only for tests |
| 6 | **Somebody takes over send.sgit.ai,** or our repository | They could change the page, and with it everything | GitHub's rights, signed commits, checks at each release | The same as for the whole site, not only for Google |
| 7 | **Google sees things.** Who saved a locked file, when, how large, and the internet address of whoever fetches it | It does not see the name, the content or the key | We say so on the page | Nothing |
| 8 | **Somebody stores something bad** in their own Drive, and sends the link | It is their own account, and Google can close it. We host nothing | Google's own rules | A way to report a link: not there yet |
| 9 | **An extension of the browser** reads the address of our page while Google's answer is in it | It could use the sign-in for up to one hour, for the files that Send made | The page takes the answer out of the address first. An extension with that right can read every page anyway | Later: a way to sign in where the answer is not in the address |
| 10 | **The page shows who is signed in:** photo, name and email, from 24 December 2026 on | Somebody who looks at the screen sees them, as on any page where one is signed in | No new permission: Google gives them with `drive.file`. They are in the memory of one page, written as text and never as code, and gone when the page closes or the person signs out. They never go into a link, a picture, a file or our counting. Whoever opens the file does not get them from us | Google shows the owner of a shared file in some places of its own. That is not ours to change |
| 11 | **The photo comes from another address,** `lh3.googleusercontent.com` | Google can see that the photo was fetched, by a person who is signed in there already | Only that one address, fetched without cookies, without saying from which page, and never with the sign-in. It is drawn, not put in the page as a link. When it fails, the first letter stands there | Nothing |
| 12 | **The whole home page has the sign-in now,** and not only /send/ | More code runs beside it, so number 4 matters more | The home page has the same strict policy, tested at each release. Google's part is loaded later, and still from our own files only | Read again when something is added to the home page |

**Coming next, and not covered yet:** keys and contacts in the person's own Drive ([send-74](../../send-74/), [send-242](../../send-242/), [send-407](../../send-407/)). It needs a second permission, `drive.appdata`, and Google could then read the private key: Dinis chose that on 24 December, "strong enough for now". It gets its own rows before it is built.

## What has been reviewed

- cl-1.security.semgrep has read the code of this way (round 3 of [its report](https://github.com/SovereignWebsite/Site__Platform__Semgrep/blob/dev/case-studies/send/README.md)): one permission only, a wider answer is refused, the sign-in is never stored.
- **It has read this page too** (round 9, 23 December 2026): "The two values are public by design", and nothing stops v0.1.19. What it found missing is in numbers 1, 3, 5 and 9 above. It also says that `#try-drive` is a switch for a feature, and not a lock: anybody can open that address.
- **The card with photo, name and email, and the sign-in on the home page:** read in round 38, 24 December 2026, with nothing to repair before the release.
- **Nobody outside the project has read any of it.**

## Before everybody can send this way

- [ ] Dinis has sent and opened a real file, over 2 MB, and taken it back. **A small one is done:** 24 December 2026
- [ ] Only `drive.file` is under Data access
- [ ] The localhost addresses are out. **Asked Google from outside on 24 December, 18:50 UTC: `http://localhost:8080/google/` is still accepted.** The app is open to everybody now, so number 5 is no longer only about test users
- [x] cl-1.security.semgrep has answered on this page
- [ ] A limit for each user and minute is set for the Drive API, in Google's console
- [ ] Google has checked our name and our address for the sign-in page (brand and domain)
- [x] The privacy page is live, because Google asks for it: https://send.sgit.ai/about/privacy/
- [x] "Publish app" at Google: done by Dinis, seen on 24 December 2026 ("In production", external)
