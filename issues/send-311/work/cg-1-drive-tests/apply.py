"""Install the shared Drive simulation in a disposable Send website checkout."""
import hashlib
from pathlib import Path
import sys

here = Path(__file__).resolve().parent
tests = Path(sys.argv[1]).resolve() / 'tests'
shared = (tests / 'pretend-google.mjs').exists()
target = tests / ('pretend-google.mjs' if shared else 'test_google.mjs')
source = target.read_bytes()
expected = 'f994fc0f1c20a4b3bba071e55adfc5b22d6edeb10d8ab1dbf7b4b0d3b0c7eb63' if shared else '58f97145a810290508721961f8afa32cccbbdb3913c7741b119b97aee76b2e3f'
if hashlib.sha256(source).hexdigest() != expected:
    sys.exit('Unexpected Google fixture. Check the upstream changes before applying.')
modules = {tests / name: path.read_bytes() for name, path in {
    'drive-fixture.mjs': here / 'drive-fixture.mjs',
    'drive.mjs': here.parent / 'cg-1' / 'drive.mjs'
}.items()}
if any(path.exists() for path in modules):
    sys.exit('A target module already exists. Use a fresh checkout.')

text = source.decode().replace('g.sessions.delete(upload)', 'await fixture.cancel(u, upload)')
text = text.replace('import { createHash, randomBytes }', "import { driveFixture } from './drive-fixture.mjs'\nimport { randomBytes }")
text = text.replace('files: new Map(), sessions:', 'sessions:')
start = text.index('    const s = http.createServer', text.index('async function pretend'))
text = text[:start] + '    const fixture = await driveFixture(g, UNIT)\n' + text[start:]
start = text.index('                    g.dropped++;')
end = text.index('\n', start)
text = text[:start] + """                    entry.body = Buffer.concat(chunks)
                    await fixture.interrupt(u, from, entry.body)
                    g.dropped++
                    return q.socket.destroy()""" + text[end:]
text = text.replace('} catch { return }', '} catch (e) { if (q.aborted) return; throw e }', 1)

# Preserve the original socket, sign-in window, public request and authorisation
# checks. Pass only protocol fields into the simulation.
start = text.index('        if (session) {')
media = text.index("        if (q.method === 'GET' && u.searchParams.get('alt')", start)
end_media = text.index('            return f &&', media)
signed = text.index('        if (!g.tokens.has(bearer))', end_media)
end = text.index('\n    })', signed)
route = """        if (session) {
            assert.ok(!bearer)
        } else """ + text[media:end_media].lstrip() + """            u.searchParams.delete('key')
        } else """ + text[signed:text.index('\n', signed)].lstrip() + """
        return fixture.handle(u, q.method, body, q.headers['content-range'], answer, no)"""
if shared:
    route = route.replace("u.searchParams.get('alt') === 'media'",
                          "(u.searchParams.get('alt') === 'media' || u.searchParams.get('fields') === 'size')")
    route = route.replace('if (o.public)', "if (u.searchParams.has('alt') && o.public)")
text = text[:start] + route + text[end:]
for path, data in modules.items():
    path.write_bytes(data)
target.write_text(text)
