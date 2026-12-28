# Test only: the marks of README.md section 3 in floating point, for every drawing and size: rows, marks, sum of x and y.
import json, math, sys
d = json.load(open(sys.argv[1]))
def pts(e):
    out = [(e[0], e[1])]
    for k in range(0, len(e) - 7, 6):
        for i in range(1, 17):
            t = i / 16; u = 1 - t; p, q, r, s = u**3, 3*u*u*t, 3*u*t*t, t**3
            out.append(tuple(p*e[k+a] + q*e[k+2+a] + r*e[k+4+a] + s*e[k+6+a] for a in (0, 1)))
    return out
for dr in d['drawings']:
    for z in d['sizes']:
        R = 0; ms = []
        for a, b in dr['patches']:
            A, B = pts(a), pts(b); M = len(A)
            dd = sum(math.dist(p, q) for p, q in zip(A, B)) / M
            rows = max(1, math.floor(dd / z + .5)); R += rows
            for r in range(rows):
                line = [(p[0] + (q[0]-p[0])*(r+.5)/rows, p[1] + (q[1]-p[1])*(r+.5)/rows) for p, q in zip(A, B)]
                L = [0]
                for p, q in zip(line, line[1:]): L.append(L[-1] + math.dist(p, q))
                n = max(1, math.floor(L[-1] / z + .5)); i = 0
                for j in range(n):
                    w = L[-1] * (j + .5) / n
                    while i < M - 2 and L[i+1] <= w: i += 1
                    f = (w - L[i]) / (L[i+1] - L[i]); p, q = line[i], line[i+1]
                    ms.append((p[0] + (q[0]-p[0])*f, p[1] + (q[1]-p[1])*f))
        print(dr['id'], z, R, len(ms), round(sum(x for x, _ in ms), 1), round(sum(y for _, y in ms), 1))
