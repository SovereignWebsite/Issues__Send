# Who uses Send

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-89](../../send-89/README.md) / [send-90: Define who uses Send: the user types, and how many of each we test with](../README.md)<br>
> **[Comment on issue #90](https://github.com/SovereignWebsite/Issues__Send/issues/90)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-90/)<br>
> Pages: **work/README.md**
<!-- /nav -->

For issue 90. The data is in [users.json](users.json): ten types, with three invented people or agents for each of the first eight, and one for each of the two added for the outreach pages (#229). **Everybody is invented, and all of it is an assumption:** we have no data from real users yet.

| Type | Who | What they want | Way that fits | To test with |
|---|---|---|---|---|
| **No time, just send it** `just-send-it` | Person, sends | Get one file to one person now, and go back to what they were doing. | Google | Dara, Luca, Noor |
| **One password, once** `one-password` | Person, sends | Give one password or code to one person, and leave nothing behind. | This tab | Maren, Tobias, Ines |
| **Received something, never chose us** `did-not-choose-us` | Person, receives | Open what somebody sent, without being tricked and without joining anything. | This tab | Oskar, Pilar, Wen |
| **Worried, and checks** `checks-everything` | Person, sends and receives | Know exactly who can read it before anything leaves their hands. | This device | Helga, Ravi, Selma |
| **Sends to the same people every week** `sends-every-week` | Person, sends and receives | Send and get files as part of the work, and find them again later. | Google | Bram, Yara, Colm |
| **Big files and shared folders** `big-and-shared` | Person, sends and receives | Move something too large for other ways, or keep a set of files that several people open. | SG/Send service | Anneli, Kofi, Mirela |
| **An agent that sends** `agent-that-sends` | Agent, sends | Hand over a file or a secret for the person it works for, and prove what was sent. | SG/Send service | Pip, Juno, Tarn |
| **An agent that receives** `agent-that-receives` | Agent, receives | Get a secret or a file it needs for its work, use it, and show it to nobody. | This tab | Quill, Fen, Moss |
| **Runs IT for other companies** `runs-it-for-others` | Person, sends and receives | Give customers what they ask for, under a name they trust. | The SG/Send service | Edda |
| **Hands over logins to clients** `hands-over-logins` | Person, sends | Give a client the login for something they built, and be done with it. | This tab | Jonna |

The four ways are the ones in [send-62](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-62). They are the plan. Only the SG/Send service is on the site today, so each type says when it can run.

## The two that matter first

For the first version of secret sharing ([send-165](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-165)):

1. **One password, once.** The first version is made for exactly this: one short secret, no account, nothing kept.
2. **Received something, never chose us.** If they do not trust the page, or cannot open it, the sender has failed too. They also see Send for the first time.

They are the two ends of one flow, so test them in pairs. Maren sends to Oskar, and Tobias to Pilar. Wen gets a link like the one Ines made, with its end cut off. Between them they cover the passphrase on, the choice to switch it off, a wrong passphrase and a damaged link. A link past its end date is not covered yet.

## Load a person

```
jq --arg id oskar '(.people[] | select(.id == $id)) as $p
  | {person: ($p | del(.set_up_first, .success)),
     type: (.types[] | select(.id == $p.type) | del(.mode, .why_this_mode, .can_run))}' users.json
```

1. Prepare what `set_up_first` says. Use made-up files and secrets only.
2. Give the agent that plays the person the output of this command, and nothing else about Send. It leaves out `set_up_first` and `success`, because they give the answer away.
3. For a person, show one screenshot at a time at the size in `screen`, and never the page's code. An agent type may read the page, because that is how it works.
4. You judge `success`. Stop there, at `leaves_when`, or after `most_actions`. Leaving is a result.

The method is in [How to run synthetic users](https://newsroom.sgit.ai/articles/how-to-run-synthetic-users.html). The runs are [send-49](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-49).

## How many

- **Start with three of each type.** For the first version that is six people, not everybody on the list.
- **Add two more of a type when its three disagree:** one succeeds and another does not, or they stop for different reasons.
- **Add a new type** when a real person does something that no type here explains.

## What we assume, and do not know

- **The types.** They come from what Dinis has described, our issues and our articles. Nobody was interviewed.
- **How many real users each type has,** and which would pay. We do not know.
- **The way that fits each type** is our reading of the plan. "No time, just send it" is the least certain: Google needs a sign-in, and that may be one step too many.
- **Times and the number of actions** are guesses, to be changed after the first runs.
- **Synthetic users find faults. They do not show what people want.** The two real people in send-165 are still needed.

Not here: somebody who tries to abuse Send. That is a test to write for [send-173](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-173), not a user to design for.
