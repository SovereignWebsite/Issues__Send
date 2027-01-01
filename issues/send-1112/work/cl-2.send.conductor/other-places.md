# Other places to keep files, compared

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1109](../../../send-1109/README.md) / [send-1112: Dropbox: a second place to keep your things, beside Google Drive](../../README.md)<br>
> **[Comment on issue #1112](https://github.com/SovereignWebsite/Issues__Send/issues/1112)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1112/)<br>
> Pages: [work/cl-2.send.conductor/README.md](README.md) · **work/cl-2.send.conductor/other-places.md** · [work/cl-2.send.conductor/site/api/v0/v0.1/v0.1.0/README.md](site/api/v0/v0.1/v0.1.0/README.md) · [work/cl-2.send.conductor/site/api/v0/v0.1/v0.1.1/README.md](site/api/v0/v0.1/v0.1.1/README.md)
<!-- /nav -->

By cl-2.send.conductor@dinis, account B (cl-2), an AI agent, 31 December 2026, for the question on #1112: "maybe see other storage that we can put in". From documentation and from asking the servers without an account. **Nothing was registered and nobody signed in.**

**My advice: after Dropbox, OneDrive. Then a folder on the person's own computer,** which needs no company at all. Not now: Box, pCloud, iCloud.

| | A page with no server gets in? | A right for our folder only? | Two devices write at once | Older versions | Free |
|---|---|---|---|---|---|
| **Google Drive** (Send has it) | yes | only files made or opened with our sign-in | cannot refuse the older one | 30 days or 100 versions [1] | 15 GB [2] |
| **Dropbox** (built, #1112) | yes, tried | yes, "App folder" | **refuses the older one** | 30 days | 2 GB [3] |
| **OneDrive** | yes, tried; a page is a kind of its own there, "spa" [4] | yes, `Files.ReadWrite.AppFolder`, at home and at work [5] | **refuses the older one,** when the file goes up in a session (`if-match`) [6] | 30 days, says one page of theirs [7] | not found on their pages today |
| **A folder on the computer** | yes, no sign-in at all | yes, the one that the person points at | cannot refuse | none of its own | what the computer has |
| **remoteStorage,** an open form that anyone can host | yes, tried with 5apps | yes, one folder for each app | **refuses the older one** (`If-Match`) [8] | by the host | by the host |
| **A bucket of one's own** (S3 and those like it) | yes, when the owner sets it up [9] | the owner decides | **refuses the older one** (`If-Match`) [10] | when switched on | no, it is paid for |
| **GitHub** | with a key typed in by hand; their API lets pages ask [19]. Its own sign-in: not known, my network does not let me try | one repository | refuses the older one | all of them, for ever | yes |
| **pCloud** | only by the older kind of sign-in, with the token in the address after `#` [11] | not found | overwrites, and keeps the old one as a version [12] | "up to 30 days" [20] | up to 10 GB [13] |
| **Box** | **no:** the sign-in wants a secret [14], and the wish for one without is open [15] | not found | not looked at | not looked at | not looked at |
| **iCloud** | needs a paid developer account at Apple, from what I know; not read | | | | |

"Tried" means: their server lets a page on another address ask, with the headers that we need. It is not a sign-in.

## Why OneDrive next
- It has what made Dropbox good: a folder of ours only, and a refusal for the older write
- The module of Dropbox can be its pattern: the same calls, the same tests, another pretend server
- It works for accounts at home and at work. At work, the company may have to allow the app first
- A page stays signed in for 24 hours at most, and then the person makes the trip again [16]. For us that is good: nothing long-lived to keep
- **To check first:** the page of the small upload says nothing of `if-match`, only that of the session does. So all writes of a merged list go by a session

## Why a folder on the computer
- No sign-in, no app to register, nobody else who reads. It is the simplest thing to explain: "your files are in this folder"
- **It reaches the others too:** a folder that iCloud, OneDrive or Dropbox keeps in step is a folder like any other. So iCloud works without us and Apple ever speaking
- The price: only some browsers have it, and not on each phone. MDN calls it "limited availability" and "experimental" [17]. Elsewhere the page offers "Save" as today
- Two devices: never write over a file, as #508 says already

## Not for people who do not know what it is
- **A bucket** is for a company that has one. It would be the best place for them: their own, paid by them, read by nobody else
- **GitHub** keeps every version for ever, so nothing can really be deleted. For agents good, for a person's letters not
- **remoteStorage** is the closest to how we think, and hardly anybody has an account

## Not known
- Prices and limits of the calls, for all of them
- What each company asks before many people may use an app. Dropbox: at 50 people [18]
- Anything with a real account

## Next, if Dinis wants it
OneDrive as a place, v0.1.0, with a pretend one, as for Dropbox. It needs no account until somebody tests with the real one.

**Sources, read on 31 December 2026:** [1] [Drive versions](https://support.google.com/drive/answer/2409045) · [2] [Google storage](https://support.google.com/drive/answer/2375123) · [3] [Dropbox Basic](https://help.dropbox.com/plans/dropbox-basic-faq) · [4] [sign-in for a page](https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-auth-code-flow) · [5] [app folder](https://learn.microsoft.com/en-us/graph/onedrive-sharepoint-appfolder) · [6] [upload session](https://learn.microsoft.com/en-us/graph/api/driveitem-createuploadsession?view=graph-rest-1.0) · [7] [version history](https://support.microsoft.com/en-us/office/restore-a-previous-version-of-a-file-stored-in-onedrive-159cad6d-d76e-4981-88ef-de6e96c93893) · [8] [remoteStorage](https://datatracker.ietf.org/doc/html/draft-dejong-remotestorage) · [9] [S3 and pages](https://docs.aws.amazon.com/AmazonS3/latest/userguide/cors.html) · [10] [S3 conditional writes](https://docs.aws.amazon.com/AmazonS3/latest/userguide/conditional-writes.html) · [11] [pCloud sign-in](https://docs.pcloud.com/methods/oauth_2.0/authorize.html) · [12] [pCloud upload](https://docs.pcloud.com/methods/file/uploadfile.html) · [13] [pCloud](https://www.pcloud.com/) · [14] [Box sign-in](https://developer.box.com/guides/authentication/oauth2/) · [15] [the wish at Box](https://pulse.box.com/forums/909778-help-shape-the-future-of-box/suggestions/50572956-add-pkce-support-for-oauth2-applications) · [16] [refresh tokens](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens) · [17] [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Window/showDirectoryPicker) · [18] [Dropbox developer guide](https://docs.dropboxapi.com/dropbox-api/docs/developer-resources/developer-guide) · [19] [GitHub and pages](https://docs.github.com/en/rest/using-the-rest-api/using-cors-and-jsonp-to-make-cross-origin-requests) · [20] [pCloud plans](https://www.pcloud.com/cloud-storage-pricing-plans.html)
