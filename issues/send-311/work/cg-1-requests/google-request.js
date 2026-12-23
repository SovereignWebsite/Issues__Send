// Live transport only. Never record arguments or responses.
// Keep the browser's original fetch for Google, outside the Send bridge.
const network = globalThis.fetch.bind(globalThis)

export function google(operation, ...args) {
    if (operation === 'open') return globalThis.open(...args)
    if (operation === 'fetch') return network(...args)
    throw new TypeError('Unknown Google operation')
}

