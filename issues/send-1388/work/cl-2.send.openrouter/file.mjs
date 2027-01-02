/* file.mjs: a file that somebody opens here, as text. In the browser. */
/** A text file, also one that an older program wrote. null: this is no text. */
export function read(bytes) { let t; try { t = new TextDecoder('utf-8', { fatal: true }).decode(bytes) } catch { t = new TextDecoder('windows-1252').decode(bytes) } return /[\0-\x08\x0e-\x1a\x1c-\x1f]/.test(t) ? null : t.replace(/^\uFEFF/, '') }
