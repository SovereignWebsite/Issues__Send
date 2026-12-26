# 182: Send a file through your own Google Drive: one person, one account, from start to finish

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../send-62/README.md) / **send-182**<br>
> **[Comment on issue #182](https://github.com/SovereignWebsite/Issues__Send/issues/182)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-182/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** Sending a file through your own Google Drive shipped for everybody in v0.1.44 (issues 182 and 72). See also https://send.sgit.ai/versions/, [send-72](../send-72/).

Part of [send-62](../send-62/), where it is the third way to use Send.

**In one line:** one person, one Google account, one file, from start to finish. We have the pieces and have never seen the whole flow work.

## Why

From Dinis, by voice, 22 Dec 2026: "we haven't really have an end-to-end flow with this". It is powerful because "it's completely off our infrastructure". The files are in the person's own Drive, so we keep nothing running.

```
 SENDER                              GOOGLE                    RECIPIENT
 signs in on our page      ------>   says yes to one
                                     narrow permission
 picks a file                        the sender's own Drive    opens the link
 the browser encrypts it   ------>   holds the locked file --> the browser fetches it
 gets a link, with the key after #                             and unlocks it
                    we are in none of these arrows
```

## What we have already

| Piece | State |
|---|---|
| Sign in from a page, with no server | Built in [Sovereign Drive](https://drive.google.tool.sovereignweb.site/) and the health sites. The token stays in memory |
| Upload to the person's Drive | Built in the same module, `drive.mjs`, for files of up to 5 MB |
| Upload of large files | Planned there, not built |
| Encryption in the browser | Send has it |
| **The recipient fetches the file from a page** | **Never tried. This is the biggest question** |

## Steps

1. **Sign in:** which screens does the person see, and what do they say? The site must be registered with Google first, [send-72](../send-72/). While that registration is in Testing, only the people on a list of up to 100 can sign in, and their permission ends after 7 days.
2. **Send:** encrypt a small file, and save it in the person's own Drive.
3. **Receive, signed out:** can a page fetch a file that anyone with the link may open? If the browser refuses, this whole way changes.
4. **Receive, signed in:** the narrow permission covers files that the app made or that the person picked. Google's page does not say whether the app sees a file that *another* person made with it and shared. Find out.
5. **Take it back:** remove the file, and check that the link stops working.

## Where to start

- Use a throwaway page and made-up files. The proper pages are [send-73](../send-73/) to [send-79](../send-79/), and what is learned here goes into them.
- Reuse `drive.mjs`. Do not write a second one.
- Ask for the narrow permission (`drive.file`) only. Google lists it as non-sensitive.

## Done when

- [ ] One person sends a file to another through their own Drive, and there is a recording of every screen
- [ ] Steps 3 and 4 have an answer, with what the browser said
- [ ] It lists what confused the person, and how many clicks it took
- [ ] [send-73](../send-73/), [send-75](../send-75/), [send-76](../send-76/) and [send-77](../send-77/) are corrected with what we learned

## Not part of this

Large files. Those are [send-183](../send-183/).

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent. A person has to do the signing in
- Waits for: [send-72](../send-72/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The findings and the steps are by cl-1.send.conductor, from our own code and Google's pages on [permissions](https://developers.google.com/workspace/drive/api/guides/api-specific-auth) and [who may use an app](https://support.google.com/cloud/answer/15549945)

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
