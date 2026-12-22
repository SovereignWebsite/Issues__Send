/* Tests strip.mjs with made-up random bytes, in one process per processor core.
   Use:   node test.mjs [path to the old sgstrip.js, to compare]        ends with exit code 1 when something fails
   Needs: npm install sharp   (for JPEG, WebP and resizing) */
import { fork } from 'node:child_process';
import { availableParallelism } from 'node:os';
import { randomBytes, randomInt } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import sharp from 'sharp';
import { drawStrip, readStrip, LIMITS } from './strip.mjs';

const SIZES = [60, 90, 120, 200, 320], SURROUNDINGS = ['white', 'light', 'dark', 'photo'];
const PERFECT = 1000, PERFECT_OLD = 100, DAMAGED = 20, SWEEP = 40;
const oldPath = process.argv[2], old = oldPath ? createRequire(import.meta.url)(resolve(oldPath)).SGStrip : null;
sharp.concurrency(1);

// ---------------------------------------------------------------- Pictures

const PLAIN = { white: [255, 255, 255], light: [246, 242, 233], dark: [18, 20, 23] };

/** Soft blobs of light and dark, stripes and grain, so it has edges of every kind, as a photo has. */
function photo(width, height) {
  const data = new Uint8ClampedArray(width * height * 4), r = Math.random;
  const waves = Array.from({ length: 9 }, (_, i) => ({ x: (r() - 0.5) * 0.02 * 1.7 ** i, y: (r() - 0.5) * 0.02 * 1.7 ** i, p: r() * 6, c: [r(), r(), r()].map(v => (v * 130) / (1 + i * 0.3)) }));
  for (let y = 0, i = 0; y < height; y++) for (let x = 0; x < width; x++, i += 4) {
    const grain = (r() - 0.5) * 50;
    let a = 120 + grain, b = 115 + grain, c = 110 + grain;
    for (const w of waves) { const s = Math.sin(x * w.x + y * w.y + w.p); a += s * w.c[0]; b += s * w.c[1]; c += s * w.c[2]; }
    data[i] = a; data[i + 1] = b; data[i + 2] = c; data[i + 3] = 255;
  }
  return { width, height, data };
}

const photos = new Map();
function card(kind, width, height) {
  if (kind !== 'photo') {
    const data = new Uint8ClampedArray(width * height * 4), [r, g, b] = PLAIN[kind];
    new Uint32Array(data.buffer).fill((255 << 24) | (b << 16) | (g << 8) | r);
    return { width, height, data };
  }
  const key = `${width}x${height}`, list = photos.get(key) ?? [];
  if (list.length < 2) { list.push(photo(width, height)); photos.set(key, list); }
  const p = list[randomInt(list.length)];
  return { ...p, data: p.data.slice() };
}

function put(on, strip, left, top) {
  for (let y = 0; y < strip.height; y++) on.data.set(strip.data.subarray(y * strip.width * 4, (y + 1) * strip.width * 4), ((y + top) * on.width + left) * 4);
  return on;
}

const toSharp = p => sharp(Buffer.from(p.data.buffer, p.data.byteOffset, p.data.length), { raw: { width: p.width, height: p.height, channels: 4 }, limitInputPixels: false });
async function toPicture(pipeline) {
  const { data, info } = await pipeline.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { width: info.width, height: info.height, data: new Uint8ClampedArray(data.buffer, data.byteOffset, data.length) };
}
const jpeg = async (p, quality) => toPicture(sharp(await toSharp(p).removeAlpha().jpeg({ quality }).toBuffer()));
const webp = async (p, quality) => toPicture(sharp(await toSharp(p).webp({ quality }).toBuffer()));
const smaller = (p, width) => toPicture(toSharp(p).resize(width));

/** The picture seen at another size, in a window with a border and a bar. */
async function screenshot(p) {
  const small = await smaller(p, randomInt(900, 1500)), dark = Math.random() < 0.5;
  return put(card(dark ? 'dark' : 'white', small.width + 140, small.height + 190), small, randomInt(3, 120), randomInt(3, 180));
}

const DAMAGE = {
  'JPEG 90': p => jpeg(p, 90), 'JPEG 70': p => jpeg(p, 70), 'JPEG 50': p => jpeg(p, 50), 'WebP 75': p => webp(p, 75),
  '1600 wide': p => smaller(p, 1600), '1280 wide': p => smaller(p, 1280), '800 wide': p => smaller(p, 800),
  '800 wide, JPEG 50': async p => jpeg(await smaller(p, 800), 50),
  'screenshot': screenshot, 'screenshot, JPEG 70': async p => jpeg(await screenshot(p), 70),
};

// ---------------------------------------------------------------- One try

