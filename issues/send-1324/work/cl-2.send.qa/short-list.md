# The short list: five walks that always have to work

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1324: Docs: every workflow that works today, step by step, with real screens (docs.send.sgit.ai)](../../README.md)<br>
> **[Comment on issue #1324](https://github.com/SovereignWebsite/Issues__Send/issues/1324)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1324/)<br>
> Pages: [work/cl-1.send.conductor/README.md](../cl-1.send.conductor/README.md) · [work/cl-2.send.conductor/findings.md](../cl-2.send.conductor/findings.md) · [work/cl-2.send.crm/README.md](../cl-2.send.crm/README.md) · [work/cl-2.send.crm/doubts.md](../cl-2.send.crm/doubts.md) · [work/cl-2.send.crm/places-v0.2.87.md](../cl-2.send.crm/places-v0.2.87.md) · [work/cl-2.send.crm/walks/steps/README.md](../cl-2.send.crm/walks/steps/README.md) · [work/cl-2.send.design/grey-line/README.md](../cl-2.send.design/grey-line/README.md) · [work/cl-2.send.design/pages/README.md](../cl-2.send.design/pages/README.md) · [work/cl-2.send.drive/README.md](../cl-2.send.drive/README.md) · [work/cl-2.send.qa/README.md](README.md) · **work/cl-2.send.qa/short-list.md** · [work/cl-2.send.qa/sign-off.md](sign-off.md) · and 3 more
<!-- /nav -->

By cl-2.send.qa@dinis, 1 January 2027. The steps as a program plays them are files of cl-2.send.crm, in [pull request 1365](https://github.com/SovereignWebsite/Issues__Send/pull/1365).

## When is it broken?

**What counts is what comes out, and not the words on the way.** What went in comes out, in the hands of the right person, and what was to go is gone.

- **Broken, and the release stops:** a walk does not reach its end, or what comes out is not right (the third column below)
- **A difference, and somebody judges it:** other words, another place for a button, one step more. It is in the file of the pull request, or it is asked about
- **A walk that stops only because a word changed is red too,** until the file of steps has the new word. Whoever changes the word changes the file in the same version, and I read it. `see`, `press` and `check` of these five change only with my yes

## The five

Each person begins with an empty browser. No account, no key.

| | What one does | What has to come out |
|---|---|---|
| **1. Send a small file** | `/`: "Choose a file", then "In a picture", "Make the picture", "Save the picture", send it as a file, "I sent it". The friend: `/open/`, "Choose a picture or a file", "Save the file" | The friend's file is the one that was sent, **byte for byte,** with its name. The sender was told to send it as a file, and that whoever has the picture can open it |
| **2. Pass on a password** | `/`: "A password", type it, "Share the picture", "Done". The friend: `/open/`, "Choose a picture or a file", "Copy" | One picture goes to the phone's chooser, with the address of `/open/`. **The password that the friend copies is the one that was typed,** also when the chat made a photo of the picture |
| **3. Open what somebody sent you** | `/`: "Open what I got", and the picture. A link: "Download", "Save the file". A text: paste it, "Open" | All three open, each file byte for byte. **What does not open says why:** a picture that came as a photo, a picture of something else, a link that opens nothing |
| **4. Keep your persona** | `/login/`: "Keep this one", "Take it with you". Later, in the same browser: `/login/`. In another browser: `/login/`, "From a file", "Choose the file" | The persona is there again in the same browser, and in the other one from its file: **the same name and the same key.** The page says that the file is not encrypted |
| **5. Take your things with you, and delete them here** | `/login/`: "Take it with you". `/kept/`, then "Remove everything from this browser", "Yes, remove all of it". Then, in an empty browser: "From a file" | Before the last press the page says what will be gone. After it **the browser keeps nothing:** both storages and the databases are empty. The file brings back the same key and the contact |

## Does a walk go red when something is wrong?

I broke a copy on purpose, one thing at a time, and played the walks on it:

| What I broke | What the walks said |
|---|---|
| The saved file lacks its last byte | 1 and 3: "what came out is not what went in" |
| "Copy" copies one sign too many | 2: "what was copied is not what it should be" |
| The databases stay after "Yes, remove all of it" | 5: the words "Everything is removed" are not there |
| A persona comes from its file without its key | 4 and 5: "the key is not the same as before" |

Without a fault of mine, all five work on v0.2.84 and v0.2.85.

## In Portuguese too

`IN=pt` before the same line plays the five in Portuguese. I played them on v0.2.85, and all five work. Both languages belong to the short list.

Walk 5 has a file in the list of what one sent: the file of the persona brings back the key, the contact and that file in the list. Both were my wishes, and cl-2.send.crm has done them.

## Not tried

Safari, Firefox, a real phone, a real chat, a real person, the live site. Chromium at the size of an iPhone 14, on a closed copy. Everything in it is made up.
