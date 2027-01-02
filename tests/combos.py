"""Monta as 196 combinações de classe e raça com 0, 3 e 5 pedaços da alma, dá golpe e habilidade, e procura erro. uso: combos.py [fatia total]"""
import asyncio,sys
I,T=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (0,1)
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        g=await b.new_page(viewport={'width':320,'height':200});g.set_default_timeout(500000);er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]))
        await g.add_init_script("window.requestAnimationFrame=f=>1");await g.goto('file:///home/claude/veu-das-cinzas/dist/VeuDasCinzas.html');await g.wait_for_timeout(2500)
        print(await g.evaluate("""async([FI,FT])=>{let fx=0;renderAll=()=>{};CENA.toca=async()=>{};const bad=[];let n=0,mx=0;for(const c in CLS)for(const r in RACE){if(fx++%FT!==FI)continue;try{const t=performance.now();newRun(c,r);UI.close();mx=Math.max(mx,performance.now()-t);P.eq.arma=mkItem({slot:'arma',type:CLS[c].wpn[0],rar:3});recompute();equipLook();for(const k of[[],['cripta','brejo','luar'],Object.keys(FRAG)]){P.frag=k;veuCorpo();pxAtual(P.rig);if(P.rig.px.S.fr!==k.length)bad.push([c,r,'rosto no estágio errado',P.rig.px.S.fr]);attack(0);for(let i=0;i<40;i++)step(1/60);P.mn=999;cast(0);for(let i=0;i<30;i++)step(1/60)}n++;await new Promise(q=>setTimeout(q))}catch(e){bad.push([c,r,String(e).slice(0,120)])}}
        /* todas as runas, com tudo vestido */for(const k in RUNA){if(fx++%FT!==FI)continue;try{newRun('guerreiro','humano');UI.close();P.eq.arma=mkItem({slot:'arma',type:'espada',rar:2});const it=mkItem({slot:RUNA[k][1],rar:3,run:k,...(RUNA[k][1]==='arma'?{type:'espada'}:{})});P.eq[it.slot]=it;recompute();equipLook();P.hpM=P.hp=500;const e=En.find(e=>!e.boss);e.x=P.x;e.z=P.z+1.4;e.st='chase';P.yaw=0;for(let i=0;i<500;i++){P.sta=100;P.mn=99;if(i%60===5)attack(i%120>60?1:0);if(i%170===20)dodge();if(i%200===40)cast(0);if(i===300){P.hp=100;flask()}step(1/60);if(G.pause)UI.close()}}catch(e){bad.push([k,String(e).slice(0,140)])}}
        return JSON.stringify({n,runas:Object.keys(RUNA).length,maior_ms:Math.round(mx),bad})}""",[I,T]),er);await b.close()
asyncio.run(main())