const NEW = {
  draw: (bytes, width) => drawStrip(bytes, { width, aspect: [4, 6, 8][randomInt(3)] }),
  read: p => readStrip(p).bytes ?? null,
};
const OLD = {
  draw(bytes, width) {
    const { C } = old.encodeGrid(bytes, { cell: 1, quiet: 2 }), { image } = old.encodeGrid(bytes, { cell: Math.floor(width / (C + 4)), quiet: 2 });
    return { width: image.w, height: image.h, data: image.data };
  },
  read(p) { try { return old.decodeGrid({ w: p.width, h: p.height, data: p.data })?.payload ?? null; } catch { return null; } },
};

/** 'read', 'missed' or 'wrong'. */
function judge(bytes, answer) { return !answer ? 'missed' : Buffer.compare(bytes, answer) ? 'wrong' : 'read'; }

const JOBS = {
  perfect({ which, size, kind }) {
    const it = which === 'old' ? OLD : NEW, bytes = new Uint8Array(randomBytes(size));
    const strip = it.draw(bytes, randomInt(500, 700)), extra = 80;
    return judge(bytes, it.read(put(card(kind, 800, 400), strip, randomInt(extra), randomInt(extra))));
  },
  /** A card of 2,000 x 900 pixels, with a strip of at most 1,600 pixels. */
  async damage({ which, size, kind, name }) {
    const it = which === 'old' ? OLD : NEW, bytes = new Uint8Array(randomBytes(size)), strip = it.draw(bytes, 1600);
    const whole = put(card(kind, 2000, 900), strip, randomInt(2000 - strip.width), randomInt(900 - strip.height));
    return judge(bytes, it.read(await DAMAGE[name](whole)));
  },
  /** A strip that ends up this wide, border included, and is then squeezed as JPEG. */
  async sweep({ size, kind, wide, quality }) {
    const bytes = new Uint8Array(randomBytes(size)), strip = drawStrip(bytes, { width: 1500, aspect: 4 });
    const whole = put(card(kind, 1600, 560), strip, randomInt(1600 - strip.width), randomInt(560 - strip.height));
    return judge(bytes, NEW.read(await jpeg(await smaller(whole, Math.round((1600 * wide) / strip.width)), quality)));
  },
  /** A third of the strip is painted over: left, middle, right, top or bottom, in a colour of the strip or with noise. */
  covered({ size }) {
    const bytes = new Uint8Array(randomBytes(size)), strip = drawStrip(bytes, { cell: 6 }), { width: w, height: h } = strip;
    const third = [[0, 0, w / 3, h], [w / 3, 0, w / 3, h], [(w * 2) / 3, 0, w / 3, h], [0, 0, w, h / 3], [0, (h * 2) / 3, w, h / 3]][randomInt(5)].map(Math.ceil);
    const kind = SURROUNDINGS[randomInt(4)], p = put(card('light', w + 80, h + 80), strip, 40, 40);
    put(p, crop(card(kind, 800, 400), Math.min(third[2], w - third[0]), Math.min(third[3], h - third[1])), 40 + third[0], 40 + third[1]);
    return judge(bytes, NEW.read(p));
  },
  /** This part of the data cells is painted again in a random one of the four colours. Up to 32 wrong bytes in a block are repaired. */
  repainted({ size, part }) {
    const bytes = new Uint8Array(randomBytes(size)), strip = drawStrip(bytes, { cell: 4 }), { cell, columns, rows } = strip, any = drawStrip(new Uint8Array(randomBytes(size)), { cell: 4 });
    for (let c = 10; c < columns - 6; c++) for (let r = 2; r < rows + 2; r++) {
      if (Math.random() < part) put(strip, crop(any, cell, cell, (10 + randomInt(columns - 16)) * cell, (2 + randomInt(rows)) * cell), c * cell, r * cell);
    }
    return judge(bytes, NEW.read(strip));
  },
  /** Four random colours that drawStrip accepts, on a card that ends up 800 pixels wide as JPEG 70. */
  async colours({ size }) {
    const bytes = new Uint8Array(randomBytes(size)), any = () => '#' + randomBytes(3).toString('hex');
    let strip = null;
    while (!strip) try { strip = drawStrip(bytes, { width: 1600, colours: [any(), any(), any(), any()] }); } catch (e) { if (!(e instanceof RangeError)) throw e; }
    return judge(bytes, NEW.read(await jpeg(await smaller(put(card('dark', 2000, 900), strip, 200, 100), 800), 70)));
  },
  /** Lengths from 1 to 4,400, in shapes from square to 20 times as wide as high. */
  lengths({ from }) {
    const bytes = new Uint8Array(randomBytes(from + randomInt(100)));
    return judge(bytes, NEW.read(drawStrip(bytes, { cell: 3, aspect: 1 + randomInt(20) })));
  },
  empty() { return readStrip(photo(1200, 800)).status === 'none' ? 'read' : 'wrong'; },
};
const crop = (p, width, height, left = 0, top = 0) => {
  const data = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y++) data.set(p.data.subarray(((y + top) * p.width + left) * 4, ((y + top) * p.width + left + width) * 4), y * width * 4);
  return { width, height, data };
};

