"""Joga com vários perfis e mede o jogo: ritmo, dano recebido, itens, XP, economia. uso: medir.py saida.json erro sementes [classes...]"""
import asyncio,sys,json
sys.path.insert(0,'tests');A=sys.argv[:];sys.argv=['x']
from bot2 import RUN
from playwright.async_api import async_playwright
OUT,ERR,NS=A[1],float(A[2]),int(A[3]);CL=A[4:] or ['guerreiro','assassino','necromante','mago','clerigo','druida','ranger','barbaro','bardo','monge','paladino','feiticeiro','bruxo','artifice']
HOOK="""()=>{window.TM={fl:[],ev:[]};let F=null;const nf=()=>F={and:G.floor+1,bio:W.bio,cond:W.cond.n||'',lv:P.lv,xp0:P.xp,t0:G.t,kill:0,hits:0,dmg:{},hpM:P.hpM,min:1,flask:0,xp:0,itens:[],ouro0:P.gold,bossT:0,lowT:0,luta:0,dmgOut:0,dmgA:P.dmgA,pow:P.pow,arm:P.arm,fome:P.fome,quedas:0,perf:0,apar:0,ini:En.length};
 const w=(n,f)=>{const o=globalThis[n]||eval(n);const g=f(o);eval(n+'=g')};
 let o;o=startFloor;startFloor=function(...a){const r=o.apply(this,a);TM.fl.push(nf());return r};
 const h=hurtP;hurtP=function(d,s,q){const a=P.hp,r=h(d,s,q);if(F&&P.hp<a){F.hits++;const k=s?(s.k||s.e?.k||'proj'):'chao';const key=s&&s.boss?'chefe':k;F.dmg[key]=(F.dmg[key]||0)+(a-P.hp)/P.hpM;F.min=Math.min(F.min,P.hp/P.hpM)}return r};
 const e=hurtE;hurtE=function(x,d,q){const r=e(x,d,q);if(F)F.dmgOut+=r||0;return r};
 const k=killE;killE=function(x){k(x);if(F)F.kill++};const ax=addXp;addXp=function(v){if(F)F.xp+=Math.round(v);return ax(v)};
 const fk=flask;flask=function(){const a=P.flask;fk();if(F&&P.flask<a)F.flask++};
 const gi=giveItem;giveItem=function(i,q){if(F){const c=P.eq[i.slot],b=score(i),a=c?score(c):0;F.itens.push([i.slot,i.rar,+(b-a).toFixed(0)])}return gi(i,q)};
 const dd=die;die=function(){if(F)F.quedas++;return dd()};
 const st=step;step=function(dt){st(dt);if(!F||G.st!=='play')return;if(G.boss)F.bossT+=dt;if(P.hp<P.hpM*.35)F.lowT+=dt;if(En.some(q=>alive(q)&&(q.st==='chase'||q.st==='atk')))F.luta+=dt;F.dur=(F.dur||0)+dt;F.ouro=P.gold;F.mat={...P.mat};F.cons={...P.cons};F.bag=P.bag.length;F.eq=Object.fromEntries(Object.entries(P.eq).map(([a,b])=>[a,b&&[b.rar,b.up]]));F.boons=P.boons.slice();F.sub=P.sub;F.fome1=P.fome;F.cans1=P.cans;F.str1=100-P.luc;F.kn=P.known.length}}"""
async def one(b,c,r,seed):
    pg=await b.new_page(viewport={'width':320,'height':200});pg.set_default_timeout(600000);err=[];pg.on('pageerror',lambda e:err.append(str(e)[:200]))
    await pg.add_init_script("window.requestAnimationFrame=f=>1;window.__M=22");await pg.goto('file:///home/claude/veu-das-cinzas/dist/VeuDasCinzas.html');await pg.wait_for_timeout(2500);await pg.evaluate(HOOK)
    try:t=await pg.evaluate(RUN,[c,r,seed,ERR])
    except Exception as e:t='FALHA '+str(e)[:300]
    fl=await pg.evaluate('TM.fl');end=t.strip().split('\n')[-1][:160];await pg.close();return {'cls':c,'race':r,'seed':seed,'fim':end,'fl':fl,'err':err,'log':t}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        R=['humano','elfo','drow','anao','halfling','gnomo','goblin','hobgoblin','orc','meioorc','ogro','tiefling','dragonborn','aasimar'];res=[]
        for s in range(NS):
            for i,c in enumerate(CL):
                q=await one(b,c,R[(i+s*5)%14],i*31+5+s*977);res.append(q);json.dump(res,open(OUT,'w'));print(c,len(q['fl']),q['fim'][:70],q['err'][:1],flush=True)
        await b.close()
if __name__=="__main__":asyncio.run(main())
