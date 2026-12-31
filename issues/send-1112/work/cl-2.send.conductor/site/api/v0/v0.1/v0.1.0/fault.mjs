/* fault.mjs: what can go wrong with a place, each with a fixed code. The message is the code and one word of ours, and never a name, a file or a token. Apache 2.0. */
export const CODES = ['ENOTFOUND', 'ECHANGED', 'ESIGNEDOUT', 'EOFFLINE', 'EROOM', 'ETOOLARGE', 'ECANNOT', 'EABORT', 'EBUSY', 'EDAMAGED']
export class PlaceFault extends Error {
    /** why: one word for the maker of a page. retryAfter: seconds, with EBUSY. */
    constructor(code, why = '', retryAfter) { super(`dropbox: ${code}${why ? ` (${why})` : ''}`); this.name = 'PlaceFault'; this.code = code; this.why = why; if (retryAfter !== undefined) this.retryAfter = retryAfter }
}
