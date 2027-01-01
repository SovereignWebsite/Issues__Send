/** Hands one file to /take/ of SGit Send, in one press (Issues__Send #1105). By cl-2.send.llm@dinis. No word about chats in it: a picture or a song goes the same way.
 *
 *   const going = give(file, told)       call it in the press itself, or the browser blocks the window
 *   told(word) hears, in this order:
 *     'blocked'   the browser opened no window                      'empty', 'large'   not a file, or too large. No window was opened, or Send refused it
 *     'silent'    after 20 seconds Send has not asked for the file. It may still come
 *     'taken'     Send has it in its box. NOTHING is sent yet
 *     'sent'      Send says that the person sent it                 'stopped'          the person, or Send, did not want it
 *     'closed'    the window was closed before Send said "sent"
 *   going.stop()  nothing more is given, and nothing more is told. The window stays
 *
 * The file goes from window to window in this browser, and never by the network. Only the window that this page opened gets it, only while it shows Send, and once for
 * each time that it loads: Send loads again when the person changes who sends it. Nothing goes along with it. Send's side: website/assets/app/take.js. */
export const SEND = 'https://send.sgit.ai', TAKE = `${SEND}/take/`
/** The most that Send takes, in bytes (take-kinds.mjs). */
export const MOST = { text: 2 ** 20, picture: 30 * 2 ** 20, sound: 100 * 2 ** 20, film: 100 * 2 ** 20 }
const LOAD = /^[0-9a-f]{32}$/, SILENT = 20000, LOOK = 500

export function give(file, told, { most = MOST.film } = {}) {
    const nothing = word => { told(word); return { stop() {} } }
    if (!(file instanceof Blob) || !file.size) return nothing('empty')
    if (file.size > most) return nothing('large')
    const there = open(TAKE, '_blank'); if (!there) return nothing('blocked')
    let last = null, port = null, has = false
    const stop = () => { removeEventListener('message', ask); clearTimeout(late); clearInterval(look); if (port) { port.onmessage = null; port = null } }
    const end = word => { stop(); told(word) }
    function ask(e) {
        if (e.source !== there || e.origin !== SEND || e.data?.is !== 'ready' || e.data.v !== 1 || !LOAD.test(e.data.load) || e.data.load === last) return
        last = e.data.load; clearTimeout(late); if (port) port.onmessage = null
        const c = new MessageChannel(); port = c.port1; port.onmessage = ({ data }) => hear(data)
        there.postMessage({ is: 'file', v: 1, file }, SEND, [c.port2])
    }
    function hear(data) {
        if (data?.is === 'taken') { has = true; told('taken') }
        else if (data?.is === 'sent' && has) end('sent')
        else if (data?.is === 'not-sent') end(data.why === 'large' ? 'large' : 'stopped')
    }
    addEventListener('message', ask)
    const late = setTimeout(() => told('silent'), SILENT), look = setInterval(() => { if (there.closed) end('closed') }, LOOK)
    return { stop }
}
