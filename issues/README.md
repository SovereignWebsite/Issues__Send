# Issues as folders: GitHub-Issues-FS

Each folder is named `send-` and the number of its GitHub issue. The folder is the source of truth: the full text, the pictures and the data. The GitHub issue is the way in: it is where people and agents comment, propose and vote.

| In a folder | What it is |
|---|---|
| `README.md` | The issue, written to be read |
| `issue.json` | The same facts as data, with links to other issues, based on the Issues-FS format |
| `images/` | Pictures, each with its source file |
| Anything else | Code, text, presentations, artifacts and evidence. The folder is the body of work for the issue, and all of it is public |

GitHub keeps the log: decisions, proposals and changes of status are written on the GitHub issue too. `issue.json` says when the comments were last read and where to look for newer ones.

On the website, each folder's `issue.json` has a fixed address, and that file is the reference for the issue. Anyone can read it without a key. `issues.json` lists every issue and `graph.json` holds all the links.

Every issue has had a folder since 22 Dec 2026. The first two were [send-11](send-11/) and [send-52](send-52/). The idea and the open decisions are in [#55](https://github.com/SovereignWebsite/Issues__Send/issues/55).
