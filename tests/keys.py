"""Entrada de verdade: teclado, mouse e toque"""
import asyncio
from playwright.async_api import async_playwright
INIT="window.requestAnimationFrame=f=>1;"
F="document.addEventListener('x',()=>{});window.STP=(n)=>{for(let i=0;i<n;i++){if(!G.pause)step(1/60);updCam(1/60,1/60)}HUD.upd(.01)};renderAll=()=>{}"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        ok=lambda n,v:print(('PASSOU ' if v else 'FALHOU ')+n)
        async def new(**k):
            c=await b.new_context(**k);g=await c.new_page();g.on('pageerror',lambda e:print('ERR',e));await g.add_init_script(INIT);await g.goto('file:///home/claude/veu-das-cinzas/dist/VeuDasCinzas.html');await g.wait_for_timeout(2500);await g.evaluate(F);return g
        g=await new(viewport={'width':1200,'height':700});ev=g.evaluate
        await g.click('#title .go');ok('menu abre escolha',await ev("G.st")=='pick')
        await g.keyboard.press('Enter');ok('Enter começa',await ev("G.st")=='play')
        x=await ev("P.x");await g.keyboard.down('KeyA');await ev("STP(30)");await g.keyboard.up('KeyA');ok('A anda',await ev("P.x")!=x)
        await ev("P.x=7.4;P.z=6.7;STP(2)");await g.keyboard.press('KeyE');ok('E revista e equipa arma',await ev("!!P.eq.arma"))
        await ev("UI.close();P.x=2;P.z=4;STP(5)")
        await g.mouse.move(900,350);await g.mouse.down();await ev("STP(2)");ok('clique ataca',await ev("P.st")=='atk');y=await ev("P.yaw");await g.mouse.up();await ev("STP(60)")
        await g.mouse.move(300,350);await g.mouse.down();await ev("STP(1)");ok('mira segue o cursor',abs(await ev("P.yaw")-y)>1);await g.mouse.up();await ev("STP(60)")
        await g.mouse.down(button='right');await ev("STP(3)");ok('botão direito defende',await ev("P.guard"))
        h=await ev("(()=>{STP(30);P.sta=P.stM;P.inv=0;const h=P.hp;hurtP(10,{x:P.x+Math.sin(P.yaw)*2,z:P.z+Math.cos(P.yaw)*2,dead:0});return [h,P.hp]})()");ok('defesa com escudo segura o golpe '+str(h),h[0]==h[1])
        h=await ev("(()=>{P.inv=0;const h=P.hp;hurtP(10,{x:P.x-Math.sin(P.yaw)*2,z:P.z-Math.cos(P.yaw)*2});return [h,P.hp]})()");ok('golpe pelas costas fere '+str(h),h[0]>h[1]);await g.mouse.up(button='right')
        await ev("P.st='free';P.inv=0;STP(40)");h=await ev("(()=>{const e=En[0];P.guard=1;P.gT=G.t;P.inv=0;e.x=P.x+Math.sin(P.yaw)*1.5;e.z=P.z+Math.cos(P.yaw)*1.5;const h=P.hp,p=e.po;hurtP(20,e);return [h===P.hp,e.po>p||e.st==='stun']})()");ok('aparar anula e desequilibra',all(h))
        await ev("P.st='free';STP(40)");await g.keyboard.press('Space');await ev("STP(1)");ok('Espaço esquiva',await ev("P.st")=='roll');await ev("STP(60)")
        await g.keyboard.press('KeyK');await ev("STP(1)");ok('K golpe pesado',await ev("P.st=='atk'&&!!P.heavy"));await ev("STP(90)")
        await ev("P.mn=P.mnM");await g.keyboard.press('Digit1');await ev("STP(2)");ok('1 usa habilidade',await ev("P.cd[0]>0"));await ev("STP(90)")
        await ev("P.pts=0;UI.close();STP(1)");await g.keyboard.press('Tab');ok('Tab abre mochila',await ev("!!G.pause"));await g.keyboard.press('Escape');ok('Esc fecha',await ev("!G.pause"))
        r=await ev("(()=>{P.hp=P.hpM;for(const t of W.traps){P.x=t.x;P.z=t.z;P.inv=0;const h=P.hp;t.t=2.3;for(let i=0;i<20;i++){P.x=t.x;P.z=t.z;updTraps(1/60)}if(P.hp<h)return true}return false})()");ok('armadilha fere',r)
        r=await ev("(()=>{P.x=-10.2;P.z=6.3;P.yaw=-Math.PI/2;breakPots(-11,6.3,1);breakPots(-11,6.3,1);return !!W.found})()");ok('parede falsa cai',r)
        r=await ev("(()=>{P.pts=0;UI.close();P.hp=1;P.inv=0;P.guard=0;P.st='free';hurtP(50,{x:P.x,z:P.z-1});STP(260);return P.st+' '+document.querySelector('#modal h2').textContent})()");ok('morte abre tela: '+r,'morreu' in r)
        n=await ev("Object.keys(CLS).length*Object.keys(RACE).length");er=await ev("(()=>{UI.close();toPick();let n=0;for(const r in RACE)for(const c of ['guerreiro','mago','barbaro']){pr=r;drawPick(c);n++}for(const c in CLS){drawPick(c);n++}return n})()");ok(f'escolhas montadas sem erro ({er})',er>0)
        t=await new(viewport={'width':844,'height':390},has_touch=True,is_mobile=True);tv=t.evaluate
        await t.tap('#title .go');await t.tap('#pick .go');ok('toque: começa',await tv("G.st")=='play');ok('toque: botões visíveis',await t.is_visible('#tA'))
        cdp=await t.context.new_cdp_session(t);a=await tv("[P.x,P.z]");await cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':110,'y':280,'id':1}]});await cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':110,'y':235,'id':1}]});await tv("STP(30)");c=await tv("[P.x,P.z]");ok('toque: alavanca anda '+str([round(c[i]-a[i],1) for i in(0,1)]),a!=c)
        bx=await t.locator('#tD').bounding_box();await cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':110,'y':235,'id':1},{'x':bx['x']+20,'y':bx['y']+20,'id':2}]});await tv("STP(1)");ok('toque: esquiva andando (2 dedos)',await tv("P.st")=='roll');await cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});await tv("STP(60)")
        await t.tap('#tA');await tv("STP(1)");ok('toque: ataque',await tv("P.st")=='atk')
        await b.close()
asyncio.run(main())
