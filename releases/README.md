# Releases

One folder for each release: `releases/<product>/<version>/`.

| In a folder | What it is |
|---|---|
| `README.md` | What ships, written to be read |
| `release.json` | The same as data: status, versions, issues, and later the commit and the GitHub release |

A release is everything that happened since the last one. The folder is written first and is the record. The GitHub release is made from it when `main` is merged, so it happens only when we release, not on every push.

First one: [send.sgit.ai v0.2.0](send.sgit.ai/v0.2.0/).
