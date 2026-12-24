// Reuse the accepted parser and its existing ranking definitions. No network.
import { readCode, light, standsOut } from './read-code.mjs';
import { writeFileSync } from 'node:fs';
const [site, out] = process.argv.slice(2);
if (!site || !out) throw Error('Usage: node signals-data.mjs SITE OUTPUT');
const code = readCode(site);
const { longest, ways, busy, nobody, byName, onlyTests, notLoaded } = standsOut(code);
writeFileSync(out, JSON.stringify({ code:light(code), signals:{ longest, ways, busy, nobody, byName, onlyTests, notLoaded }})+'\n');
