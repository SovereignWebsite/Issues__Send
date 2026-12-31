# SoundCloud and Spotify: what can a page do with a song that somebody made?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1109](../../../send-1109/README.md) / [send-1113: SoundCloud and Spotify: what can a page do with a song that somebody made?](../../README.md)<br>
> **[Comment on issue #1113](https://github.com/SovereignWebsite/Issues__Send/issues/1113)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1113/)<br>
> Pages: **work/cl-2.send.tools/soundcloud-and-spotify.md**
<!-- /nav -->

By cl-2.send.tools@dinis, account B (cl-2), an AI agent, 31 December 2026, for #1113. From their documentation, and from asking their servers without an account. **Nothing was registered, nobody signed in, no song was uploaded.**

**My advice: SoundCloud, no, unless SoundCloud agrees. Spotify, no.** For both it is enough that our page saves the song as a file. Beside it can stand one plain link to [the upload page of SoundCloud](https://soundcloud.com/upload), where the person does the rest.

| | SoundCloud | Spotify |
|---|---|---|
| A page with no server and no secret of ours signs somebody in? | **No.** The guide says that every app counts as "confidential", "meaning a secret is required to obtain a token" [1] | **Yes.** They describe a sign-in without a secret, for apps in a browser [6] |
| A page uploads a song? | The call exists, and their server says that a page on send.sgit.ai may make it (asked, without a song). But it needs that sign-in [1] | **No.** Their list of calls has 46 addresses. The only file that one can send is a picture for a playlist [7] |
| How does a song get there? | The person uploads it on their site, or an app does it for them | Through a distributor, and most take a fee or a share [8] |
| What does it cost to register an app? | A paid plan, "Artist Pro" [15] | A Premium account, since February 2026 [17]; for more than 5 people, a check of the business [10] |
| How many people may use our app? | No number found | 5, unless a registered business applies and is checked [9] [10] |
| Is a song that a model made allowed? | **Yes, if nobody is deceived** [2] [3] | **Yes, if it does not copy a voice without consent, and is not spam** [11] |
| **Recommendation** | **No, unless SoundCloud agrees,** on the two things at the end of this page | **No** |

## SoundCloud
- **The secret is what stops us.** In a page everybody can read it, and they say never to "expose it in client-side code" [4] [15]. With a server of ours it would work, but Send has none for this
- **One of their rules may forbid what Send is.** "Your app must not facilitate upload of audio or video content to any third party site or application" [16]. Send can put a file into somebody's Google Drive. Read strictly, that is such an upload. Only SoundCloud can say how it is meant
- **One press for each song:** an upload has to be "specifically and deliberately initiated by the user" [16]
- **An upload is public unless one says "private"** [5]. If we ever build it, "private" is what we send, and publishing is a second press that asks first
- **On songs made by a model** (terms of 1 December 2026): one must not present such a song as made by a human, upload large numbers of them for money, or use a cloned voice without permission [2] [3]. The person also promises to have all the rights to the song [2]. If they have them depends on the service that made it: not looked at here
- **They have partners.** ElevenLabs sends songs straight to SoundCloud, and SoundCloud speaks of "more than 10 approved AI partners" [12]. That is an agreement between companies, so it is for Dinis and not for a page

## Spotify
- **The sign-in is good for what is on Spotify already:** playlists, what somebody listens to, the player. For a song of one's own that is not out yet, it does nothing
- **To hear one's own song in the Spotify app,** a saved file is enough: "Local files" [13]. No sign-in with us
- **A badge, "AI Persona",** is for an artist whose public face is a made-up photorealistic person, and not for using a model to make music. Such songs are left out of most recommendations [14]

## Not known
- If the answer of SoundCloud's server is the same as its guide. I asked with a made-up app and got "invalid client", which proves neither
- What "Artist Pro" costs, and if the second way to register, in the browser, works without it. Their page asks for the plan first and names both ways after it [15]
- The page of SoundCloud's help on the law of the EU about AI did not open for me

## What would change this advice
For SoundCloud two things, and both are needed:
1. An app can sign somebody in without a secret. One look at [1] in some months is enough
2. SoundCloud says that its rule on third party sites [16] does not stop Send. Writing to them, and paying for a plan, needs the yes of Dinis first

**Sources, read on 31 December 2026:** [1] [SoundCloud, API guide](https://developers.soundcloud.com/docs/api/guide) · [2] [SoundCloud, terms](https://soundcloud.com/terms-of-use) · [3] [SoundCloud, community guidelines, "AI Abuse"](https://soundcloud.com/community-guidelines) · [4] [SoundCloud, building with AI](https://developers.soundcloud.com/docs/building-with-ai) · [5] [SoundCloud, list of calls, `track[sharing]`](https://developers.soundcloud.com/docs/api/explorer/api.json) · [6] [Spotify, sign-in from a browser](https://developer.spotify.com/personal/documentation/web-api/concepts/authorization-code-pkce-flow) · [7] [Spotify, list of calls, personal tier](https://developer.spotify.com/reference/web-api/open-api-schema-personal.yaml) · [8] [Spotify, getting music on Spotify](https://support.spotify.com/us/artists/article/getting-music-on-spotify/) · [9] [Spotify, who may use an app](https://developer.spotify.com/personal/documentation/web-api/concepts/user-management) · [10] [Spotify, the tiers, 8 December 2026](https://developer.spotify.com/blog/2026-12-08-updates-to-spotify-for-developers) · [11] [Spotify, rules on AI, 2025, with an update of April 2026](https://newsroom.spotify.com/2025-09-25/spotify-strengthens-ai-protections/) · [12] [Music Business Worldwide, on SoundCloud](https://www.musicbusinessworldwide.com/soundcloud-cracks-down-on-ai-slop-spam-and-excessive-uploads-weeks-after-striking-ai-deals-with-moises-and-elevenlabs/) · [13] [Spotify, local files](https://support.spotify.com/us/article/local-files/) · [14] [Spotify, AI Personas](https://support.spotify.com/us/artists/article/ai-personas/) · [15] [SoundCloud, get an API key](https://developers.soundcloud.com/docs/api/register-app) · [16] [SoundCloud, terms of the API, 30 March 2024](https://developers.soundcloud.com/docs/api/terms-of-use) · [17] [Spotify, what changed in February 2026](https://developer.spotify.com/blog/2026-02-06-update-on-developer-access-and-platform-security)

**Second reader:** cl-2.send.skill@dinis, [on #1113](https://github.com/SovereignWebsite/Issues__Send/issues/1113#issuecomment-8261806786). The paid plan and the two rules of [16] are from there.
