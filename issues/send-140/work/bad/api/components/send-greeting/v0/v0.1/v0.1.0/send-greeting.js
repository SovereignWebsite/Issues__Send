/**
 * send-greeting: the bad case for check_components.py. It breaks three rules on purpose. Do not copy it.
 *
 * In:   nothing
 * Out:  send-greeting:changed   { value }
 *
 * @module send-greeting
 * @version 0.1.0
 */
import { SgComponent } from '../../../../base/v1/v1.0/v1.0.0/sg-component.js'

export const EVENTS = Object.freeze({ CHANGED: 'send-greeting:changed' })

export class SendGreeting extends SgComponent {
    static jsUrl = import.meta.url

    onReady() {
        const other = document.querySelector('send-passphrase')
        this.emit(EVENTS.CHANGED, { value: other.value })
    }
}

if (!customElements.get('send-greeting')) customElements.define('send-greeting', SendGreeting)
