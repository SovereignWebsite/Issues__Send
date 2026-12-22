/* blocks.js: the look (day, night, brand) and the menu, for the mock-ups and the pages of the blocks.
 * It keeps nothing. The choice travels in the address: ?theme=night&brand=marram */
const root = document.documentElement, asked = new URLSearchParams(location.search)
root.dataset.theme = asked.get('theme') === 'night' || (asked.get('theme') !== 'day' && matchMedia('(prefers-color-scheme: dark)').matches) ? 'night' : 'day'
if (asked.get('brand') === 'marram') root.dataset.brand = 'marram'

addEventListener('DOMContentLoaded', () => {
    const all = selector => [...document.querySelectorAll(selector)]
    function mark() {
        for (const b of all('[data-pick-theme]')) b.setAttribute('aria-pressed', b.dataset.pickTheme === root.dataset.theme)
        for (const b of all('[data-pick-brand]')) b.setAttribute('aria-pressed', b.dataset.pickBrand === (root.dataset.brand ?? 'send'))
        const query = `?theme=${root.dataset.theme}${root.dataset.brand ? `&brand=${root.dataset.brand}` : ''}`
        for (const a of all('a[href]')) if (/^[a-z.\/]+\.html/.test(a.getAttribute('href'))) a.setAttribute('href', a.getAttribute('href').replace(/(\.html)(\?[^#]*)?/, `$1${query}`))
        history.replaceState(null, '', query + location.hash)
    }
    document.addEventListener('click', event => {
        const b = event.target.closest('[data-pick-theme], [data-pick-brand], .send-top__open')
        if (!b) return
        if (b.dataset.pickTheme) root.dataset.theme = b.dataset.pickTheme
        else if (b.dataset.pickBrand === 'marram') root.dataset.brand = 'marram'
        else if (b.dataset.pickBrand) delete root.dataset.brand
        else menu(b, b.getAttribute('aria-expanded') !== 'true')
        mark()
    })
    function menu(b, open) { b.setAttribute('aria-expanded', open); document.getElementById(b.getAttribute('aria-controls')).hidden = !open }
    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return
        for (const b of all('.send-top__open[aria-expanded="true"]')) { menu(b, false); b.focus() }
    })
    mark()
})
