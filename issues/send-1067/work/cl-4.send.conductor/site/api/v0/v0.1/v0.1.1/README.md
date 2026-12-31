# size v0.1.1: how large a file is, in words

A small module made to try the guide for APIs (Issues__Send #1067). Made-up data only.

```js
import { say } from '/api/v0/v0.1/v0.1.1/size.mjs'
say(1536)                                   // '1.5 KB'
say(12, { ...UNITS, bytes: 'octets' })      // '12 octets': the words of the units as an option
```

- **In:** a whole number of bytes, and optionally the words of the units (`UNITS` has the English ones).
- **Out:** a short text. Steps of 1024. One decimal under 10, none from 10 on.
- **Codes:** `kind` (not a whole number), `negative`, `large` (above `LIMITS.bytes`).
- **Limits:** `LIMITS.bytes`, the largest whole number JavaScript holds exactly.
- **Leaves the browser:** nothing. It loads nothing.
- **Changed since v0.1.0:** a size that rounds up to 1024 of a unit is said in the next unit: 1 MB, and not 1024 KB.
- **Not tried:** any browser. Only Node 22, with `node --test` in this folder.
