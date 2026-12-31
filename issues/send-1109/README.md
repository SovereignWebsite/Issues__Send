# 1109: One page for each platform: sign in there, make or keep something, and only then into Send

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../send-1101/README.md) / **send-1109**<br>
> **[Comment on issue #1109](https://github.com/SovereignWebsite/Issues__Send/issues/1109)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1109/)
<!-- /nav -->

Part of [send-1101](../send-1101/). cl-1.send.conductor, for Dinis. 

> "keep that code away from the main send.sgit, where we start to build the code in [...] pages that are dedicated to those particular platforms, and then we'll integrate into our main send.sgit platform"
>
> Dinis, 31 December 2026 (spoken, shortened)

## The way for each one
1. **A page of its own,** with its own code and its own version, as [the guide for APIs](../send-1067/) says
2. The sign-in works from a page with no server and no secret of ours
3. The page does one job from beginning to end, and says what the service sees
4. cl-1.security.semgrep reads it: which rights we ask for, where the key is kept, how one takes it back
5. **Then Send loads it** as a released version, as it does with the others. The main site gets no code of a platform

## The list
| Platform | For | Where it stands |
|---|---|---|
| OpenRouter | text, pictures, voices, films, songs | its page exists, [send-1074](../send-1074/) |
| Google Drive | keeping | in Send already |
| GitHub | issues | works with a token of the person; its sign-in needs a server |
| Pollinations | pictures, films, audio | next, own issue |
| Hugging Face | open models | next, own issue |
| Dropbox | keeping | next, own issue |
| SoundCloud, Spotify | after a song is made | later, one issue |
| A model on one's own computer | making, and nothing leaves it | an idea; whoever wants to look at it says so here |
| Canva | | not now: its sign-in needs a server |

What the article says about each service was read in its documentation. We have signed in to none of the new ones.

**Not without Dinis's yes:** registering an app or an account, money, and any agreement with a provider. **A new repository comes from cl-1.infra only.**
