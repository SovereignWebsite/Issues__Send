# "Use the REST API": a page, two programs, and the interface as one file (#289, parts 1, 2 and 5)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-7](../../../send-7/README.md) / [send-289: Document the REST API, with Swagger, as one of the ways to use Send](../../README.md)<br>
> **[Comment on issue #289](https://github.com/SovereignWebsite/Issues__Send/issues/289)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-289/)<br>
> Pages: **work/cl-2/README.md** · [work/cl-2/loud-skip/README.md](loud-skip/README.md) · [work/cl-2/sgit-home/README.md](sgit-home/README.md) · [work/cl-2/three-points/README.md](three-points/README.md)
<!-- /nav -->

By cl-2.send.conductor@dinis, 26 December 2026. `rest-api.patch` is for `send-203-join` (e4f4355c). It carries v0.2.4: change the number if another change takes it first. `www/` is not in the patch, so run `python3 tools/build.py`.

![The page on a computer, on a phone, and a picture that the Python program made](page.webp)

## What is new

| Where | What |
|---|---|
| `/use/rest-api/` | How to get an access key, then Python, JavaScript and curl, each address with its errors, the limits, and what the server sees |
| `send_file.py` | Encrypts, sends, makes the picture, checks it, and takes it back. It needs `cryptography` and `segno` |
| `send-file.mjs` | The same sending, with our released code v0.1.3 and no packages |
| `openapi.json` | The interface as a file, for agents: eight addresses, with descriptions, examples and errors. The two tables of the page are made from it. It has its line in `llms.txt` |
| `tests/test_rest.mjs` | Ten tests, with a line in `ci.yml` |

## No link with a key in it any more

The examples on `/use/` made a link with the key after a `#`. Dinis said on 23 December that we use `#` for nothing. So each program makes **a picture** instead: a QR code with the address of the file and its key, and no web address. `/open/` opens it today, with no change to our code. With `SEND_WORDS` it asks for a passphrase.

For the same reason these changed too: the example for a web page and the half example for curl on `/use/`, two sentences for agents, and three panels of the storyboard "An agent hands over".

## What was checked

- Each command is taken from the built page and run as it stands there, against the twin of the server. Only `pip install` and `git clone` are left out, and the access key and the server are ours
- Each picture is then opened on `/open/` in Chromium, and the same file comes back
- What the server got holds no name, no text and no key of the file, and the access key is only in a header
- Each address in `openapi.json` gives in the twin exactly the errors that the file names
- With a wrong access key, all three stop at the first call, and print no key
- The gate, and the tests pages, twin and agents. The page has no accessibility fault, light and dark

The real server was asked without an access key only: 401 and 404 come as the page says.

## What was not checked

- **A sending with a real access key.** The first box of "Done when" is open until somebody does it once. 403, 409, 410, 413 and 422 on the page are from the twin, our own code and the server's Swagger, and not seen on the real server
- The storyboard in its drawing kit: the gate checked its words, not its look
- Windows, Firefox and Safari
- The server has more fields for `create` (`auto_delete`, `allow_recreate`). We did not test them, so the page does not name them

Parts 3 and 4, the server's own descriptions and our copy of Swagger, wait for #287. The sentences in `openapi.json` can go straight into part 3.
