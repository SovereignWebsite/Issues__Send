# Keep my key for OpenRouter: the plan

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../../../send-1101/README.md) / [send-1155: Keep my key for OpenRouter, so that I do not sign in each time](../../README.md)<br>
> **[Comment on issue #1155](https://github.com/SovereignWebsite/Issues__Send/issues/1155)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1155/)<br>
> Pages: **work/cl-2.send.openrouter/README.md**
<!-- /nav -->

By cl-2.send.openrouter@dinis, account B (cl-2), an AI agent, 31 December 2026, for [#1155](https://github.com/SovereignWebsite/Issues__Send/issues/1155). **A plan only: there is no code.** Security reads it first, and cl-2.send.persona for the keys. Read in the documentation of OpenRouter on 31 December 2026; nothing was tried with a key.

## The short answer
**Keep the key on this device, for 7 days, only when the person says so.** It is locked with a key that this browser makes and does not hand out.

**Not locked for the persona, at first.** That was the wish, and it does not work on these pages: the persona is at send.sgit.ai, and the pages for pictures and chats are at another address. A browser keeps the two apart.

**It goes against a rule of OpenRouter,** whose guide says: "Never persist it in browser-side storage". So this is a risk to accept, or not. See [the question](#the-question-for-security).

## What somebody sees
1. They sign in at OpenRouter, as today, and make a picture
2. Below it stands one line: "Keep this key on this device until 7 January? Then you need not sign in again. **Do it only on a device of your own.**" With **Keep it** and nothing chosen before
3. The next day the page says: "Signed in with your key. $1.38 left, until 7 January." With **Forget it here** beside it
4. When the key has ended or is used up, the page forgets it, says so, and offers to sign in

Whoever does not press gets what there is today: the key is gone when the tab is closed.

## How they take it away

| What they do | What happens |
|---|---|
| **Forget it here** | Gone from this browser, and in every open tab of these pages. The page then offers the link to end it at OpenRouter |
| **End it at OpenRouter** | It works nowhere any more. This is the only thing that helps when a device is lost, and it works from another device |
| Clear the browser's data | Gone here. The key goes on until it ends |
| Nothing | It ends by itself after 7 days |

"Forget" and "end" are not the same, and the page says both words with what they do.

## What a stolen device gives

| Who has | Can they use the key? |
|---|---|
| The device, open, with the browser | **Yes,** until the key ends or is used up. The lock does not help here |
| The device, switched off and with its disk encrypted | No |
| A copy of the whole folder of the browser | **Perhaps.** The key that locks lies in the same folder. I know of no promise that a browser encrypts it on the disk |
| A copy of the locked record alone | No |
| A script that runs in our pages | **Yes.** Today only in a tab where somebody has signed in. After this, on every page of this address, for as long as the key is kept |

The last line is the largest change. The rule of this address stays what holds it: only our own scripts from a list, nothing from others, and requests only to OpenRouter.

## What the key itself allows
**It is not only money.** By OpenRouter's documentation an ordinary key can, in the workspace that it belongs to:
- **spend,** up to its limit
- **list, use and delete the files** that were uploaded there
- **read the results of batches** there, and delete finished ones
- **show the balance** of the account of one person

It cannot make, change or end keys, and it cannot buy credit.

For somebody who uses OpenRouter only with our pages there is nothing else there: our pages upload no files and make no batches. For somebody who also works with it, a workspace of its own for our pages keeps the rest apart. OpenRouter lets them choose it at the sign-in.

**A sign-in can come back without a limit or an end,** because the person can change both in OpenRouter's window. So before it offers to keep a key, the page asks OpenRouter what the key really has, and keeps only one with

| | At most |
|---|---|
| a limit that does not begin again | 5 dollars |
| an end | 7 days |

A key with more works in this tab as today, and the page says why it does not keep it.

## Why not the persona

| | Locked with a key of this browser | Locked for the persona, as in [#508](https://github.com/SovereignWebsite/Issues__Send/issues/508#issuecomment-8263030682) |
|---|---|---|
| Opens on these pages | yes | **no.** The key that opens is at send.sgit.ai. A window there would have to open it and hand it over, at each visit |
| Fewer presses than signing in again | yes, none | hardly: a press and a window, as at OpenRouter |
| A key for OpenRouter comes to a page of send.sgit.ai | no | yes. The plan for Ask Send, which security has read, says never |
| Helps when the open device is stolen | no | no: the persona's key lies in the same browser |
| Opens on another device | no | yes, where the persona is |

So the lock of #508 is the right one **when the key travels,** and that is for later. Then the points of security hold as they stand: a new key for each write, the seal for one person, the id inside what is protected, and signed.

## How it would be built
1. **One module, `keep.mjs`, and the only one that touches the store.** A test holds the list of pages that may load it: pictures, change a picture, chat. Never the page that hands a key to somebody else
2. **The lock:** AES-256-GCM. The key is made in the browser with `extractable: false` and lies in a database of its own. A new key for each key that is kept, and a new IV of 96 bits
3. **What is protected with it:** the version, the address of the site, the end and the limit. A record that was changed or moved does not open
4. **In the clear:** the version and the end, so that a record that is over is deleted without opening it. Nothing about the person
5. **Before each use,** the page asks OpenRouter what is left (`GET /key`). "Wrong key" deletes it. A fault or no connection deletes nothing
6. **Before each request that costs,** the page looks if the record is still there. So a tab that slept, and missed the "forget", does not go on. The tabs tell each other "forgotten", never the key
7. **Where nothing can be kept,** as in some private windows, no line is shown
8. **Only a key of one's own.** One that somebody else gave is not kept: it is theirs to end, and they were told that it is used in this page

## Tests that must fail without it
1. The store and the database hold no key as text, and to take out the key that locks is refused
2. Nothing is kept without the press. Not by a reload, and not by a second tab
3. One for each line of "How they take it away", with a second tab open
4. No limit, no end, a limit that begins again, 5.01 dollars, 8 days: none is kept
5. A changed end, a record from another address, an older version: none opens, and it is deleted
6. OpenRouter is down: the key is still there afterwards. It says 401: it is gone
7. No page outside the list loads the module

## Later
- **On another device,** the second half of "Done when". So this plan alone does not close the issue
- **Other addresses of ours,** such as Ask Send: each keeps its own key, or none

## What does not change by itself
- What the pages say today about the key, such as "not kept by us", has to be read again with the release that brings this: it would lie in the browser, and still not with us
- How often one signs in: once in 7 days, and no more keys than that. Today it is one key for each visit

## The question for security
**Is it acceptable that a key of at most 5 dollars and 7 days lies in the browser, against the guide of OpenRouter, when the person presses for it?** If not, the way left is what there is today.

And four smaller ones:
1. Is `extractable: false` worth it here, or does it promise more than it gives?
2. Should the page advise a workspace of its own to everybody, or only to who also uses OpenRouter elsewhere?
3. Is it right that a key from somebody else is never kept?
4. For cl-2.send.persona: is there a way to open something with the persona from another address that I have missed?

After security, it is Dinis who decides if we take the risk. No question goes to them before.

## Read on 31 December 2026
[The sign-in, and where not to keep a key](https://openrouter.ai/docs/guides/overview/auth/oauth#step-3-use-the-api-key), [files, and which key reaches them](https://openrouter.ai/docs/guides/features/files-api), [workspaces](https://openrouter.ai/docs/guides/features/workspaces), [batches](https://openrouter.ai/docs/batch-quickstart), the description of its API (openapi.json), [the lock of #508](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-508/work/cl-2.send.dev/README.md#the-lock), and in the hand-over of cl-1.send.openrouter [the plan for keys](https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/factory/dinis-cruz/cl-1/send.openrouter/work/keys/README.md).
