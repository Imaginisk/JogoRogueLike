"""Percorre abertura, chefe, absorção, lembrança, finais e créditos em tempo real. uso: historia.py pasta"""
import asyncio,sys,os
from playwright.async_api import async_playwright
O=sys.argv[1];os.makedirs(O,exist_ok=True)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']);g=await b.new_page(viewport={'width':1280,'height':720});g.set_default_timeout(120000);er=[]
        g.on('pageerror',lambda e:er.append(str(e)[:300]));ev=g.evaluate;W=g.wait_for_timeout
        ok=lambda n,v:print('PASSOU' if v else 'FALHOU',n)
        await g.goto('file:///home/claude/veu-das-cinzas/dist/VeuDasCinzas.html');await W(3500);await ev("setQual('leve',1)")
        ok('menu com as opções',await ev("[...document.querySelectorAll('.mi b')].map(e=>e.textContent).join()")=='Novo jogo,Criar personagem,Opções,Créditos')
        await g.click('.mi:has-text("Novo jogo")');await W(2600);ok('abertura começa',await ev('CENA.on===1'));await g.screenshot(path=O+'/ab1.png')
        n=0
        while await ev('CENA.on') and n<40:
            await g.keyboard.press('Space');await W(420);n+=1
            if n in(5,9,13,17):await W(1300);await g.screenshot(path=f'{O}/ab{n}.png')
        await W(1500);ok(f'abertura termina no Limiar ({n} toques)',await ev("G.st==='play'&&!G.pause&&!!W.limiar"));await g.screenshot(path=O+'/limiar.png');await ev("newRun('guerreiro','humano')");await W(800)
        await ev("P.eq.arma=mkItem({slot:'arma',type:'espada',rar:2,first:1});recompute();equipLook();for(const e of En)if(!e.boss)e.gone=1;P.x=W.bc.x;P.z=W.bc.z+4;updNav(1);snapCam()");await W(2500)
        ok('guardião acorda',await ev("!!G.boss"));a0=await ev("P.at.for");await ev("G.boss.hp=1;hurtE(G.boss,50,{raw:1})")
        for i in range(60):
            await W(400)
            if await ev("P.st==='absorve'&&P.t>1.2"):break
        await g.screenshot(path=O+'/absorve.png')
        for i in range(60):
            await W(400)
            if await ev('CENA.on'):break
        await W(1800);ok('lembrança aparece',await ev('CENA.on===1'));await g.screenshot(path=O+'/lembranca.png');await g.keyboard.press('Escape');await W(1200)
        await g.screenshot(path=O+'/pedaco.png');ok('pedaço da alma e atributos',await ev(f"P.frag.length===1&&P.at.for==={a0}+2"));await ev("UI.t0=0;document.querySelector('#modal .btn.go').click()");await W(1200);ok('volta ao jogo',await ev("P.st==='free'&&!G.pause"))
        await ev("META.eco=[0,1,2,3,4,5,6,7];P.frag=Object.keys(FRAG);P.nome='Teo';veuCorpo();UI.ending()");await W(600);await g.screenshot(path=O+'/porta.png')
        await ev("UI.t0=0;[...document.querySelectorAll('.opts button')].find(b=>/Devolver/.test(b.textContent)).click()");await W(2500);await g.screenshot(path=O+'/final1.png');n=0
        while await ev('CENA.on') and n<30:await g.keyboard.press('Space');await W(500);n+=1
        await W(9000);await g.screenshot(path=O+'/creditos.png');ok('créditos rolam',await ev("!document.querySelector('#cred').classList.contains('hide')"));await g.keyboard.press('Escape');await W(1500)
        ok('volta ao menu e guarda o final',await ev("G.st==='title'&&META.fins.includes('devolve')"));await g.screenshot(path=O+'/menu.png');print('erros',er);await b.close()
asyncio.run(main())
