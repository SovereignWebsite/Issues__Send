/**
 * send-passphrase: a passphrase field, a switch to turn it off, and suggested words.
 *
 * In:   off (attribute)      start with the switch off
 *       count (attribute)    how many words to suggest, 6 if not given
 *       words (property)     the list to pick from; with no list, nothing is suggested
 *       on (property)        true or false
 *       value (property)     the passphrase; '' while the switch is off
 *       slots                switch, label, suggest, hint, hint-suggested, hint-off: every word a person reads
 * Out:  send-passphrase:changed   { on, filled, suggested }, when the person or a suggestion changes it.
 *                                 It never carries the passphrase. The page reads .value when it needs it.
 *
 * @module send-passphrase
 * @version 0.1.0
 */
import { SgComponent } from '../../../../base/v1/v1.0/v1.0.0/sg-component.js'

export const EVENTS = Object.freeze({ CHANGED: 'send-passphrase:changed' })

export class SendPassphrase extends SgComponent {
    static jsUrl = import.meta.url

    constructor() {
        super()
        this._on        = null
        this._text      = ''
        this._suggested = false
        this._words     = []
        for (const name of ['words', 'on', 'value']) this._takeEarly(name)
    }

    get words()     { return [...this._words] }
    set words(list) { this._words = [...new Set(list)].filter(word => typeof word === 'string' && word.trim()); this._start() }

    get on()        { return this._on ?? !this.hasAttribute('off') }
    set on(value)   { this._on = Boolean(value); this._start() }

    get value()     { return this.on ? this._text : '' }
    set value(text) { this._text = String(text ?? ''); this._suggested = false; this._show() }

    bindElements() {
        this._switch = this.$('#on')
        this._field  = this.$('#field')
        this._input  = this.$('#words')
        this._button = this.$('#suggest')
    }

    setupEventListeners() {
        this.addTrackedListener(this._switch, 'change', this._onSwitch)
        this.addTrackedListener(this._input,  'input',  this._onType)
        this.addTrackedListener(this._button, 'click',  this._onSuggest)
    }

    onReady() { this._start() }

    _onSwitch() {
        this._on = this._switch.checked
        if (!this._start()) this._tell()
    }

    _onType() {
        this._text      = this._input.value.replace(/\s*\n\s*/g, ' ')
        this._suggested = false
        this._show()
        this._tell()
    }

    _onSuggest() {
        this._text      = this._pick()
        this._suggested = true
        this._show()
        this._tell()
    }

    // An empty field that is switched on gets a suggestion, if there is a list. Says whether it did.
    _start() {
        const suggest = this.isReady && this.on && !this._text && this._words.length > 1
        if (suggest) this._onSuggest()
        else this._show()
        return suggest
    }

    _show() {
        if (!this.isReady) return
        this._switch.checked = this.on
        this._field.hidden   = !this.on
        this._button.hidden  = this._words.length < 2
        if (this._input.value !== this._text) this._input.value = this._text
        const now = !this.on ? 'off' : this._suggested ? 'suggested' : 'typed'
        for (const note of this.$$('[data-when]')) note.hidden = note.dataset.when !== now
    }

    _tell() {
        this.emit(EVENTS.CHANGED, { on: this.on, filled: this.value.trim() !== '', suggested: this.on && this._suggested })
    }

    // The browser's own random numbers. A number past the last full round is thrown away, so each word is equally likely.
    _pick() {
        const count  = Number(this.getAttribute('count')) || 6
        const size   = this._words.length
        const limit  = Math.floor(2 ** 32 / size) * size
        const picked = []
        while (picked.length < count) {
            const number = crypto.getRandomValues(new Uint32Array(1))[0]
            if (number < limit) picked.push(this._words[number % size])
        }
        return picked.join(' ')
    }

    // A page may set a property before this file has loaded. Take it over, or it would hide ours.
    _takeEarly(name) {
        if (!Object.hasOwn(this, name)) return
        const value = this[name]
        delete this[name]
        this[name] = value
    }
}

if (!customElements.get('send-passphrase')) customElements.define('send-passphrase', SendPassphrase)
