/** An answer of a model becomes a text of the person. `plain` and `letter` are from the first version of cl-1.send.openrouter (0006-chat-to-send.patch), with small changes. */

/** What /take/ of Send does not take in a text, and what nobody sees: control characters, but not the tab and the end of a line. */
const clean = text => text.replace(/\r\n?/g, '\n').replace(/[\0-\x08\x0b\x0c\x0e-\x1f\x7f-\x9f]/g, '')
/** A model writes signs for bold words, headings and lists. In a letter they are in the way. */
export const plain = text => clean(text).replace(/^#{1,6}[ \t]+/gm, '').replace(/\*\*([^*\n]+)\*\*/g, '$1').replace(/^[ \t]*\*[ \t]+/gm, '- ').replace(/`([^`\n]+)`/g, '$1').trim()
/** The whole letter, as it stands in the file. */
export const letter = ({ to = '', text, from = '' }) => [to.trim() && `${to.trim()},`, text.trim(), from.trim()].filter(Boolean).join('\n\n')
/** The file that goes to Send. Its name says nothing about what is in it: Send gives it a name of its own as well. */
export const asFile = text => new File([clean(text)], 'text.txt', { type: 'text/plain' })
