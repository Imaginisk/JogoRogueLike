"""Prints reais do jogo. uso: shot.py [--size LxA] nome=js ... | cada cena roda o js, simula e desenha um quadro"""
import asyncio,sys,time,os
OUT=os.environ.get('OUT','prints')
from playwright.async_api import async_playwright
a=sys.argv[1:];W,H,q,touch,scale=1200,700,'alta',False,1
while a and a[0].startswith('--'):
    k=a.pop(0)
    if k=='--size':W,H=map(int,a.pop(0).split('x'))
    if k=='--q':q=a.pop(0)
    if k=='--touch':touch=True
    if k=='--scale':scale=float(a.pop(0))
INIT="""window.__cb=null;window.requestAnimationFrame=f=>{window.__cb=f;return 1};"""
SIM="""window.SIM=(n,dt=1/60)=>{for(let i=0;i<n;i++){let d=dt;if(G.hitstop>0){G.hitstop-=dt;d*=.05}if(G.slow>0){G.slow-=dt;d*=.35}if(!G.pause)step(d);if(G.st!=='play'){animate(P.rig,d,{m:'idle',sp:0});for(const e of En)animate(e.rig,d,{m:'idle',sp:0});P.rig.g.position.set(P.x,P.y,P.z);P.rig.g.rotation.y=P.yaw}UT.value+=d;updCloth(P.rig,d,P.rig.g.scale.x);for(const e of En)if(e.rig.cl&&!e.gone)updCloth(e.rig,d,e.sc);updFX(d);updParts(d);updWorld(d);updCam(d,d)}HUD.upd(dt)};window.DRAW=()=>{HUD.upd(.001);renderAll();ren.getContext().finish()};"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        cx=await b.new_context(viewport={'width':W,'height':H},has_touch=touch,is_mobile=touch,device_scale_factor=scale);pg=await cx.new_page();pg.set_default_timeout(400000)
        pg.on('pageerror',lambda e:print('ERR',e,(e.stack or '')[:700]));seen=set()
        def con(m):
            if m.type in('error','warning') and m.text[:70] not in seen and 'ReadPixels' not in m.text:seen.add(m.text[:70]);print('CON',m.text[:1600])
        pg.on('console',con);await pg.add_init_script(INIT+f"try{{localStorage.setItem('veupx.q','{q}')}}catch(e){{}}")
        t=time.time();await pg.goto('file:///home/claude/veu-das-cinzas/dist/VeuDasCinzas.html',wait_until='load');await pg.wait_for_timeout(2500);await pg.evaluate(SIM)
        print('carregou',round(time.time()-t,1))
        for j in a:
            n,js=j.split('=',1)
            try:
                r=await pg.evaluate("()=>{"+js+"}")
                if r is not None:print(n,r)
                await pg.evaluate("DRAW()");await pg.wait_for_timeout(200);await pg.evaluate("DRAW()");await pg.screenshot(path=f'{OUT}/{n}.png');print(n,'ok',round(time.time()-t,1))
            except Exception as e:print('FALHA',n,str(e)[:600])
        await b.close()
asyncio.run(main())
