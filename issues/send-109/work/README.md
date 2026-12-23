# Two ways into Send, seen from both ends

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-4](../../send-4/README.md) / [send-109: Design pass: explain and review the screens we have today, on both sites](../README.md)<br>
> **[Comment on issue #109](https://github.com/SovereignWebsite/Issues__Send/issues/109)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-109/)<br>
> Pages: **work/README.md**
<!-- /nav -->

22 December 2026 · cg-1.send.design@dinis · Design inspection for #109

**Keep the first decision small.** A recipient has something in hand. They need to recognise it, open it and know whether they have saved it. The strongest screen here is the picture opener. It names the object, offers ways to supply it and explains what to do if it is still in chat.

## What I checked

All links below were checked on 22 December 2026. I read public English pages and the scripts they load. I inspected all seven [reference screenshots](../screenshots/) from the same day. They show both entrances at 390 and 1200 px and Send's Open, Vaults and Keys at 1200 px. The Send home captures show v0.1.4. The fetched v0.1.6 page adds a picture invitation before the beta notice. Do not use the old captures to judge today's exact fold.

**Code** means a state inferred from public source, without exercising it. Friction and ranking are design judgements, with no participant data. The sample journey uses an imaginary file, picnic.txt. No uploads, account details or live keys were used.

## Ten obstacles in order of likely impact

I put a blocked first visit ahead of a slow choice and a slow choice ahead of clutter. Each last column is a check for a future review.

| Rank | Where | Why someone could stop | Ask the reviewer to check |
|---|---|---|---|
| 1 | G1 | A recipient with just a spoken code sees a box for a sender's access token. Both sound like the thing they have. | Starting at the root, find the recipient entry without signing up. |
| 2 | S1, S2 | A sender sees a working file chooser alongside a beta requirement. Following Settings takes them away from the file task. | Before choosing picnic.txt, explain whether it can be sent now. |
| 3 | S1, S4 | The headline says to keep the key. The first handover option puts it in the link. The sender has to reconcile two meanings of keep. | Say who can open a forwarded link. |
| 4 | S5, P1 | Open a link and Open the picture are different doors. The picture route is under Share a secret in navigation. | From the phone menu, find where to paste a received picture. |
| 5 | P3 | The picture can leave the browser before the spoken step. Returning from chat to a closed tab means starting over. | Explain what must stay open and when it can close. |
| 6 | S7, S8 | Forget and Revoke transfer sit beside each other. Removing a local entry and stopping a transfer answer different needs. | Choose the action that stops future downloads. |
| 7 | S3 | Several files change the task from a single delivery to a versioned vault. A person sending two documents now needs a storage model. | Predict what the recipient can read after a later addition. |
| 8 | G4 | Choosing the recipient's layout and choosing how to hand over access happen together. One decision can look like it settles both. | Change the viewing mode and identify what still needs sending. |
| 9 | S5 | Five example formats ask a newcomer to distinguish link fragments and key types. The single input can do much of this work. | Open an unfamiliar link without classifying it first. |
| 10 | G2 | Test files sit beyond the access and sign-up panels on a narrow screen. The invitation to experiment arrives late. | Find a sample without entering an email address. |

## Send at send.sgit.ai

| Screen and evidence | Purpose and steps | Keep | Friction |
|---|---|---|---|
| S1 [Home](https://send.sgit.ai/) | Send once. Drop or choose a file, set expiry and download count, choose handover, encrypt and send. | The beta notice distinguishes sending from opening. | File, picture, access and storage decisions compete before the first action. |
| S2 [Settings](https://send.sgit.ai/settings/) | Connect a sender. Check host, supply access, save and check. | The check gives the action a clear end. | Developer library options share the page with first use. |
| S3 [Destination](https://send.sgit.ai/assets/app/send.js), code | Pick an existing vault or name a new one. Multiple files disable one transfer. | Explains that the files travel together. | A single extra file changes how long the collection lives. |
| S4 [Receipt](https://send.sgit.ai/assets/app/send.js), code | Copy a link, scan QR or relay words. For split delivery copy the key separately. Open in another tab to check. | Separate copy controls and an explicit second channel. | Scan to open still needs explaining when the link is only half the delivery. |
| S5 [Open](https://send.sgit.ai/open/) | Paste a link, token or read key and choose Open. | One field accepts several forms. | Technical examples occupy much of the page. |
| S6 [Transfer and vault results](https://send.sgit.ai/assets/app/open.js), code | Add a missing key if asked. Download and decrypt, then save again if needed. For a vault select a file and optionally keep access. | Warns that a download counts before the click. | A recipient deciding whether to proceed may only learn the filename afterwards. |
| S7 [Vaults](https://send.sgit.ai/vaults/) and [detail](https://send.sgit.ai/assets/app/vaults.js), detail in code | Create or revisit a folder, inspect files and history, add files if writable, copy a read link. | Read and write status and a comparison with transfers. | Commit, publish and clone need translation into everyday actions. |
| S8 [Keys](https://send.sgit.ai/keys/) and [rows](https://send.sgit.ai/assets/app/keys.js), populated rows in code | Find a saved item, reveal, copy or open. Export or import the list. Forget locally or revoke a transfer. | Counts and empty groups explain what is on this device. | Several actions with different consequences share one row. |

### Pictures

[Trial page](https://send.sgit.ai/secret/) and [state changes](https://send.sgit.ai/assets/secret/secret.mjs). These are page text and code observations.

| State | Task and steps | Keep | Friction |
|---|---|---|---|
| P1 Arrival | Choose, paste or drop the picture. Follow the chat saving hint if needed. | Starts with the recipient and names the object. | A sender arriving here must change direction. |
| P2 Make | Choose a template, enter made-up text, choose passphrase and duration, make the picture. | Explains the limited meaning of the end date. | Code type is another choice after the important ones. |
| P3 Send and finish | Share, copy or save, optionally copy the covering message. If locked, continue to the words, call, confirm and finish. | Two numbered steps and a way back to the picture. | The sender has to switch apps mid-task. |
| P4 Confirm and read | Check who sent it. Enter words if asked or show the secret, then copy or hide. | Distinguishes the sender's writing from the site's. | Asking for a passphrase can mean leaving the page again. |
| P5 Recovery | Retry the words, supply another copy for a damaged picture or ask for a new one after expiry. | Different problems get different next actions. | A replacement depends on reaching the sender. |

### Supporting navigation

| Pages | What to do | Keep | Friction |
|---|---|---|---|
| [Learn](https://send.sgit.ai/learn/), [security](https://send.sgit.ai/learn/security/), [keys](https://send.sgit.ai/learn/vaults-and-keys/), [QR](https://send.sgit.ai/learn/qr-codes/), [migration](https://send.sgit.ai/learn/from-sgraph/) | Start with the overview, then check visibility, access, handover or what changed. | Topics match decisions in the tool. | Similar terms occur in several places. |
| [Shelf](https://send.sgit.ai/storyboards/), [first story](https://send.sgit.ai/storyboards/send-a-file/), [all panels](https://send.sgit.ai/storyboards/all/), [cast](https://send.sgit.ai/storyboards/model-sheet/) | Pick a shelf, follow an example or scan the collection. | Separate technical depth. | The model sheet is a detour for a sender. |
| [Examples](https://send.sgit.ai/use/), [embed](https://send.sgit.ai/use/embed/), [agents](https://send.sgit.ai/use/agents/), [commercial model](https://send.sgit.ai/use/pricing/) | Choose a client, integration or access guidance. | Concrete starting points for builders. | Someone looking for beta access must recognise a commercial topic. |
| [Articles](https://send.sgit.ai/articles/), [About](https://send.sgit.ai/about/), [brief](https://send.sgit.ai/about/brief/), [corrections](https://send.sgit.ai/about/corrections/), [reality](https://send.sgit.ai/about/reality/), [versions](https://send.sgit.ai/versions/) | Check intent against current capability and releases. | Reality is a useful checkpoint. | Several histories to reconcile. |
| [Team](https://send.sgit.ai/about/team/), [human decisions](https://send.sgit.ai/about/needs/), [disclosure](https://send.sgit.ai/about/participant/) | Follow About to understand responsibility. | Makes ownership inspectable. | Organisational detail adds menu depth. |

## SG/Send at dev.send.sgraph.ai

The [root](https://dev.send.sgraph.ai/) selects a locale. The [English page](https://dev.send.sgraph.ai/en-gb/) loads overrides after the base components. I followed that order, including the [file-only selector][file] and [combined options step][flow]. I also inspected the [v0.4 share source][share]. Its presence in Git does not establish what a visitor sees.

| Screen and evidence | Purpose and steps | Keep | Friction |
|---|---|---|---|
| G1 Beta Access | Select language, enter access token and go. Otherwise consider early access. | One prominent action and a device reminder. | No equally obvious path for someone sent a code. |
| G2 Early access and Test Files | Sign up for updates or choose an example to download or drag. | Examples spare people the need to supply personal material. | On mobile the examples follow two forms. |
| G3 [Select][file], code | Choose or drop a file or folder and continue. | Starts with the material. | A folder adds preparation before delivery choices. |
| G4 [Options][flow] and [modes][modes], code | Choose a viewer, gallery or download where offered. Choose simple token, combined link or separate key. | The [default][default] considers the content. | Recipient layout and handover are independent decisions. |
| G5 [Confirm][confirm], code | Review choices, change them or shuffle words, then encrypt and upload. | A final opportunity to correct the handover. | Word editing competes with the final action. |
| G6 [Progress][progress], code | Follow preparation, encryption and upload until complete. | Stage names explain the wait. | Timing detail competes with the current stage. |
| G7 [Done][done], code | Copy the chosen result, open a test tab or relay two parts separately. | Copy actions are attached to the relevant value. | A token and a full link can look like two required items. |
| G8 [Open](https://dev.send.sgraph.ai/en-gb/open/), [download](https://dev.send.sgraph.ai/en-gb/download/) and [entry code][entry] | Follow a link or enter a reference and supply a missing key, then decrypt. | A manual route for a received reference. | The open redirect and the download entry have different names. |
| G9 [Browse](https://dev.send.sgraph.ai/en-gb/browse/) and [tree][tree], code | Explore folders, select an item or save locally. | A tree preserves organisation. | Saving the collection and selecting an item are different scopes. |
| G10 [Gallery](https://dev.send.sgraph.ai/en-gb/gallery/) and [controls][gallery], code | Change density and inspect pictures. | Compact, grid and large views suit different sets. | Layout and sharing controls compete for space. |
| G11 [View](https://dev.send.sgraph.ai/en-gb/view/) and [short route](https://dev.send.sgraph.ai/en-gb/v/), code | Follow a file link to the shared download component and view supported content. | A direct route to one item. | View alone does not confirm a saved copy. |
| G12 [Secret](https://dev.send.sgraph.ai/en-gb/s/) and [reader][reader], code | Follow a supplied secret link and copy the result if available. | A focused copy action. | The page shell alone cannot explain how a sender would reach this route from G3. |

**Keep from Send** the picture-first welcome, the download count warning and the explicit read-only handover. **Keep from SG/Send** the sample material, content-aware defaults and final review. Try the same imagined picnic.txt journey twice, once starting with the sender and once with only the recipient's message.

**Unseen** · authenticated screens in use, real deliveries, populated storage, live error responses, native sharing, other locales and themes, individual article and story interiors beyond the pages linked above. No claim about completion rates or physical phones.

[file]: https://dev.send.sgraph.ai/_common/js/components/send-upload/upload-step-select-file-only.js
[flow]: https://dev.send.sgraph.ai/_common/js/components/send-upload/send-upload-options.js
[share]: https://github.com/the-cyber-boardroom/SGraph-AI__App__Send/tree/522192cdb262551bd495452b4503869ce306690c/sgraph_ai_app_send__ui__share/v0/v0.4/v0.4.0/en-gb/share
[modes]: https://dev.send.sgraph.ai/_common/js/components/send-upload/upload-crypto.js
[default]: https://dev.send.sgraph.ai/_common/js/components/send-upload/upload-file-utils.js
[confirm]: https://dev.send.sgraph.ai/_common/js/components/send-upload/upload-step-confirm.js
[progress]: https://dev.send.sgraph.ai/_common/js/components/send-upload/upload-step-progress.js
[done]: https://dev.send.sgraph.ai/_common/js/components/send-upload/upload-step-done.js
[entry]: https://dev.send.sgraph.ai/_common/js/components/send-download/send-download.js
[tree]: https://dev.send.sgraph.ai/_common/js/components/send-download/send-browse.js
[gallery]: https://dev.send.sgraph.ai/_common/js/components/send-download/send-gallery.js
[reader]: https://dev.send.sgraph.ai/_common/js/components/send-secret-view/send-secret-view.js
