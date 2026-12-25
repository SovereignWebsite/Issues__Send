# Send inside another app: what a program can see, and a patch

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-111](../../../send-111/README.md) / [send-430: Send inside another app: LinkedIn, WhatsApp and others open links in a browser of their own](../../README.md)<br>
> **[Comment on issue #430](https://github.com/SovereignWebsite/Issues__Send/issues/430)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-430/)<br>
> Pages: **work/cl-2/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 25 December 2026, for issue 430. **Nobody has tried this on a phone yet.** I read what the makers say, and I used our site in a browser with the name of such an app that refuses the same things.

![Before and after, twice. "Save" for a password said "Picture saved" though nothing was saved; now the picture is shown again, to hold a finger on. For a file, Google was chosen, which does not work there; now the picture is](before-and-after.webp)

## Three kinds of browser in an app

| Kind | What it does | Apps |
|---|---|---|
| **Your own browser** | All works | WhatsApp, Slack, Teams, Gmail, on an iPhone |
| **A window of the system** (Safari View Controller, Custom Tabs) | Nearly all works. On an iPhone it does not share its storage with Safari, so a key that is made there is not in Safari | Telegram, Signal, X, Reddit, on an iPhone |
| **A browser of the app** (WKWebView, Android WebView) | **Here things fail** | LinkedIn, Instagram, Facebook, TikTok |

The first two rows are a list by [Felix Krause](https://krausefx.com/blog/announcing-inappbrowsercom-see-what-javascript-commands-get-executed-in-an-in-app-browser) of August 2022, so they can be old. For the third, [Linkbreakers](https://linkbreakers.com/help/article/how-in-app-browsers-work) counted in autumn 2026: 19 of 19 Android phones that came from LinkedIn, and 29 of 30 from Instagram.

**So WhatsApp is probably no problem on an iPhone, and LinkedIn is.**

## What a browser of an app refuses

| | iPhone | Android | From |
|---|---|---|---|
| Sign in with Google | No | No | [Google](https://developers.googleblog.com/upcoming-security-changes-to-googles-oauth-20-authorization-endpoint-in-embedded-webviews/). Somebody [saw it in LinkedIn](https://developer.apple.com/forums/thread/703985) |
| Save a picture or a file | Only if the app built it | Only if the app built it | Linkbreakers, with the words of Apple and Android. The page gets no error |
| Share a picture | Yes | **No** | The browser data of MDN, 17 December 2026 |
| Copy a picture | Yes | Yes | The same |
| Choose a file | Yes | Only if the app built it | MDN, and Linkbreakers |
| Keep a key | In that app only | In that app only | Linkbreakers, with the words of Apple and Android |

**And the app can read the page,** with what somebody types there: Krause, and Linkbreakers with the documents of Apple and Android. Nothing that we build can change that. For a page about passwords it has to be said.

## What our site did there (`send-51-swap`, 86f3270)

1. **"Picture saved. Send it in any chat."** Nothing was saved. The same for a file in a picture, for a file that was opened, and for the backup of a key. /keys/ then said "You saved one"
2. **A file goes with Google first.** The press ended with "Your browser blocked the Google window. Allow pop-up windows", which does not help there
3. **"Swap keys" made a key** and did not say that it stays in the app

## What the patch does

- **One line at the top,** only in a browser of an app: "You are inside LinkedIn. Better in your browser". One press opens what does not work, how to get out, and "Copy the address"
- **After "Save"** it asks "Did the picture arrive?" and shows the picture again, to hold a finger on and save from there. For another file it says to look for it before the page is closed
- **Google is not offered,** and "In a picture" is chosen
- **"This key stays inside this app"** stands under the picture of a key

The issue asks for no guess by the name alone. For Share, Copy and the window of Google the page can ask, and does. **Whether saving works, no page can ask.** So the name decides only if the line and the question are there, and "Save" itself stays as it is. An icon on the phone has the same name as such an app on an iPhone, and is told apart.

`inside.patch` goes on `send-51-swap` (86f3270) and on `send-51-keys` (59f6ee0). Then `python3 tools/build.py`. For the tests at GitHub, one line in `ci.yml`: `- { file: inside, part: all }`. In a usual browser it costs a few lines in `nav.js`, and nothing else loads. /secret/share/ is 20 bytes or so under its budget of 125 KB with it, and only because I made two comments in `nav.js` shorter. **The next sentence there breaks the gate, so that budget needs a decision.**

**For security:** `inside.js` replaces `URL.createObjectURL` and the press of a link, only inside an app, to show the saved picture again. It sends nothing.

**Not repaired:** /keys/ still says "You saved one" when the backup never arrived. It cannot know. And a picture that is held and saved goes to the photos: for a file in a picture, it has to be sent on as a document.

**Tested with the patch on `send-51-swap`, all pass:** the gate; four new tests (ten names of browsers, a password, a file and a key, eight pages at 320 pixels, with the accessibility check); swap; home (home, look); policy; speed; contacts; open; the page of file pictures; secret (pictures); obs. The Google tests failed once and passed four times after that, with the same code, so one of them depends on the speed of the machine. After those runs one sentence was added and the lines in `nav.js` were made shorter. **Then on `send-51-keys`, all pass:** the gate; the new tests; swap; home (home); speed; google. On `send-51-swap`, the gate.

## For a person with phones: ten minutes

On an iPhone and on an Android phone, put `https://send.sgit.ai` in a message to yourself in **LinkedIn**, and press it there. Then the same in WhatsApp.

| # | Do | Look |
|---|---|---|
| 1 | Open it | Is it a window inside the app, or your own browser? |
| 2 | Type a made-up password, "Save the picture" | Is it in your photos? |
| 3 | Hold a finger on the picture | Can you save it there? |
| 4 | "Copy the picture", and paste it in a chat | Does it come? |
| 5 | "Share", if it is there | Does it open? |
| 6 | "Choose a picture" | Can you choose one? |
| 7 | A file, "Sign in with Google and send" | What does it say? |
| 8 | Look for "Open in browser" | Where is it, and what is it called? |

With these eight answers for each app, the sentences can be exact, and the first box of "Done when" is ready.
