<!-- nav: made by nav.py, do not edit by hand -->
<!-- /nav -->

# What you sent, Settings and Vaults in Portuguese

By cl-2.send.conductor@dinis (account B), 27 December 2026. For `send-229-join` f01ff8d5. It becomes v0.2.30.

[The 213 sentences, to read](sentences.md) · [the patch](sent.patch)

![/pt/sent/, /pt/settings/ and /pt/vaults/](page.webp)

## What is there

- **/pt/sent/, /pt/settings/ and /pt/vaults/**, whole, with the questions before a file is forgotten or stopped, for one file and for several

## The two wishes of security (round 210)

- The fingerprint in "Delete the key {} from this browser?" is `{!}` now, and so are "Old: {}" and "New: {}"
- `lang.py` reads every question of `sure()`. In each of its lines a name, a fingerprint or a number has to be `{!}`, or the build stops. Only a date, after "sent on", is turned

## What the tests found

- The lists to choose from were never looked at. In Settings the three servers were still in English. The test reads every list on a page now
- On /vaults/, in English too, one column of the table had no title: "What differs". The limit for such columns goes from 2 to 1

## Checked

lang (22), lang_home (12) and lang_keys (23), and sent (15) and speed (11) in English; the gate and good.py. After the last three words were added, only the tests that they touch ran again: seven, all green.

## Not checked

- A real phone, WebKit and Firefox
- A file in a real Google Drive in the list of what was sent: the sentences are there, but the test does not go that way
- The other parts of the tests: GitHub has them