// ---------------------------------------------------------------- The processes

async function worker() {
  process.on('disconnect', () => process.exit(1));      // when the main process is stopped, so is this one
  process.on('message', async job => {
    if (!job) process.exit(0);
    const count = { read: 0, missed: 0, wrong: 0 };
    for (let i = 0; i < job.tries; i++) count[await JOBS[job.job](job)]++;
    process.send({ id: job.id, count });
  });
  process.send({ ready: true });
}

/** Shares the jobs, in pieces of at most 50 tries. Gives each job its total. */
function runAll(jobs) {
  const pieces = jobs.flatMap((job, id) => { job.count = { read: 0, missed: 0, wrong: 0 }; const list = []; for (let n = job.tries; n > 0; n -= 50) list.push({ ...job, id, tries: Math.min(50, n) }); return list; });
  return Promise.all(Array.from({ length: Math.min(4, availableParallelism()) }, () => new Promise((done, fail) => {
    const child = fork(new URL(import.meta.url), process.argv.slice(2), { env: { ...process.env, STRIP_WORKER: '1' } });
    child.on('message', m => { if (m.count) for (const k in m.count) jobs[m.id].count[k] += m.count[k]; child.send(pieces.shift() ?? null); });
    child.on('exit', code => (code ? fail(new Error(`a process ended with ${code}`)) : done()));
  })));
}

const table = (head, rows) => console.log([head, head.map(() => '---'), ...rows].map(r => `| ${r.join(' | ')} |`).join('\n') + '\n');
const add = list => list.reduce((s, j) => ({ read: s.read + j.count.read, missed: s.missed + j.count.missed, wrong: s.wrong + j.count.wrong }), { read: 0, missed: 0, wrong: 0 });
const show = c => `${c.read} of ${c.read + c.missed + c.wrong}` + (c.wrong ? `, ${c.wrong} WRONG` : '');

/** Strange pictures: each must end, without a crash, and quickly. */
function strange() {
  const px = (width, height, fillIt = () => {}) => { const data = new Uint8ClampedArray(width * height * 4).fill(255); fillIt(data); return { width, height, data }; };
  const marks = d => {        // rows of marks with nothing between them, 1600 pixels wide
    for (let i = 0; i < d.length; i += 4) {
      const x = ((i / 4) % 1600 >> 1) % 20, y = Math.floor(i / 6400) % 40;
      if (y > 3 && [0, 1, 2, 4, 6, 11, 13, 15, 16, 17].includes(x)) d[i] = d[i + 1] = d[i + 2] = 0;
    }
  };
  const many = () => {        // 300 real strips that cannot be read, so the reader has to try every pair
    const p = card('light', 4000, 4000), s = drawStrip(new Uint8Array(60), { cell: 3 });
    put(s, card('photo', 60, s.height - 12), 50, 6);
    for (let i = 0; i < 300; i++) put(p, s, 10 + (i % 15) * 250, 10 + Math.floor(i / 15) * 90);
    return p;
  };
  const cases = {
    'nothing': null, 'no data': { width: 5, height: 5 }, 'data too short': { width: 50, height: 50, data: new Uint8ClampedArray(9) }, 'size is not a number': { width: NaN, height: 2, data: new Uint8Array(0) },
    '1 x 1': px(1, 1), '1 x 60,000': px(1, 60000), '60,000 x 1': px(60000, 1), 'all see-through': px(900, 900, d => d.fill(0)),
    'only look-alike marks, 1600 x 1200': px(1600, 1200, marks), '300 damaged strips, 4000 x 4000': many(), 'white, 49 million pixels': px(7000, 7000), 'noise, 49 million pixels': px(7000, 7000, d => { let s = 9; for (let i = 0; i < d.length; i++) { s = (Math.imul(s, 1103515245) + 12345) | 0; d[i] = i % 4 === 3 ? 255 : (s >>> 16) & 255; } }),
    '51 million pixels': { width: 51_000_000, height: 1, data: new Uint8ClampedArray(0) },
  };
  return Object.entries(cases).map(([name, p]) => { const t = performance.now(), r = readStrip(p), ms = performance.now() - t; return { name, status: r.status + (r.reason ? `: ${r.reason}` : ''), ms: Math.round(ms), ok: !r.bytes && ms < LIMITS.milliseconds + 500 }; });
}

