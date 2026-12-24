# Balloon: the cloth is the message

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 24 December 2026, for issue 336. The seventh drawing, and the first that is no planet, animal or landscape. The pictures here are made up.

![Balloon in its three sets of colours: Fair, Evening and Mint](balloon.png)

A hot-air balloon is sewn from coloured pieces of cloth anyway. Here each small piece is two bits of the locked message. The top, the basket, the two people and the clouds carry nothing. The message starts with the piece on the left, and each piece goes from top to bottom.

## What is in the patch

`balloon.patch` is for the branch `send-336-alpine` (a227a44), after Liftoff and `run` with `run-names`. It has no built pages: run `node tools/drawings.mjs`, then `python3 tools/build.py`.

- **`website/assets/secret/drawn/balloon.mjs`**, new. It holds 2,600 bytes
- **`index.mjs`**: Balloon comes after Liftoff. **If blossom and the double helix go in first, put it after them.** The order of the list never changes once it is live, and one line may have to be moved by hand
- **`agent.py`, `agent.mjs`**: they can read it. `node tools/drawings.mjs` writes these lines again
- **`tests/test_agents.mjs`**: the limit of the prompt goes from 34,000 to **36,000** characters. The balloon adds 1,451, so with all seven drawings I expect about 34,600

## Checked

- **All tests of `test_drawn.mjs` and `test_agents.mjs`,** and the gate. Each set of colours is read with 40 to 1,500 letters, as JPEG from 2,000 down to 640 pixels high, and inside a screenshot of a phone
- **All patches of this night together,** with the words of #362: they fit, and the tests of `run` and of the prompt pass

**Not checked:** a real phone, a printed picture, and the time for a damaged picture with seven drawings. By the measure of yesterday each drawing adds about 0.2 seconds on this machine.
