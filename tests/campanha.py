"""Percorre a campanha inteira por dentro: menu, Limiar, morte, cinco chegadas, três quebras da Casca e final. uso: campanha.py <pasta de prints>"""
import asyncio,sys,os
sys.path.insert(0,os.path.dirname(__file__))
from playwright.async_api import async_playwright
OUT=sys.argv[1];os.makedirs(OUT,exist_ok=True)
INIT="window.requestAnimationFrame=f=>{window.__cb=f;return 1};try{localStorage.setItem('veupx.q','alta')}catch(e){}"
from pathlib import Path
SIM=[l for l in Path(__file__).with_name('shot.py').read_text().split('SIM="""')[1].split('"""')][0]
erros=[]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await(await b.new_context(viewport={'width':1280,'height':720})).new_page();pg.set_default_timeout(300000)
        pg.on('pageerror',lambda e:(erros.append(str(e)),print('ERR',e,(e.stack or '')[:500])))
        await pg.add_init_script(INIT);await pg.goto('file:///home/claude/veu-das-cinzas/dist/VeuDasCinzas.html');await pg.wait_for_timeout(2500);await pg.evaluate(SIM)
        async def shot(n):
            await pg.evaluate("DRAW()");await pg.wait_for_timeout(150);await pg.evaluate("DRAW()");await pg.screenshot(path=f'{OUT}/{n}.png')
        async def J(s):return await pg.evaluate("async()=>{"+s+"}")
        async def pula():
            for _ in range(12):
                if not await J("return CENA.on"):break
                await J("CENA.pula()");await pg.wait_for_timeout(500)
        def ok(n,v):
            print(('PASSOU ' if v else 'FALHOU ')+n)
            if not v:erros.append(n)
        await shot('01-menu');T=await J("return $('#title .row').textContent");ok('menu sem campanha',"Novo jogo" in T)
        await J("[...document.querySelectorAll('#title .mi')].find(b=>/Novo/.test(b.textContent)).click()");await pg.wait_for_timeout(300);await shot('02-abertura');await pula();await pg.wait_for_timeout(300)
        await J("SIM(90)");ok('acorda no Limiar',await J("return !!W.limiar&&G.st==='play'"));await shot('03-limiar')
        # vai andando ate a escada
        ok('caminho ate a escada',await J("""let n=0;const t={x:15.1,z:2.9};while(n++<3000&&Math.hypot(P.x-t.x,P.z-t.z)>1.5){const D=W.grid.D;const wp=[[-13,-3],[-4,3.5],[4,5],[12,3.5],[15.1,2.9]].find(w=>w[0]>P.x+.8)||[15.1,2.9];const a=Math.atan2(wp[0]-P.x,wp[1]-P.z),f=[Math.sin(G.yaw),Math.cos(G.yaw)],dx=Math.sin(a),dz=Math.cos(a);IN.y=dx*f[0]+dz*f[1];IN.x=-dx*f[1]+dz*f[0];SIM(1)}IN.x=IN.y=0;SIM(3);return HUD.ask?.k==='portal'"""))
        await J("interact()");await pg.wait_for_timeout(900);await J("SIM(60)");ok('desceu',await J("return G.floor===0&&!W.limiar&&G.st==='play'"))
        # morre
        await J("P.tries=1;P.gold=200;P.elit=3;P.quem='Carcereiro das Cinzas';hurtP(99999,null);SIM(300)");ok('tela de morte',await J("return /alma se desfez/i.test(bx.textContent)"));await shot('04-morte')
        await J("bx.querySelector('.go').click();SIM(60)");ok('volta para a cela com riscos',await J("return !!W.limiar&&META.risco>0&&CP().moeda===50&&CP().desc===1"))
        ok('Tavo apareceu',await J("return W.npcs.some(n=>n.id==='tavo')"));await J("prosa(W.npcs.find(n=>n.id==='tavo'))");await shot('05-tavo');await J("UI.close()")
        await J("META.risco=30;UI.cela();UI.t0=-1e9;[...bx.querySelectorAll('.it')].find(q=>/Garrafa/.test(q.textContent)).click()");ok('parede compra',await J("return META.cela.frasco===1&&META.risco===24"));await J("UI.close()")
        for k in range(5):
            await J("newRun(META.cls,META.race);SIM(30);G.pause&&UI.close()")
            ok(f'descida {k+1}: comeca com {k} pedacos',await J(f"return P.frag.length==={k}&&(P.flaskMax===4)"))
            for bio in ['brejo','luar','ermo','cripta','corte']:pass
            await J("P.frag=['cripta','brejo','luar','ermo','corte'];G.floor=4;UI.close();startFloor(4,77);P.gold=100;SIM(5);floorDone()");await pg.wait_for_timeout(200)
            if k==0:await shot('06-chegada')
            await pula();await pg.wait_for_timeout(600);ok('escolha do pedaco',await J("return /Prender/.test(bx.textContent)"))
            if k==0:await shot('07-prender')
            await J("UI.t0=-1e9;bx.querySelector('.card').click()");await pg.wait_for_timeout(100)
            if k==0:await shot('08-tranca')
            await J("UI.t0=-1e9;bx.querySelector('.go').click();SIM(40)");ok('tranca acesa',await J(f"return CP().fix.length==={k+1}&&!!W.limiar&&P.frag.length==={k+1}"))
        await J("P.x=0;P.z=-10;snapCam();SIM(30);banE.style.opacity=0");await shot('09-cinco-trancas')
        for k in range(3):
            await J("newRun(META.cls,META.race);SIM(20);G.pause&&UI.close();startFloor(4,78);SIM(5);floorDone()");await pg.wait_for_timeout(200);await pula();await pg.wait_for_timeout(500)
            ok('acampa antes da Casca',await J("const c=bx.querySelector('.card');c&&c.click();let n=0;while(!G.pause===false&&n++<4&&!mo.classList.contains('hide'))bx.querySelector('.card,.btn').click();return G.st==='camp'"))
            await J("UI.close();campLeave();SIM(30)");ok('vao da porta',await J("return W.bio==='vao'&&G.floor===5&&G.warden.D.look==='casca'"))
            if k==0:
                await J("P.hpM=P.hp=9999;P.x=W.bc.x+4;P.z=W.bc.z+4;updNav(1);snapCam();SIM(70);banE.style.opacity=0");await shot('10-casca')
            await J("P.hp=9999;P.x=W.bc.x+3;P.z=W.bc.z+3;SIM(30);G.warden.wait=0;G.warden.npcCalm=0;hurtE(G.warden,1e9,{raw:1});SIM(260);const o=It.find(o=>o.k==='portal'&&!o.dead);o&&o.f(o)");await pg.wait_for_timeout(300);await pula();await pg.wait_for_timeout(500)
            if k<2:
                ok('Casca quebrada',await J(f"return CP().casca==={k+1}"));await J("bx.querySelector('.go').click();SIM(30)")
        ok('porta abre com os finais',await J("return /A porta/.test(bx.textContent)&&/Voltar para o corpo/.test(bx.textContent)"));await shot('11-porta')
        await J("[...bx.querySelectorAll('.opts button')][0].click()");await pg.wait_for_timeout(300);await shot('12-final');await pula();await pg.wait_for_timeout(700);await J("$('#cred button')?.click()");await pg.wait_for_timeout(400)
        ok('volta ao menu',await J("return G.st==='title'&&CP().fim===1"));await shot('13-menu-depois')
        await J("[...document.querySelectorAll('#title .mi')][0].click();SIM(40)");ok('continua no Limiar',await J("return !!W.limiar"))
        await J("espelho()");await pg.wait_for_timeout(200);await shot('14-espelho');await J("$('#pick [data-c=mago]').click();$('#pick [data-g]').click();SIM(20)");ok('espelho troca classe',await J("return P.cls==='mago'&&!!W.limiar&&P.frag.length===5"))
        print('ERROS',len(erros),erros[:8]);await b.close()
asyncio.run(main())
