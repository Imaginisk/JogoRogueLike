"""Joga a sala inteira sozinho, sem desenhar. uso: bot.py [classes...]"""
import asyncio,sys,json
from playwright.async_api import async_playwright
SK=.0
if sys.argv[1:] and sys.argv[1].startswith('ruim'):SK=float(sys.argv.pop(1)[4:] or .6)
CL=sys.argv[1:] or ['guerreiro','assassino','necromante','mago','clerigo','druida','ranger','barbaro','bardo','monge','paladino','feiticeiro','bruxo','artifice']
RUN="""async([c,race,seed,bad])=>{window.__BAD=bad;let s=seed;Math.random=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 renderAll=()=>{};document.querySelector('#pick')&&toTitle();newRun(c,race);const L=[];let T=0,mark=SL.w,dodges=0,blk=0,sec=0,last=0,mx=0;const go=(x,z)=>{const a=Math.atan2(x-P.x,z-P.z),f=[Math.sin(G.yaw),Math.cos(G.yaw)],dx=Math.sin(a),dz=Math.cos(a);IN.y=dx*f[0]+dz*f[1];IN.x=-dx*f[1]+dz*f[0]};
 const click=()=>{const b=[...document.querySelectorAll('#modal .box [data-a]')].filter(q=>!q.disabled);if(b.length){UI.t0=-1e9;b[b.length>1&&b[0].className==='xx'?b.length-1:0].click()}else UI.close()};
 for(let i=0;i<60*420;i++){IN.x=IN.y=0;IN.guard=0;if(G.pause){click();if(document.querySelector('#modal .box h2')?.textContent.startsWith('Fim'))break}
  if(P.st!=='dead'){const act=En.filter(e=>alive(e)&&!e.wait&&!e.npcCalm);let dg=null;for(const e of act)if(e.act&&!e.act.did&&e.act.t/e.act.wu>.72){const A=e.act.A,d=Math.hypot(e.x-P.x,e.z-P.z),q=e.act.px!==undefined?Math.hypot(e.act.px-P.x,e.act.pz-P.z)-(A.r||0):d-(A.rng||0);if(q<.7&&A.k!=='proj')dg=e}for(const q of Pr)if(q.foe&&Math.hypot(q.x-P.x,q.z-P.z)<1.7)dg=dg||{x:q.x,z:q.z};
   if(!P.eq.arma){const o=It.find(o=>o.k==='corpo');if(HUD.ask?.k==='corpo')interact();else if(o)go(o.x,o.z)}
   else if(dg&&(dg.__s===undefined||dg.__a!==dg.act?(dg.__a=dg.act,dg.__s=Math.random()>=__BAD):dg.__s)&&P.st==='free'){if(Math.random()<.35){IN.guard=1;blk++;P.yaw=Math.atan2(dg.x-P.x,dg.z-P.z)}else{const a=Math.atan2(P.x-dg.x,P.z-dg.z)+(i%2?1.2:-1.2);go(P.x+Math.sin(a)*3,P.z+Math.cos(a)*3);if(Math.random()<.5){dodge();dodges++}}}
   else if(act.length){const e=act.sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z))[0],d=Math.hypot(e.x-P.x,e.z-P.z)-e.r,r=P.wp.proj?Math.min(9,P.wp.rng):P.wp.rng*.85;if(P.hp<P.hpM*.45&&P.flask>0&&P.st==='free'&&d>2)flask();else if(P.hp<P.hpM*.3&&P.cons.cura)useCons('cura');if(d>r||SL.w===0&&d>r)go(e.x,e.z);else{if(P.st==='free'){P.yaw=Math.atan2(e.x-P.x,e.z-P.z);const k=[0,1,2,3].find(q=>skillAt(q)&&P.cd[q]<=0&&P.mn>=skillAt(q).c);if(k!==undefined&&Math.random()<.1)cast(k);else if(P.sta>25)attack(Math.random()<.15?1:0)}}}
   else if(SL.w<=1||SL.w===5&&!sec){if(SL.w===5){/* segredo */const S=W.sec;if(S.hp>0){if(Math.hypot(P.x+10,P.z-6.3)>.8){go(-10,6.3)}else{P.yaw=-Math.PI/2;if(P.st==='free')attack(1)}}else{const o=It.find(o=>o.k==='bau'&&o.x<-11);if(o&&!o.dead){if(HUD.ask===o)interact();else go(o.x,o.z)}else sec=1}}else go(-2,0)}
   else if(SL.w===5){const o=It.find(o=>o.k==='portal');if(o){if(HUD.ask===o)interact();else go(o.x,Math.abs(P.x-o.x)>1&&P.x<-11?6.3:o.z)}}}
  step(1/60);mx=Math.max(mx,Math.abs(P.x),Math.abs(P.z));if(i%6===0)HUD.slow();if(SL.w!==mark){L.push([mark+'>'+SL.w,+(i/60).toFixed(0),Math.round(P.hp),P.lv]);mark=SL.w}
  if(P.st==='dead'&&P.t>1){L.push(['MORTE',+(i/60).toFixed(0),G.boss?Math.round(G.boss.hp/G.boss.hpM*100)+'%':'',P.lv]);break}if(isNaN(P.x)||isNaN(P.hp)){L.push('NaN');break}if(i%600===0)await new Promise(r=>setTimeout(r))}
 const fim=document.querySelector('#modal .box h2')?.textContent;UI.close();return JSON.stringify({c,race,L,esq:dodges,blk,seg:!!W.found,fim,mx:+mx.toFixed(1),bag:P.bag.length})}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':480,'height':300});pg.set_default_timeout(400000);pg.on('pageerror',lambda e:print('ERR',e,(e.stack or '')[:500]))
        await pg.add_init_script("window.requestAnimationFrame=f=>1");await pg.goto('file:///home/claude/veu-das-cinzas/dist/VeuDasCinzas.html');await pg.wait_for_timeout(2500)
        R=['humano','elfo','drow','anao','halfling','gnomo','goblin','hobgoblin','orc','meioorc','ogro','tiefling','dragonborn','aasimar']
        for i,c in enumerate(CL):print(await pg.evaluate(RUN,[c,R[i%14],i*31+5,SK]),flush=True)
        await b.close()
asyncio.run(main())
