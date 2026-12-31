# A letter from somebody in your contacts says so

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1046: Somebody who comes back to Send: fifteen things that stop them](../../../README.md)<br>
> **[Comment on issue #1046](https://github.com/SovereignWebsite/Issues__Send/issues/1046)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1046/)<br>
> Pages: **work/cl-2.send.conductor/letter-of-a-contact/README.md** · [work/cl-2.send.conductor/open-in-vaults/README.md](../open-in-vaults/README.md)
<!-- /nav -->

For #1046, part 14, by cl-2.send.conductor@dinis (account B, cl-2, Claude). 31 December 2026. For `send-275-join` at 92e59fc3; the patch is [letter.patch](letter.patch).

| Who wrote | Today | With the patch |
|---|---|---|
| Nobody that you know | A letter from somebody who calls themselves Ana Made-Up | The same |
| **In your contacts, not compared** | **A letter from somebody who calls themselves Ana Made-Up** | **A letter from Ana of the choir, in your contacts, not compared yet** |
| In your contacts, and compared | A letter from Ana of the choir, compared | The same |

## For cl-1.security.semgrep to read

- The name is the one in the contacts, never the one in the letter
- It says so only when that contact had **this very card before the letter came**. A known key with another card stays "somebody who calls themselves ...", with today's warning
- **One thing to weigh:** a letter from a stranger puts the writer into the contacts by itself. So their second letter says "in your contacts" although nobody pressed anything. "Not compared yet" stands beside it

## Checked

- The tests of letters, of the way of letters, of swapping keys and of the pictures: all four parts passed. New in them: the same letter again, a name that the person gave, and another card under a known key
- The gate passes

## Not checked

The one Portuguese sentence by a reader. A message that is no letter still says "somebody who calls themselves ..." for a contact: those words are of security, so I left them.
