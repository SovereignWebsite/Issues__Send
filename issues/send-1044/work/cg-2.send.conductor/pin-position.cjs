// node pin-position.cjs path/to/index.html [--reserve]
// Use the reviewed #1300 drawing offline. Requires Playwright and Chromium.
const assert = require('node:assert/strict')
const {pathToFileURL} = require('node:url')

function verify(before, after, tap, destination) {
  assert.equal(before.hit, 'link', 'initial target at ' + JSON.stringify(tap))
  assert.equal(after.hit, 'link', 'target after expiry at ' + JSON.stringify(tap))
  assert.equal(destination, 'link', 'tap must reach the pinned link')
}

async function run() {
  const {chromium} = require('playwright')
  const browser = await chromium.launch()
  const failures = []
  try {
    for (const [width, height] of [[390, 664], [1280, 800]]) {
      for (const pt of [true, false]) {
        const page = await browser.newPage({offline: true, hasTouch: true, viewport: {width, height}})
        const action = name => page.locator('[data-a="' + name + '"]')
        const sample = point => page.evaluate(({x,y}) => ({
          hit: document.elementFromPoint(x,y)?.closest('button')?.dataset.a,
          top: document.querySelector('[data-a="link"]')?.getBoundingClientRect().top,
          scroll: window.scrollY
        }), point)
        try {
          await page.goto(pathToFileURL(process.argv[2]).href)
          if (process.argv.includes('--reserve')) {
            await page.addStyleTag({content: '.ticket > p:not(.k) { min-height: 2lh }'})
          }
          if (pt) await action('lang').tap()
          await action('list').tap()
          await action('pin').tap()
          await page.evaluate(() => document.fonts.ready.then(() => window.scrollTo(0,0)))
          const rect = await action('link').boundingBox()
          const tap = pt && width === 390 ? {x: 195, y: 314} :
            {x: Math.floor(rect.x + rect.width/2), y: Math.floor(rect.y + rect.height - 9)}
          const before = await sample(tap)
          assert.equal(before.hit, 'link', 'Initial point misses link. Check font and viewport.')
          await action('time').tap()
          assert.equal(await page.evaluate(() => document.activeElement.tagName), 'H1')
          assert.equal(await action('altDraft').getAttribute('class'), 'primary')
          const after = await sample(tap)
          // Use viewport coordinates, never a second locator click on the link.
          await page.touchscreen.tap(tap.x,tap.y)
          const destination = await action('unpin').count() ? 'link' : 'other'
          console.log({width, pt, tap, before, after, destination})
          verify(before, after, tap, destination)
        } catch (err) {
          failures.push({width, pt, reason: err.message})
        } finally {
          await page.close()
        }
      }
    }
    assert.deepEqual(failures, [])
  } finally {
    await browser.close()
  }
}

if (process.argv.includes('--self-test')) {
  const point = {x:195, y:314}
  const link = {hit:'link'}
  verify(link, link, point, 'link')
  assert.throws(() => verify(link, {hit:'altDraft'}, point, 'other'), /target after expiry/)
  assert.throws(() => verify(link, link, point, 'other'), /must reach/)
  assert.throws(() => verify({hit:undefined}, link, point, 'link'), /initial target/)
  console.log('Four synthetic hit-test outcomes checked. No browser used.')
} else {
  run().catch(error => {console.error(error); process.exitCode = 1})
}
