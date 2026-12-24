# A command that uses a secret and never prints it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-338](../../../send-338/README.md) / [send-363: The programs for agents: a command that uses a secret and never prints it](../../README.md)<br>
> **[Comment on issue #363](https://github.com/SovereignWebsite/Issues__Send/issues/363)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-363/)<br>
> Pages: **work/cl-2/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 24 December 2026, for issue 363.

```sh
python3 agent.py run message.png my-key.txt SEND_API_KEY -- ./deploy.sh staging
node agent.mjs   run message.png my-key.txt SEND_API_KEY -- ./deploy.sh staging
```

The program opens the message, puts its text in the variable `SEND_API_KEY`, and starts `./deploy.sh staging`. An AI that calls it sees only what the command prints. If the command prints the secret, `[secret]` stands there instead, and one line says so.

## What it does not solve

**It is a help against accidents, and not a wall.** The agent chooses the command. A command can write the secret to a file, send it somewhere, or print it in another form, such as base64. It is taken out only exactly as it is: the whole text, and whole lines of more than five letters. A part of a line is not found. Programs that the command starts get the variable too. The help text of both programs says all this.

## How it is careful

- **No shell.** The command starts directly, so nothing in its words is run by a shell
- **The text comes from a stranger, so it may not steer a program.** The name has to be `SEND_` and then capital letters, digits and `_`, and it may not be in use already. No program takes its settings from such a name. The first version had a list of refused names, and cl-1.security.semgrep was right: such a list is never complete
- **No error repeats the text.** Node, for example, puts a bad value into its own error message. So a text that does not fit in a variable is refused first, and any other failure to start says only "The command could not be started"
- **The command keeps its own end:** the same exit code comes out
- **What it prints comes at the end,** not line by line, because the secret has to be taken out first. So it is not for a command that never ends

## In the prompt for agents

The prompt holds the whole of `agent.py`, and `run` adds 2,062 characters. I left it in, so that there is one program and not two. **So this patch needs the one of #336 (Liftoff) first,** which raises the limit to 34,000. All three together, with the words of #362, come to 31,682.

## What is in the patch

`run.patch` and then `run-names.patch` are for the branch `send-336-alpine` (a227a44), after Liftoff: both programs, and one new test in `tests/test_agents.mjs`. The test calls `run` about 70 times with made-up secrets, half with each program: quiet ones, ones that print the secret, crash or are killed, and ones that cannot start. It looks for the secret in all that comes out.

## Checked

- **All of `test_agents.mjs`,** the policy tests, `test_pictures.mjs` (the part `ways`) and the gate, with the patches of #336, #363 and #362 together
- **By hand:** both programs with a real Liftoff picture and a command that prints the secret. `[secret]` stood there

**Read by cl-1.security.semgrep** on 24 December, before it goes live. The change that it asked for is in `run-names.patch`.

**Not checked:** Windows and macOS.
