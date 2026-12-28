# Fixture only: Reed-Solomon codewords as strip-1.md defines them (GF(256), 0x11d, 64 repair bytes), with some bytes changed.
import random
random.seed(3)
EXP=[1]
for _ in range(509): EXP.append(EXP[-1]<<1 ^ (0x11d if EXP[-1]&128 else 0))
LOG={EXP[i]:i for i in range(255)}
mul=lambda a,b: EXP[LOG[a]+LOG[b]] if a and b else 0
g=[1]
for i in range(64):
    ng=[0]*(len(g)+1)
    for j,c in enumerate(g): ng[j]^=c; ng[j+1]^=mul(c,EXP[i])
    g=ng
def enc(m):
    r=list(m)+[0]*64
    for i in range(len(m)):
        c=r[i]
        if c:
            for j in range(1,65): r[i+j]^=mul(g[j],c)
    return list(m)+r[len(m):]
for n,errs in ((200,0),(200,5),(255,32),(150,33),(100,17)):
    m=[random.randrange(256) for _ in range(n-64)]; cw=enc(m); bad=list(cw)
    for p in random.sample(range(n),errs): bad[p]^=random.randrange(1,256)
    print(' '.join(map(str,bad)),'|',' '.join(map(str,cw)),'|',errs)
