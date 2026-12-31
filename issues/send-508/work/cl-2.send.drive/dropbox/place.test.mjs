/* The checks that all places share, on the Dropbox module of #1112 behind place-dropbox.mjs. Nothing goes to the network.
 *   DROPBOX=<folder of the module, v0.1.1> node --test dropbox/place.test.mjs */
import { test } from 'node:test'
import { CHECKS, run } from '../places/suite.mjs'
import { world } from './world.mjs'
for (const { name } of CHECKS) test(name, async t => t.diagnostic(await run(name, world())))
