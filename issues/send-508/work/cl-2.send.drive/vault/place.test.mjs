/* The checks that all places share, on a made-up vault.      SEND_API=<checkout of the API> node --test vault/place.test.mjs */
import { test } from 'node:test'
import { CHECKS, run } from '../places/suite.mjs'
import { world } from './world.mjs'
for (const { name } of CHECKS) test(name, async t => { const w = await world(); try { t.diagnostic(await run(name, w)) } finally { await w.close() } })
