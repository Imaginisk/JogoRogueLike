"""Resume o que medir.py gravou."""
import json,sys,collections as C
for f in sys.argv[1:]:
    R=json.load(open(f));print('=====',f,len(R),'partidas; fim:',C.Counter(('FIM' if 'FIM' in r['fim'] else 'MORTE' if 'MORTE' in r['fim'] else 'PAROU') for r in R))
    by=C.defaultdict(list)
    for r in R:
        for x in r['fl']:
            if x.get('dur'):by[x['and']].append((r,x))
    m=lambda L:sum(L)/max(1,len(L))
    print('and  n  dur  luta% ini kill hits  dano/vida  min  frascos quedas perf  bossT  lv  xp   vidaMax golpe poder arm  ouroGanho itens equipav raro+')
    for a in sorted(by):
        L=[x for _,x in by[a]];print(f"{a:2} {len(L):3} {m([x['dur'] for x in L]):5.0f} {100*m([x['luta']/x['dur'] for x in L]):5.0f} {m([x['ini'] for x in L]):4.0f} {m([x['kill'] for x in L]):4.0f} {m([x['hits'] for x in L]):5.1f} {m([sum(x['dmg'].values()) for x in L]):8.2f} {m([x['min'] for x in L]):7.2f} {m([x['flask'] for x in L]):6.1f} {m([x['quedas'] for x in L]):6.2f} {'':4} {m([x['bossT'] for x in L]):6.0f} {m([x['lv'] for x in L]):5.1f} {m([x['xp'] for x in L]):5.0f} {m([x['hpM'] for x in L]):6.0f} {m([x['dmgA'] for x in L]):6.0f} {m([x['pow'] for x in L]):6.0f} {m([x['arm'] for x in L]):4.0f} {m([x['ouro']-x['ouro0'] for x in L]):8.0f} {m([len(x['itens']) for x in L]):6.1f} {m([sum(i[2]>0 for i in x['itens']) for x in L]):6.1f} {m([sum(i[1]>1 for i in x['itens']) for x in L]):6.1f}")
    d=C.Counter();n=0
    for r in R:
        for x in r['fl']:
            for k,v in x['dmg'].items():d[k]+=v
    print('dano por fonte (vidas):',', '.join(f'{k} {v:.1f}' for k,v in d.most_common(16)))
    for r in R:print(' ',r['cls'],r['race'],[ (x['and'],round(x.get('dur',0)),round(sum(x['dmg'].values()),1),x['quedas']) for x in r['fl']],r['fim'][:60],r['err'][:1])
