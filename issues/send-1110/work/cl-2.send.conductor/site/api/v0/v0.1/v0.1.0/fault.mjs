/* fault.mjs: what can go wrong, each with a fixed code. The message is the code and one word of ours, and never the words of the person or the key. Apache 2.0. */
export const CODES = ['ESIGNEDOUT', 'ELIMIT', 'EBALANCE', 'EBLOCKED', 'ECANNOT', 'EBUSY', 'EOFFLINE', 'EDAMAGED', 'ETOOLARGE', 'EABORT']
export class MakeFault extends Error {
    /** why: one word for the maker of a page. */
    constructor(code, why = '') { super(`pollinations: ${code}${why ? ` (${why})` : ''}`); this.name = 'MakeFault'; this.code = code; this.why = why }
}
