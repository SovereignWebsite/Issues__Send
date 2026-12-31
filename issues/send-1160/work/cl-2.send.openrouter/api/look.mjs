/* look.mjs: does a text look like a key, a password or a secret? Before a question leaves the browser (cl-1.security.semgrep, 30 December 2026).
 * It is a help and no wall: a password that is an ordinary word is not seen. So the line above the box says it too. */
const KINDS = [
    ['key', /-----BEGIN [A-Z ]+-----/], ['key', /\b(?:sk|pk|rk|sess)[-_][\w-]{12,}/], ['key', /\b(?:gh[pousr]_|github_pat_|glpat-|xox[abeprs]-|AKIA|ASIA|AIza|ya29\.|hf_|npm_|pypi-)[\w-]{10,}/], ['key', /\beyJ[\w-]{8,}\.[\w-]{8,}/], ['key', /\bBearer\s+[\w.~+/-]{12,}/i],
    ['link', /https?:\/\/\S*#\S{8,}/], ['link', /https?:\/\/[^\s/]*:[^\s/]*@/], ['link', /[?&](?:token|key|secret|password|sig|code)=[^\s&]{6,}/i],
    ['words', /\b[a-z]{3,}(?:-[a-z]{3,})+-\d{3,}\b/], ['words', /\b[a-z]{3,}(?:-[a-z]{3,}){3,}\b/],
    ['password', /\b(?:password|passphrase|passwort|palavra-passe|senha|pin|code|c[oó]digo|secret|segredo|token|key|chave)\b[^\S\n]*(?:is|[ée]|:|=)[^\S\n]*["'“]?(?=\S*(?:\d|[^\p{L}\p{N}\s'’-]\S*[\p{L}\p{N}]))(?!["'“”]?\s)\S{4,}/iu],
]
/** One long run of signs with letters and digits mixed, as keys are: not a word, not an address of ours, not a number. */
const random = t => t.split(/[\s"'“”()<>,;]+/).some(w => { w = w.replace(/[.:!?]+$/, ''); if (/^https?:\/\/[\w./-]+$/.test(w) && !/[A-Za-z0-9]{24,}/.test(w)) return false; return /[A-Za-z0-9+/_=-]{20,}/.test(w) && /\d/.test(w) && /[A-Za-z]/.test(w) || /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s])\S{8,}$/.test(w) })
/** 'key', 'link', 'words', 'password', or null. */
export const look = text => { const t = String(text).normalize('NFKC').replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u2064\uFEFF\u00AD]/g, ''); return KINDS.find(([, r]) => r.test(t))?.[0] ?? (random(t) ? 'key' : null) }
