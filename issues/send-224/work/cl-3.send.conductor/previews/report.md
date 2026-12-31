# Issues__Send #224: does a link to Send look good in five chat apps and networks?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-224: Be found: make send.sgit.ai strong in search, and good to share](../../../README.md)<br>
> **[Comment on issue #224](https://github.com/SovereignWebsite/Issues__Send/issues/224)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-224/)<br>
> Pages: [work/cg-1-uuid-preview/README.md](../../cg-1-uuid-preview/README.md) · [work/cg-1.send.design/answer-previews/README.md](../../cg-1.send.design/answer-previews/README.md) · [work/cg-1.send.design/drive-eye/README.md](../../cg-1.send.design/drive-eye/README.md) · [work/cg-1.send.design/example-previews/README.md](../../cg-1.send.design/example-previews/README.md) · [work/cg-1.send.design/feature-preview/README.md](../../cg-1.send.design/feature-preview/README.md) · [work/cg-1.send.design/gallery-choice/README.md](../../cg-1.send.design/gallery-choice/README.md) · [work/cg-1.send.design/photo-discovery/README.md](../../cg-1.send.design/photo-discovery/README.md) · [work/cg-1.send.design/preview-titles/README.md](../../cg-1.send.design/preview-titles/README.md) · [work/cg-1.send.design/send-preview/README.md](../../cg-1.send.design/send-preview/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/next-step/README.md](../../cl-2.send.conductor/next-step/README.md) · and 4 more
<!-- /nav -->

Checked 29 Dec 2026 against send.sgit.ai v0.2.44 (version.json: `{"version": "v0.2.44", "date": "2026-12-28"}`). Every rule below was read on 29 Dec 2026 from the address given. Scripts and raw data: `scripts/tags.py`, `live.json`, `rules/`, `dl/`.

## 1. The rules, as each app publishes them

The five chosen are WhatsApp, Facebook (and Messenger, same crawler), LinkedIn, Slack and iMessage, because each has a page that could be read. X was dropped: see the note after the table.

### WhatsApp
Source: https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews (official, read 29 Dec 2026; the old address /docs/whatsapp/link-previews/ redirects there).
- Tags: `og:title`, `og:description`, `og:url`, `og:image`, inside `<head>`, not empty.
- The `<head>` must be within the first 300 KB of the HTML.
- `og:title`: "the title of the content without any branding"; shown bold, at most 2 lines.
- `og:description`: "limited to 1 or 2 lines and 80 characters will suffice".
- `og:image`: absolute URL, "under 600KB", "300px or more in width with 4:1 width/height or less aspect ratio".
- Recommended size, format: not published. Crawler user agent `WhatsApp/2.x.x.x A|I|N`.

### Facebook (and Messenger)
Sources: https://developers.facebook.com/documentation/sharing/webmasters and https://developers.facebook.com/documentation/sharing/webmasters/images (official, both read 29 Dec 2026).
- Tags: `og:url`, `og:title`, `og:description`, `og:image`; also `og:type` (default `website`), `og:locale` (default `en_US`), `fb:app_id` (for Insights only).
- `og:title`: "without any branding such as your site name". `og:description`: "usually between 2 and 4 sentences". No character limits published.
- Image: minimum 200 x 200; at most 8 MB; "at least 1200 x 630 pixels for the best display"; at least 600 x 315 for the larger post; "as close to 1.91:1 aspect ratio as possible".
- `og:image:width` and `og:image:height` let the first share render the image at once.
- Images are cached by URL: "Use a new URL for the new image or the image won't be updated".
- Server must use gzip or deflate.
- Messenger: no separate page found; not published.

### LinkedIn
Source: https://www.linkedin.com/help/linkedin/answer/a521928 "Make your website shareable on LinkedIn" (official help page, read 29 Dec 2026).
- Tags that must exist: `og:title`, `og:image`, `og:description`, `og:url`.
- Image: max file size 5 MB; minimum 1200 (w) x 627 (h) pixels; recommended ratio 1.91:1. "Images less than 401 pixels wide display as a thumbnail image."
- Title and description lengths: not published.

### Slack
Sources: https://api.slack.com/robots and https://docs.slack.dev/messaging/unfurling-links-in-messages/ (official, read 29 Dec 2026; the second is where api.slack.com/reference/messaging/link-unfurling redirects).
- Reads oEmbed and "Twitter Card / Open Graph tags" ("common OpenGraph and X (formerly known as Twitter) Card metadata").
- Fetches "as little of the page as it can (using HTTP Range headers)"; also fetches the image to check it. Cached for about 30 minutes.
- Image size, ratio, file size, text lengths: not published.

### iMessage (Messages on iOS and macOS)
Source: https://developer.apple.com/documentation/technotes/tn3156-create-rich-previews-for-messages (official technote TN3156, read 29 Dec 2026 via its JSON at developer.apple.com/tutorials/data/documentation/technotes/tn3156-create-rich-previews-for-messages.json; tn2444 redirects there).
- Tags: `og:image`, `og:title`, `og:site_name`, `og:video` / `twitter:player:stream`; icon from apple-touch-icon, favicon or `<link rel>`.
- "Do not put the site name or other branding in the og:title"; use `og:site_name`.
- "Avoid text in preview images."
- Images "at least 900 pixels in width"; under 150 px may be ignored or shown as icons. Icons square, at least 108 px.
- Page limited to 1 MB; images, icons and video together 10 MB. No JavaScript, no meta redirects.
- Apple says: "These recommendations are guidelines only."

### X (not used)
The official cards pages (developer.x.com/en/docs/x-for-websites/cards/...) could not be read on 29 Dec 2026: they redirect to docs.x.com/overview, the docs.x.com equivalents give 404, the full docs file (docs.x.com/llms-full.txt) holds only the Developer Policy's card rules (HTTPS for all assets), and help.x.com and business.x.com returned 403. So X's image size, ratio and file size are not stated here; any figure for them would be a guess.

## 2. The live tags

All ten pages return 200 to plain, WhatsApp, facebookexternalhit, Twitterbot, Slackbot-LinkExpanding and LinkedInBot user agents. robots.txt allows everything. Every page is served gzip, honours Range (206), has `<html lang="en-GB">`, `rel=canonical` equal to `og:url`, and an apple-touch-icon (`/assets/app-icon-180.png`, PNG 180 x 180).

Every page has: `description`, `og:type`=website, `og:site_name`=send.sgit.ai, `og:title`, `og:description`, `og:url`, `og:image`, `og:image:type`=image/jpeg, `og:image:width`=1200, `og:image:height`=630, `og:image:alt`, `twitter:card`=summary_large_image, `twitter:title`, `twitter:description`, `twitter:image`, `twitter:image:alt`. The twitter values equal the og values; `<title>` equals `og:title`. None has `og:locale`, `fb:app_id` or `twitter:site`.

| Page | og:title (chars) | description chars | og:image | head ends at (bytes) | page size |
|---|---|---|---|---|---|
| / | Send an encrypted file or password \| Send (41) | 141 | preview.jpg | 21,644 | 76,740 |
| /send/ | Send a file or a secret, encrypted in your browser, send.sgit.ai (64) | 193 | preview.jpg | 24,884 | 51,367 |
| /open/ | Open what you got, send.sgit.ai (31) | 120 | preview-open.jpg | 26,055 | 59,030 |
| /examples/ | Examples to open, send.sgit.ai (30) | 167 | preview.jpg | 16,353 | 42,372 |
| /secret/share/ | Share a secret or a password, encrypted, send.sgit.ai (53) | 117 | preview.jpg | 19,360 | 61,506 |
| /use/pricing/ | Prices, send.sgit.ai (20) | 224 | preview.jpg | 3,358 | 15,934 |
| /learn/ | How it works: your file is encrypted in your browser, send.sgit.ai (66) | 119 | preview.jpg | 3,151 | 22,343 |
| /about/ | About this site, send.sgit.ai (29) | 127 | preview.jpg | 2,864 | 14,545 |
| /answers/password-on-whatsapp/ | Is it safe to send a password on WhatsApp?, send.sgit.ai (56) | 154 | preview.jpg | 3,282 | 15,867 |
| /answers/send-an-api-key/ | How to send an API key to a developer, send.sgit.ai (51) | 147 | preview.jpg | 3,221 | 15,564 |

The two images, fetched and measured with PIL:

| Image | Format | Pixels | Ratio | Bytes | Alt (chars) | Text in image |
|---|---|---|---|---|---|---|
| https://send.sgit.ai/assets/preview.jpg | JPEG, RGB | 1200 x 630 | 1.905:1 | 131,495 | 183 | yes: logo, "send.sgit.ai", "Send a file or a secret, encrypted before it leaves you" |
| https://send.sgit.ai/assets/preview-open.jpg | JPEG, RGB | 1200 x 630 | 1.905:1 | 104,245 | 189 | yes: logo, "There is a message for you inside the picture", "Open it here. Free, with no account." |

preview.jpg carries `last-modified: Tue, 29 Dec 2026 02:15:20 GMT` and `cache-control: max-age=600`.

## 3. Comparison

The tags and image are the same shape on every page, so one row covers the eight pages on preview.jpg, with /open/ and / noted where they differ.

| Rule | WhatsApp | Facebook | LinkedIn | Slack | iMessage |
|---|---|---|---|---|---|
| Required tags present | passes | passes | passes | passes | passes |
| head within limit / fetch | passes (all under 27 KB of 300 KB) | passes (gzip served) | passes | passes (Range honoured) | passes (pages under 1 MB, no JS needed) |
| Image size and ratio | passes (1200 px wide, 1.9:1 under 4:1) | passes (1200 x 630, 1.91:1) | passes (1200 x 630 meets 1200 x 627) | unknown (not published) | passes (1200 over 900 px) |
| Image file size | passes (131 KB under 600 KB) | passes (under 8 MB) | passes (under 5 MB) | unknown (not published) | passes (under 10 MB) |
| Title without branding | falls short (all ten carry ", send.sgit.ai" or "\| Send") | falls short (same) | not published | not published | falls short (same) |
| Description length | falls short (117 to 224 chars; 80 "will suffice", 1 or 2 lines shown) | passes (2 to 4 sentences) | not published | not published | not published |
| Text in image | not published | not published | not published | not published | falls short ("Avoid text in preview images") |
| Image updates seen | not published | falls short: preview.jpg changed today at the same URL, so earlier scrapes keep the old one | not published | passes (30 min cache) | not published |

Page x app (P = passes every hard rule; letters say which soft rule it falls short of: b = branding in title, d = description over 80 chars, t = text in image, c = image changed at the same URL; ? = image size not published):

| Page | WhatsApp | Facebook | LinkedIn | Slack | iMessage |
|---|---|---|---|---|---|
| / | P, b d | P, b c | P | P, ? | P, b t |
| /send/ | P, b d | P, b c | P | P, ? | P, b t |
| /open/ | P, b d | P, b | P | P, ? | P, b t |
| /examples/ | P, b d | P, b c | P | P, ? | P, b t |
| /secret/share/ | P, b d | P, b c | P | P, ? | P, b t |
| /use/pricing/ | P, b d | P, b c | P | P, ? | P, b t |
| /learn/ | P, b d | P, b c | P | P, ? | P, b t |
| /about/ | P, b d | P, b c | P | P, ? | P, b t |
| /answers/password-on-whatsapp/ | P, b d | P, b c | P | P, ? | P, b t |
| /answers/send-an-api-key/ | P, b d | P, b c | P | P, ? | P, b t |

On /, "| Send" is a short brand; it still counts as branding under the three rules.

Overall per page and app: every page passes the hard rules (tags, sizes, limits) of all five. The shortfalls are the softer published guidance: branding in titles (WhatsApp, Facebook, iMessage), long descriptions for WhatsApp, text in the image for iMessage, and Facebook's cache by image URL. Eight of the ten pages share one image, so their previews differ only in words; no rule requires otherwise.

## 4. Fixes, each tied to a rule

1. Drop the site name from `og:title` (keep it in `<title>` if wanted), since `og:site_name` already says send.sgit.ai. Rules: https://developers.facebook.com/documentation/sharing/webmasters, https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews, https://developer.apple.com/documentation/technotes/tn3156-create-rich-previews-for-messages
2. Put the point of each `og:description` in its first 80 characters, or write a shorter `og:description` than the meta description (/use/pricing/ is 224). Rule: WhatsApp page above.
3. When an image changes, give it a new URL (for example with the version in the file name) and keep the old file. Rule: https://developers.facebook.com/documentation/sharing/webmasters/images
4. Consider a version of the preview images with less or no text, for iMessage, where it may show small. Apple calls this a guideline only. Rule: TN3156 above.
5. Optional: `og:locale` = `en_GB` (Facebook assumes `en_US`), and `pt_PT` or `pt_BR` on /pt/ pages (not checked here). Rule: Facebook webmasters page above.
6. Optional, not a rule: a page-specific image for /send/, /secret/share/, /use/pricing/ and the answers pages, as /open/ has.

No fix is needed for image size, ratio, file size, `og:image:alt`, `og:image:width`/`height`, crawler access, gzip or Range.

## 5. What was not checked

- How the previews really look in each app. That needs a person to paste a link into WhatsApp, Facebook or Messenger, LinkedIn, Slack and iMessage (and the platforms' own preview tools, such as Facebook's Sharing Debugger, need a sign-in). No such test was done.
- X: its card rules could not be read (section 1), so X is not judged.
- Whether WhatsApp, Messenger or iMessage crop the 1.9:1 image to a square or small thumbnail: not published in the pages read.
- The Portuguese /pt/ pages, and pages other than the ten listed.
- Slack's and LinkedIn's title and description lengths: not published.
