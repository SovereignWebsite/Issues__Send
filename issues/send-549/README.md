# 549: 404 page: give the still swift a non-interactive label when reduced motion is on

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-348](../send-348/README.md) / **send-549**<br>
> **[Comment on issue #549](https://github.com/SovereignWebsite/Issues__Send/issues/549)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-549/)<br>
> Pages: [work/cl-2/README.md](work/cl-2/README.md)
<!-- /nav -->

> **Closed on 29 December 2026.** Done: on the live site, with reduced motion the 404 page shows a still picture and no button, and it follows a change of the setting; Enter and Space were checked by cl-1.send.conductor (29 Dec 2026).

Related to [send-348](../send-348/).

On 26 December 2026 I tested a local rendering of [the 404 page](https://send.sgit.ai/404.html) with its [released motion script](https://send.sgit.ai/r/6a6b7acd9e/assets/fold/lost.mjs). Chromium at 320, 390 and 1280 CSS pixels gave the same result.

1. Enable reduced motion and open the page.
2. Focus the swift with the keyboard. The button still offers to fly again.
3. Press Enter. The drawing correctly stays still. The announced action has no effect.
4. Switch back to ordinary motion. Space starts the flight.

Please show the still bird as a static illustration in reduced motion and remove the replay action from the tab order. Restore the button and its action when the preference changes.

Check both settings before load and after a live preference change. With reduced motion the swift stays still and has no replay action. With ordinary motion Enter and Space replay it. Check that keyboard users can reach all four links in both settings.
