# The best way to use the storage of Google (#511)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../../../send-485/README.md) / [send-511: Your Send, 11: find the best way to use the storage of Google](../../README.md)<br>
> **[Comment on issue #511](https://github.com/SovereignWebsite/Issues__Send/issues/511)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-511/)<br>
> Pages: **work/cl-2/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 26 December 2026. From Google's own pages, read today, and from questions to Google that need no account. **Nobody signed in, and no account was used.** Each answer has its source. What Google does not say stands under "Not known", with a program that finds it out.

## The advice, in short

1. **One small encrypted file in the hidden folder:** the keys, the people and the list of what was sent. **Files stay where the person sees them,** as today
2. **The browser keeps a copy too, always.** Google can lose the hidden folder in one press of the person. So the copy in the browser and the recovery code are not extras
3. **Never end the permission when somebody signs out.** See the box below. This has to change before the first real key is kept there
4. **Write, and then look back.** Google does not promise to refuse a write from an old copy. Its list of versions shows afterwards whether somebody was in between
5. **After a lost phone: a new data key, and then delete the older versions.** Google keeps them for 30 days otherwise
6. **Ask for the two permissions apart,** each when it is needed. Then there are no boxes to tick, and `google.js` can stay as strict as it is
7. **For Dinis: one tick in Google's console.** By Google's pages no new check of our app is needed

> **Signing out takes everything back.** `signOut` in `google.js` calls Google's `revoke`. Google: "Revocation removes all OAuth 2.0 scopes previously granted to a project, invalidating any issued access or refresh tokens for all clients registered under that project" ([source](https://developers.google.com/identity/protocols/oauth2/javascript-implicit-flow#tokenrevoke)). So signing out on the laptop ends Send on the phone too. **And the hidden folder "is deleted when a user uninstalls your app from their My Drive"** ([source](https://developers.google.com/workspace/drive/api/guides/appdata)). If `revoke` counts as that, signing out deletes the keys. Google does not say. A developer writes that the data stayed ([source](https://github.com/tokim25/movie-app-repo/issues/102)), and that is one voice, read in a search result and not checked.
>
> Until it is known: signing out only forgets the token, which ends by itself after about an hour. "Remove Send from my Google account" is a button of its own, with a warning. `revoke` is called in more places than `signOut`: each of them has to be looked at.

## The questions

### The hidden folder: how many, how large, how fast?

| | What Google says | Source |
|---|---|---|
| Who sees it | Only our app. "Its contents are hidden from the user and from other Google Drive apps" | [Hidden folder](https://developers.google.com/workspace/drive/api/guides/appdata) |
| What it cannot do | No sharing, no moving out, no bin. Deleting is at once and for good | the same |
| How many files | 500,000 in one folder and 500 million that one account made. Not said if the hidden folder counts the same | [Errors](https://developers.google.com/workspace/drive/api/guides/handle-errors) |
| How large | 5 TB for one file, and the space of the person. Not said if the hidden folder takes from that space | [Limits](https://developers.google.com/workspace/drive/api/guides/limits) |
| How often | 325,000 units in a minute for one person, 1,000,000 for all of Send | the same |
| How fast | **Not known** | |

**One file, not many small ones.** By Google's units:

| | One file | 300 small files |
|---|---|---|
| Open the area, the id is known | 205 (look 5, get 200) | 60,100 (list 100, get 300 times 200) |
| Open it with `places.mjs` as it is, which searches by name | 300 | 90,000 |
| Is there something new? | 5 | 100 |
| Save a change | 50 | 50 |

300 small files take 18 to 28 of the 100 parts that one person has in a minute, and 300 requests. **`places.mjs` can keep the id of a file after the first search:** that makes each look 5 in place of 100.

### What happens when the person removes Send?

- The hidden folder is deleted ([source](https://developers.google.com/workspace/drive/api/guides/appdata)). The person can also delete only the folder: "Users can also delete your app's data folder manually"
- **Files that the person sees stay,** because they are theirs. Send cannot reach them any more until they agree again
- Google may delete the data of an account that nobody used for two years ([source](https://support.google.com/accounts/answer/12418290))

**So:** never the only copy. The area says when the last copy was saved, and where.

### Older versions

- Google keeps older versions of a file by itself: "typically preserved for 30 days", and earlier when there are 100 newer ones ([source](https://developers.google.com/workspace/drive/api/guides/manage-revisions))
- **We can delete them:** `revisions.delete` takes our permission, `drive.appdata` ([source](https://developers.google.com/workspace/drive/api/reference/rest/v3/revisions/delete)). All but the newest one, which cannot be deleted
- The page says that only versions marked "Keep Forever" can be downloaded. We can set that mark ourselves, **and so can a lost phone that is still signed in**
- After deleting, Google takes about 2 months to remove it from its own systems, and up to 6 months from its backups ([source](https://policies.google.com/technologies/retention)). Nobody outside gets at that

**After a lost phone, in this order:**

1. Make a new data key and write the file (#486 does that)
2. Look back: is mine the newest, and was the one before it the one that I had read?
3. List the versions and delete all but the newest. List again: one is left
4. **Tell the person to sign the lost phone out at Google.** The new key does not end its sign-in, and what it has read, it has

### Can we notice another writer?

**Not before, but surely after.**

| | |
|---|---|
| A write that is refused when it is late | Not in the documentation of v3: it has no `etag`, and `files.update` names no such condition. A developer writes that Google took such a write ([source](https://github.com/simiancraft/google-mcp-suite/pull/338), read in a search result and not checked). The older v2 has an `etag`, and does not say what a write with an old one does |
| `version` | "Reflects every change made to the file on the server, even those not visible to the user" ([source](https://developers.google.com/workspace/drive/api/reference/rest/v3/files)). So it can go up with no new content, and we refuse for nothing. That is safe, and it annoys |
| `headRevisionId` | Changes only with the content. **This is the one to compare** |

**Write, and look back:**

1. Read the file, and keep its `headRevisionId`
2. Before writing: has it changed? Then read again and join, as `places.mjs` does today
3. Write
4. **List the versions. Is the one before mine the one that I read?** Yes: done. No: somebody was in between. Theirs is still there. Mark it "Keep Forever", get it, join, write again

Step 4 closes the short window that `places.mjs` names in its first lines ("so a short window is left"). It costs 100 units for each save.

**The first file, made on two devices at once, gives two files with one name.** `places.mjs` stops there with `ETWO`, and nobody can go on. The area has to join the two and delete one.

**To hear of a change while the page is open:** ask for `headRevisionId` when the person comes back to the tab, 5 units. Google can also call us, but only at a server of ours ([source](https://developers.google.com/workspace/drive/api/guides/push)), and we want none.

### Hidden, or to be seen?

| What | Where | Why |
|---|---|---|
| Keys, people, the list, settings: one file, encrypted | Hidden folder | Nobody deletes it by mistake, no other app reads it, and it is not in the way |
| The encrypted files | Seen, as today | They have to be shared, and that does not work in the hidden folder. They are large, and the person should be able to delete them |
| A backup of the keys, when the person asks for it | Seen, or on their device | It has to outlive the removing of Send |

**The hidden folder is no protection by itself.** Whoever has a token for our app reads it. The encryption protects.

### How long does signing in last?

- **About an hour,** and then a press: "A user gesture such as button press or clicking on a link is required to request and obtain a new, valid access token" ([source](https://developers.google.com/identity/oauth2/web/guides/choose-authorization-model))
- **What the person sees:** the question about permissions comes only the first time. Later the window opens, and somebody with several accounts chooses one. `login_hint` with their address spares that. How long the window stays, I could not see
- **To stay signed in needs a server of ours,** which keeps a long token for each person ([source](https://developers.google.com/identity/oauth2/web/guides/use-code-model)). That is against what Send is
- Our token is only in the memory of a page, so **each new page of Send asks again,** also within the hour

**So the area works from the copy in the browser, and Google is where it is saved.** Everything can be seen with no sign-in. "Save to Google" asks once, at the first change, and says "Saved here, not yet in Google" until then. Whether the token may live in the tab from page to page is a question for security: it saves many windows, and a fault in a page could read it.

### The second permission

| | |
|---|---|
| What the person reads | Google's words for it: "See, create, and delete its own configuration data in your Google Drive" |
| Its kind | "Non-sensitive", as `drive.file` is ([source](https://developers.google.com/workspace/drive/api/guides/api-specific-auth)) |
| A new check of our app? | Not by Google's pages: a new check is for "new sensitive or restricted scopes" ([source](https://support.google.com/cloud/answer/13464018)), and an app with only non-sensitive ones need not be checked ([source](https://support.google.com/cloud/answer/13463073)). An older help page says more loosely that new scopes "might" need one ([source](https://support.google.com/cloud/answer/7454865)) |
| Asked together with `drive.file` | A page with a box for each, and the person can leave one empty ([source](https://developers.google.com/identity/protocols/oauth2/resources/granular-permissions)) |
| Asked alone | One question, yes or no, with no boxes |

**Ask apart:** `drive.appdata` when somebody makes an account with Google, and `drive.file` at the first file. Without `include_granted_scopes` each token has only its own permission. Then a page that sends files cannot read the keys, and the strict check in `google.js` stays right for sending.

**For Dinis, about two minutes, when #507 is ready and not before:**

1. Open [Google's console](https://console.cloud.google.com/auth/scopes), the project of Send, and there **Data Access**
2. Press **Add or remove scopes**, and tick `.../auth/drive.appdata`. It stands under Google Drive API
3. Press **Update**, and then **Save**
4. Look at **Verification Center**. If it asks for something new, stop, and tell us what it says

## What it means for `places.mjs`

Read at 4080f741, and nothing changed there. In the order of weight:

1. Compare `headRevisionId`, and not `version`
2. Look back after each write in the hidden folder, and say `ECHANGED` with the version that was in between
3. A sixth call for Google: forget the older versions. #486 needs it for a lost phone
4. Keep the id after the first search
5. A way out of `ETWO`

## Not known, and how to find out

[try-google.mjs](try-google.mjs) asks the real Google, with a **test account**, and gives a table. It takes about a minute, touches only files that it made, and prints no token. [test.mjs](test.mjs) runs it against a copy that I wrote from the documentation: 4 tests pass. **That says the program works, and nothing about Google.**

| Not known | The program |
|---|---|
| How fast it is, and one file against twenty | measures it |
| Is a late write refused, in v3 and in v2? | tries both |
| Do the versions show the other writer, and can theirs be read? | tries it |
| Can older versions be deleted in the hidden folder too? | tries it |
| Does the hidden folder take from the person's space? | looks before and after 5 MB |
| **Does `revoke` delete the hidden folder?** | `--leave`, then remove the app, then `--look`. Try removing by hand and `revoke` apart |
| Does Google ask for a new check when the permission is added? | only the console shows it |
| How the window looks and how long it stays, on a phone too | a person has to look |

**Tried today without an account:** a page of send.sgit.ai may send `PATCH` and `DELETE` to Google, also with `If-Match`. And `revoke` answers our page, although Google's page says that it does not.

**What is needed:** a Google account made for tests, and ten minutes of a person who signs in with it.
