import json
# w -> person -> question -> [state, answer, screen, quote] ; missing = no sentence speaks about it, the answer stays. "firmer": a wrong belief that a sentence makes firmer
S={'connect':"Give them your contact card once. After that, only the two of you can read what you send.",'letterbox':"Show somebody where it is. Anybody can put something in, and only you can open it.",'key':"It is your key. Whoever has it can write to you, and only you can open it.",'mix':"Give them your contact card. Anybody who has it can write to you, and only you can open what they write."}          # mix: the second round
call=lambda n:f"Call {n}. This number has to be the same on both sides."
pic=lambda n:f"Only {n} can open this picture."
A={w:{p:{} for p in ('nora','tom','kit','vera','sam')} for w in S}
for w in S:
    for p,n,own in (('nora','Ben','answered'),('tom','Ana','sent'),('kit','Ana','sent'),('vera','Ben','answered'),('sam','Ben','answered')):
        a=A[w][p]
        if p!='sam': a['who']=['right',f'Only {n}, and I have it here',own,pic(n)]
        if p!='sam': a['we']=['right',f'No, if only {n} can open it',own,pic(n)]
        if p=='tom': a['again']=['part',f'Only {n} can open it, it says',own,pic(n)]
    A[w]['tom']['really']=['right','I ring, and we read the number to each other','got',call('Ana')]
c=A['connect']; s=S['connect']
c['nora']['gave']=['part','My contact card. I do not know what it does','mine',s]; c['vera']['gave']=['part','My card, as I would in a meeting','mine',s]
c['tom']['gave']=['part','My card. It went along','got','Your card goes along.']; c['kit']['gave']=['part','My card, and now we are connected','got','Your card goes along. When Ana opens it, you are connected.']
c['tom']['again']=['right','Yes, the two of us can','mine','only the two of you can read what you send']; c['sam']['again']=['right','Yes, it says the two of us','mine','only the two of you can read what you send']
c['nora']['really']=['firmer','It says that we are connected, so it is them','read','The card of Ben came with the message. You are connected.']; c['kit']['really']=['firmer','We are connected, it says','got','When Ana opens it, you are connected.']
l=A['letterbox']; s=S['letterbox']
for p in ('nora','vera','tom','kit'):
    l[p]['gave']=['right','Where my letterbox is, so that they can put something in','mine',s]; l[p]['else']=['right','They can put something in too, and read nothing','mine',s]
l['nora']['lost']=['firmer','Nothing. The letterbox is still where it was','mine','Show somebody where it is.']; l['kit']['lost']=['firmer','The letters are in the letterbox','mine','Show somebody where it is.']
k=A['key']; s=S['key']
k['nora']['gave']=['part','My key. They can write to me with it, and I do not like to give a key away','mine',s]; k['vera']['gave']=['part','A key. Is that the password?','mine',s]
k['tom']['gave']=['part','My key went along, and nobody asked me','got','Your key goes along, so Ana can answer.']; k['kit']['gave']=['right','A key that people write to me with','mine',s]
for p in ('nora','vera','tom'): k[p]['else']=['part','They can write to me. Can they open it too? It is a key','mine',s]
k['kit']['else']=['right','They can write to me, and only I can open it','mine',s]
m=A['mix']; s=S['mix']
for p in ('nora','vera','tom','kit'):
    m[p]['gave']=['right','My contact card, so that they can write to me','mine',s]; m[p]['else']=['right','They can write to me too, and open nothing','mine',s]
LOST='If you lose it and have no copy, you cannot open any more what was sent to you.'
m['vera']['lost']=['part','What was sent to me is gone, unless I have a copy. And then?','mine',LOST]; m['sam']['lost']=['right','It is gone without a copy. I make a new one','mine',LOST]
P=json.load(open('people.json')); scr=json.load(open('screens.json'))|json.load(open('screens-mix.json')); OL={p for p,x in json.load(open('opens-lost.json'))['opens'].items() if x.startswith('yes')}; Q=['gave','else','who','again','we','lost','really']; R={'wrong':0,'none':1,'part':2,'right':3}
bad=0; out={}; 
for w in S:
    cnt=dict(better=0,same=0,worse=0,firmer=0,right=0)
    for pe in P['people']:
        for q in Q:
            b=pe['before'][q][0]; a=A[w][pe['id']].get(q)
            if a:
                sc=[x for x in scr[w]['screens'] if x['who']==pe['side'] and x['id']==a[2]]; t=' '.join(sc[0]['seen']+sc[0]['below']); f=' '.join(x for c_,x in sc[0]['folded'] if (pe['id'] in OL if x.startswith('This works only in this browser') else c_ in pe['opens']))
                if a[3] not in t and a[3] not in f: bad+=1; print('NOT ON SCREEN',w,pe['id'],q,a)
                if a[0]=='firmer': cnt['firmer']+=1; assert b=='wrong'; 
                else:
                    d=R[a[0]]-R[b]; cnt['better' if d>0 else 'worse' if d<0 else 'same']+=1; 
            else: cnt['same']+=1
            e=a[0] if a and a[0]!='firmer' else b; cnt['right']+=e=='right'
            out.setdefault(w,{}).setdefault(pe['id'],{})[q]=dict(before=b,after=e,**(dict(answer=a[1],screen=a[2],quote=a[3],**({'firmer':True} if a[0]=='firmer' else {})) if a else {'stays':True}))
    print(w,cnt,'of',35)
print('before right',sum(pe['before'][q][0]=='right' for pe in P['people'] for q in Q),'quotes missing',bad)
for q in Q: print(q,'before',sum(p['before'][q][0]=='right' for p in P['people']),{w:sum(out[w][p][q]['after']=='right' for p in out[w]) for w in S})
json.dump(out,open('answers.json','w'),indent=1,ensure_ascii=False)
