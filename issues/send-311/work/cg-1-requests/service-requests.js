// Live transport only. Never record arguments or responses.
const network = globalThis.fetch.bind(globalThis)

export function send(...args) {
    return network(...args)
}

// Both SendTransfers and the pinned vault library look up fetch at call time.
// Limit the bridge to Send routes, including servers mounted below a prefix.
// The library can also read a signed object URL directly from storage. That
// is not a Send endpoint. Any future offline mode must disable that path.
export function bridge(fetch, request) {
    return function (input, ...rest) {
        let path
        try {
            const url = input instanceof Request ? input.url : input
            path = new URL(url, globalThis.location?.href).pathname
        } catch {
            return fetch(input, ...rest)
        }
        const handle = /(?:^|\/)api\/(?:transfers|vault|presigned|info|health)(?:\/|$)/.test(path)
            ? request : fetch
        return handle(input, ...rest)
    }
}

const routed = bridge(network, send)

export function installSend() {
    if (globalThis.fetch !== routed) globalThis.fetch = routed
}