/** The same code with another version number draws a strip. This reader must say "newer", and give no bytes. */
async function laterVersion() {
  const code = readFileSync(new URL('./strip.mjs', import.meta.url), 'utf8').replace('const VERSION = 1;', 'const VERSION = 2;');
  const next = await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));
  const answer = readStrip(next.drawStrip(new Uint8Array(90)));
  return answer.status === 'newer' && answer.version === 2 && !answer.bytes;
}

async function main() {
  const began = Date.now(), whichs = old ? ['new', 'old'] : ['new'], jobs = [];
  const need = (list, all) => { for (const j of list) j.need = all; jobs.push(...list); return list; };
  const cross = (...lists) => lists.reduce((sum, list) => sum.flatMap(a => list.map(b => ({ ...a, ...b }))), [{}]);
  const sizes = SIZES.map(size => ({ size })), kinds = SURROUNDINGS.map(kind => ({ kind }));
  const perfect = whichs.map(which => need(cross([{ job: 'perfect', which, tries: which === 'new' ? PERFECT : PERFECT_OLD }], sizes, kinds), which === 'new'));
  const damage = whichs.map(which => need(cross([{ job: 'damage', which, tries: DAMAGED / 4 }], sizes, kinds, Object.keys(DAMAGE).map(name => ({ name }))), which === 'new'));
  const widths = [120, 140, 160, 180, 210, 240, 280];
  const sweep = [70, 50].map(quality => need(cross([{ job: 'sweep', quality, tries: SWEEP / 4 }], sizes, kinds, widths.map(wide => ({ wide }))), false));
  const covered = need(cross([{ job: 'covered', tries: 300 }], sizes), false), parts = [0.02, 0.05, 0.1, 0.2, 0.4],
    repainted = need(cross([{ job: 'repainted', tries: 200 }], sizes, parts.map(part => ({ part }))), false), colours = need(cross([{ job: 'colours', tries: 20 }], sizes), true),
    lengths = need(Array.from({ length: 44 }, (_, i) => ({ job: 'lengths', from: 1 + i * 100, tries: 4 })), true), empty = need([{ job: 'empty', tries: 100 }], true);
  await runAll(jobs);

  console.log('PERFECT COPY\n');
  table(['Bytes', ...whichs.flatMap(w => SURROUNDINGS.map(k => `${w}, ${k}`))], SIZES.map(size => [size, ...perfect.flatMap(list => SURROUNDINGS.map(kind => show(add(list.filter(j => j.size === size && j.kind === kind)))))]));
  console.log('DAMAGE: a strip of at most 1,600 pixels on a card of 2,000, all four surroundings together\n');
  table(['What happened', ...whichs.flatMap(w => SIZES.map(s => `${w}, ${s}`))], Object.keys(DAMAGE).map(name => [name, ...damage.flatMap(list => SIZES.map(size => show(add(list.filter(j => j.size === size && j.name === name)))))]));
  for (const list of sweep) {
    console.log(`HOW SMALL: the width of the strip after shrinking, then JPEG ${list[0].quality}\n`);
    table(['Bytes', ...widths], SIZES.map(size => [size, ...widths.map(wide => show(add(list.filter(j => j.size === size && j.wide === wide))))]));
  }
  console.log('A THIRD COVERED (missed is right here)\n');
  table(['Bytes', 'refused', 'read, and right', 'WRONG'], covered.map(j => [j.size, j.count.missed, j.count.read, j.count.wrong]));
  console.log('PART OF THE CELLS PAINTED AGAIN IN ANOTHER COLOUR\n');
  table(['Bytes', ...parts.map(p => `${p * 100}%`)], SIZES.map(size => [size, ...parts.map(part => show(add(repainted.filter(j => j.size === size && j.part === part))))]));
  console.log(`RANDOM COLOURS, 800 wide, JPEG 70: ${show(add(colours))}\n\nLENGTHS from 1 to 4,400, any shape: ${show(add(lengths))}\n`);
  const later = await laterVersion();
  console.log(`A STRIP OF VERSION 2: "newer" ${later ? 'yes' : 'NO'}\n`);
  console.log(`NO STRIP, 1200 x 800 noisy pictures: "none" ${show(empty[0].count)}\n\nSTRANGE PICTURES\n`);
  const odd = strange();
  table(['Picture', 'Answer', 'ms'], odd.map(o => [o.name, o.status, o.ms]));
  const bad = jobs.filter(j => j.which !== 'old' && (j.count.wrong || (j.need && j.count.missed))).length + odd.filter(o => !o.ok).length + (later ? 0 : 1);
  console.log(`${bad ? `FAILED: ${bad} lines` : 'ALL PASSED'}, ${Math.round((Date.now() - began) / 1000)} seconds`);
  process.exitCode = bad ? 1 : 0;
}

await (process.env.STRIP_WORKER ? worker() : main());
