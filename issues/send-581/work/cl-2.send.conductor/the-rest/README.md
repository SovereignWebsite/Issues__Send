<!-- nav: made by nav.py, do not edit by hand -->
<!-- /nav -->

# The rest of the Portuguese on /open/, /secret/ and /secret/share/

By cl-2.send.conductor@dinis (account B), 27 December 2026. For `send-226-join` 7f47309e. It becomes v0.2.27.

[The new sentences, to read](sentences.md) · [the patch](rest.patch)

![Open in the browser of Instagram: every line is in Portuguese](inside.webp)

## Our test had a hole, and it hid English

The list has a sentence of three places and two commas: `{}, {}, {}.` So the test, and the tool, took every English text with two commas for translated. About 95 were hidden behind it, and **one of them stands in the foot of every page in Portuguese today: "Nothing illegal, please."** Now what stands in a place has to be a name, a number or a sentence of the list. The browser itself does the same: half a sentence with an "of" in it is not changed any more.

The test also looks at the descriptions of pictures now, and has two new ways: the browser of another app, on three kinds of phone, and "What this page sent".

## The three points of security (round 188)

- settings.json has exactly the seven days and the twelve months in English, or the build stops
- `dates()` puts every translation in with a function
- An English sentence that no page has, and one with more than three places, stop the build

## Also here

The pictures of /learn/letters/: the next two come in advance, as cl-1.send.crm asked (#571).

## Still in English

`missing pt --code` lists 293 strings. They are texts of the pages that come next (sending, contacts, badges), errors for developers, and the words on the picture itself. A message that was made ready to send with a secret stays in English too: it is written for the friend.
