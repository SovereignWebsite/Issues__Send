import { current, usesAvailable, stateKey, apply, disable, defaults, selectServices } from './switch.mjs'
import { run, Notice } from './samples.mjs'

const $ = id => document.getElementById(id)
const controls = $('controls').elements
const actions = [...document.querySelectorAll('[data-action]')]
let pending
function fill(options) {
  for (const [key, value] of Object.entries(options)) {
    const field = controls.namedItem(key)
    if (field.type === 'checkbox') field.checked = value
    else field.value = key === 'clock' ? value / 3600000 : value
  }
}
function read() {
  const options = {}
  for (const key of Object.keys(defaults)) {
    const field = controls.namedItem(key)
    options[key] = field.type === 'checkbox' ? field.checked :
      field.type === 'number' ? (field.value === '' ? null : field.valueAsNumber) : field.value
  }
  options.clock *= 3600000
  return options
}
function count() {
  if (current()) $('count').textContent = 'Send uses left · ' + (usesAvailable() ?? 'Unlimited')
}
function busy(value) {
  for (const button of actions) button.disabled = value
}
async function sample(kind, id) {
  const task = pending = new AbortController()
  busy(true)
  $('open').hidden = true
  $('result').textContent = id ? 'Opening sample…' : 'Preparing sample…'
  try {
    const version = current().version
    const result = await navigator.locks.request(stateKey, { signal: task.signal }, () => {
      if (current()?.version !== version) throw new DOMException('Changed', 'AbortError')
      return run(selectServices(), kind, task.signal, id)
    })
    if (task.signal.aborted || current()?.version !== version) return
    if (id) $('result').textContent = result
    else {
      $('result').textContent = kind === 'vault' ? 'Local vault ready.' :
        kind === 'drive' && current().options.dropOnce ? 'Drive upload resumed and completed.' : 'Sample ready.'
      $('open').href = '#' + kind + '/' + result
      $('open').hidden = false
    }
  } catch (e) {
    if (task.signal.aborted || e.name === 'AbortError') return
    $('result').textContent = e instanceof Notice ? e.message :
      current()?.options.offline && kind !== 'drive' ? 'Send is unreachable. Clear this setting in Admin.' :
      'Could not finish. Check browser storage and simulation settings.'
  } finally {
    if (task === pending) { busy(false); count() }
  }
}

function show(message = '') {
  pending?.abort()
  busy(false)
  const active = current()
  const hash = location.hash
  const link = /^#(send|drive|vault)\/([a-zA-Z0-9_-]{4,80})$/.exec(hash)
  const admin = hash === '#admin'
  const invite = Boolean(link || hash === '#simulate')
  $('section').textContent = admin ? 'Admin' : 'Settings'
  for (const a of document.querySelectorAll('nav a')) {
    if (a.hash === (admin ? '#admin' : '#settings')) a.setAttribute('aria-current', 'page')
    else a.removeAttribute('aria-current')
  }
  $('result').textContent = message
  $('open').hidden = true
  $('mode').textContent = active ? 'Simulation on · This browser only' : 'Simulation off'
  document.querySelector('header').classList.toggle('active', !!active)
  $('start').hidden = !!active
  $('demo').hidden = $('off').hidden = !active
  $('cancel').hidden = !invite
  $('invite').textContent = invite ? 'This link asks to turn on simulation. Continue?' : 'Turn on simulation?'
  $('options').open = admin
  if (active) {
    count()
    fill(active.options)
    if (link) sample(link[1], link[2])
  }
}
function save(options, message) {
  try {
    apply(options)
    $('warning').textContent = ''
    show(message)
    window.scrollTo(0, 0)
    $('off').focus()
  } catch { $('warning').textContent = 'Could not save. Check local storage space.' }
}

if (!['localhost', '127.0.0.1', '[::1]'].includes(location.hostname) || !navigator.locks) {
  $('warning').textContent = 'Use the local preview server in a browser with Web Locks.'
} else {
  try {
    show()
    $('on').disabled = false
    $('on').onclick = () => save(defaults, 'Choose a sample action.')
    $('off').onclick = () => {
      disable()
      history.replaceState(null, '', '#settings')
      show()
      $('on').focus()
    }
    $('controls').onsubmit = event => {
      event.preventDefault()
      save(read(), 'Settings applied.')
    }
    $('defaults').onclick = () => save(defaults, 'Defaults restored.')
    for (const button of actions) button.onclick = () => sample(button.dataset.action)
    addEventListener('hashchange', () => show())
    addEventListener('storage', e => {
      if (e.key === stateKey || e.key === null) show('Settings changed in another tab.')
      else if (e.key.endsWith('.remaining')) count()
    })
    addEventListener('pageshow', e => { if (e.persisted) show() })
  } catch { $('warning').textContent = 'Preview unavailable. Check local storage for this browser.' }
}
