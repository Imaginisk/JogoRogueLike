"""Joga a campanha inteira sozinho: desce, morre, volta para o Limiar, gasta riscos e brasas, desce de novo, até o final.
uso: campanha_bot.py saida.json erro classe semente [max_descidas]"""
import asyncio,sys,json
sys.path.insert(0,'tests');A=sys.argv[:];sys.argv=['x']
from bot2 import RUN
from playwright.async_api import async_playwright
OUT,ERR,CL,SEED=A[1],float(A[2]),A[3],int(A[4]);MX=int(A[5]) if len(A)>5 else 40
R=RUN
def t(a,b):
    global R
    assert R.count(a)>=1,a;R=R.replace(a,b)
t("toTitle();CENA.toca=async()=>{};","CENA.toca=async()=>{};")
t("if(h==='A porta')","if(h==='A porta'||h==='Prender um pedaço'||h==='A Casca caiu')")
t("(+(window.__M||28))","(+(window.__M||60))")
t("HUD.ask.k!=='npc'","!['npc','escolha','fonte'].includes(HUD.ask.k)")
t("sino:6,","sino:6,duelo:7,escolha:3,fonte:9,")
t("if(!T.__no)","if(!T.__no)") if "if(!T.__no)" in R else None
t("HUD.ask&&!act.length&&!HUD.ask.dead&&","HUD.ask&&!act.length&&!HUD.ask.dead&&!HUD.ask.__no&&")
t("!['npc','escolha','fonte'].includes(HUD.ask.k)){interact();}","HUD.ask.k!=='npc'){const q=HUD.ask;if(q.k==='fonte'){q.__no=1}if(q.k==='escolha'){q.f(q);UI.t0=-1e9;bx.querySelector('.go')?.click();for(const o of It)if(o.k==='escolha')o.__no=1}else interact();}")
t("Math.min(9,P.wp.rng)","Math.min(11.5,P.wp.rng)")
OUTER="""async([c,race,seed,bad,mx])=>{const RUN=(%s);novaCampanha();META.cls=c;META.race=race;const O=[];const buy=()=>{const K=['frasco','vida','dano','fome','bolso','pele','sangue','folego','calma','alma','catador','poco','escolha','dorme','divida','mapa','mirela','ultimo'];let ok=1;while(ok){ok=0;const o=K.filter(k=>temC(k)<CELA[k][2].length).map(k=>[k,CELA[k][2][temC(k)]]).sort((a,b)=>a[1]-b[1])[0];if(o&&META.risco>=o[1]){META.risco-=o[1];META.cela[o[0]]=temC(o[0])+1;ok=1}}const a=CP().arma,n=NIVA[a.nv+1];if(n&&CP().brasa>=n[2]){CP().brasa-=n[2];a.nv++;if(a.nv>1&&!a.run)a.run=pick(Object.keys(RUNA).filter(k=>RUNA[k][1]==='arma'))}for(const[k,,p]of VEND)if(CP().moeda>=p&&!(CP().pv[k])){CP().moeda-=p;CP().pv[k]=1}};
 goLimiar();buy();for(let i=0;i<mx;i++){const ato=ATO(),t0=CP().tempo;UI.close();let log;try{log=await RUN([c,race,seed+i*977,bad])}catch(e){log='FALHA '+e.message+(e.stack||'').slice(0,400)}UI.close();const L=log.split('\\n');const r={i,ato,andar:G.floor+1,min:+((CP().tempo-t0)/60).toFixed(1),fim:L[L.length-1].trim().slice(0,220),lv:P.lv,bio:W.bio,quem:P.quem,salas:P.salas,q:(log.match(/queda/g)||[]).length,qs:(log.match(/queda[^\\n]*/g)||[]).map(x=>x.slice(5,60)).slice(0,5),elit:P.elit,k:P.kills};
  if(/FIM/.test(L[L.length-1])){if(G.floor===4){if(CP().fix.length<5){const b=PED.find(q=>!CP().fix.includes(q));CP().fix.push(b);CP().cheg++;CP().d0=CP().desc+1;fechaDescida(1)}}else if(CP().casca>=3){r.fimjogo=1;O.push(r);window.CB&&CB(JSON.stringify(r));break}}else fechaDescida(0);r.risco=META.risco;r.total=+(CP().tempo/3600).toFixed(2);O.push(r);console.log('R '+JSON.stringify(r));goLimiar();buy()}return O}"""%R
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':320,'height':200});pg.set_default_timeout(0);res=[]
        def con(m):
            if m.text.startswith('R '):print(m.text[2:],flush=True);res.append(json.loads(m.text[2:]));json.dump(res,open(OUT,'w'))
        pg.on('console',con);pg.on('pageerror',lambda e:print('ERR',e,(e.stack or '')[:500],flush=True))
        await pg.add_init_script("window.requestAnimationFrame=f=>1;window.__M=45");await pg.goto('file:///home/claude/veu-das-cinzas/dist/VeuDasCinzas.html');await pg.wait_for_timeout(2500)
        O=await pg.evaluate(OUTER,[CL,'humano',SEED,ERR,MX]);json.dump(O,open(OUT,'w'));print('TOTAL',len(O),'descidas',O[-1])
        await b.close()
asyncio.run(main())
