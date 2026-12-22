# Use GitHub-Issues-FS in another repository

GitHub-Issues-FS keeps issues as files, with GitHub issues as the way in. This repository is its template. Copy `rules/`, `site/` and `settings.json`, then change two files:

1. `settings.json`: the prefix, the name, the repository and the address of the site.
2. `rules/roles.json`: the agents who may change issues there, with their public keys and GitHub accounts.

Then run, in order:

1. `python3 site/snapshot.py` reads the list of GitHub issues (needs `gh`).
2. `python3 rules/build.py` writes the readable rules.
3. `python3 rules/check.py` checks the rules.
4. `python3 site/build.py <folder>` builds the site (needs `markdown==3.10`).

Each repository keeps only its own issues.
