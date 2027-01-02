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
            c=await b.new_context(**k);g=await c.new_page();g.on('pageerror',lambda e:print('ERR',e,(e.stack or '')[:600]));await g.add_init_script(INIT);await g.goto('file:///home/claude/veu-das-cinzas/dist/VeuDasCinzas.html');await g.wait_for_timeout(2500);await g.evaluate(F);return g
        g=await new(viewport={'width':1200,'height':700});ev=g.evaluate
        ok('menu novo',await ev("[...document.querySelectorAll('.mi b')].map(e=>e.textContent).join()")=='Novo jogo,Criar personagem,Opções,Créditos');await g.click('.mi:has-text("Criar personagem")');ok('menu abre escolha',await ev("G.st")=='pick')
        await g.keyboard.press('Enter');await g.wait_for_timeout(700);ok('abertura toca na primeira vez',await ev('CENA.on===1'));await g.keyboard.press('Escape');await g.wait_for_timeout(300);ok('Enter acorda no Limiar',await ev("G.st==='play'&&!!W.limiar"));await g.keyboard.press('Tab');ok('Tab abre o diário no Limiar',await ev("/Diário/.test(bx.textContent)"));await g.keyboard.press('Escape');await ev("newRun('guerreiro','humano');STP(5)")
        x=await ev("[P.x,P.z]");await g.keyboard.down('ArrowUp');await ev("STP(30)");await g.keyboard.up('ArrowUp');ok('seta anda',await ev("[P.x,P.z]")!=x)
        x=await ev("[P.x,P.z]");await g.keyboard.down('KeyW');await ev("STP(20)");await g.keyboard.up('KeyW');ok('W não anda mais',await ev("[P.x,P.z]")==x)
        await ev("(()=>{const o=It.find(o=>o.k==='corpo');P.x=o.x+1;P.z=o.z;STP(3)})()");await g.keyboard.press('KeyE');ok('E revista e equipa arma',await ev("!!P.eq.arma&&P.ing.pao===1"))
        await ev("UI.close();for(const e of En)e.npcCalm=1;P.sta=P.stM;STP(5)")
        await g.keyboard.down('Space');await ev("STP(2)");ok('Espaço bate',await ev("P.st")=='atk');n=await ev("P.hits*0+P.combo");await ev("STP(100)");ok('segurar Espaço continua',await ev("P.combo")>n or await ev("P.st")=='atk');await g.keyboard.up('Space');await ev("P.sta=P.stM;STP(80)")
        await g.keyboard.press('KeyS');await ev("STP(1)");ok('S golpe pesado',await ev("P.st=='atk'&&!!P.heavy"));await ev("P.sta=P.stM;STP(110)")
        await g.keyboard.down('ControlLeft');await ev("P.sta=P.stM;STP(3)");ok('Ctrl defende',await ev("P.guard"));await g.keyboard.down('ArrowUp');await ev("STP(3)");ok('Ctrl com seta anda e defende',await ev("P.guard"));await g.keyboard.up('ArrowUp');await g.keyboard.up('ControlLeft')
        await ev("P.sta=P.stM;STP(20)");await g.keyboard.press('ShiftLeft');await ev("STP(1)");ok('Shift rola',await ev("P.st")=='roll');await ev("STP(60)")
        await ev("P.known=['guerreiro:0','guerreiro:1','mago:1','clerigo:0'];P.slots=P.known.slice();P.mnM=P.mn=200")
        for q,key in enumerate(['KeyZ','KeyX','KeyC','KeyV']):
            await ev("P.mn=200;STP(70)");await g.keyboard.press(key);await ev("STP(2)");ok(key[3]+' usa a habilidade '+str(q+1),await ev(f"P.cd[{q}]>0"))
        await ev("STP(90)");await g.mouse.move(900,350);await g.mouse.down();await ev("P.sta=P.stM;STP(2)");ok('clique ainda ataca',await ev("P.st")=='atk');await g.mouse.up();await ev("STP(60)")
        await g.keyboard.press('Tab');ok('Tab abre mochila',await ev("!!G.pause"));await g.keyboard.press('Escape');ok('Esc fecha',await ev("!G.pause"))
        r=await ev("(()=>{const l=P.lv,x=P.xp;addXp(300);return [P.lv===l,readyLv().n>0]})()");ok('experiência não sobe nível na hora',all(r))
        r=await ev("(()=>{const e=G.warden;P.x=e.x+1;P.z=e.z+3;e.npcCalm=1;STP(5);return !!G.boss&&!!W.lock})()");ok('guardião acorda e fecha a sala',r)
        await ev("(()=>{for(const e of En)e.npcCalm=1;G.warden.npcCalm=0;P.x=W.bc.x;P.z=W.bc.z+1;hurtE(G.warden,99999,{raw:1});STP(330)})()");await g.wait_for_timeout(300);ok('guardião caído dispara a lembrança',await ev('CENA.on===1'));await g.keyboard.press('Escape');await g.wait_for_timeout(300);ok('pedaço da alma entregue',await ev("P.frag.join()==='cripta'"));await ev("UI.t0=0;document.querySelector('#modal .btn.go').click();STP(20)");ok('guardião cai e abre a descida',await ev("It.some(o=>o.k==='portal'&&!o.dead)"))
        await ev("P.fome=70;P.ing={carne:1,cogum:1,raiz:1};P.x=W.bc.x;P.z=W.bc.z+1;STP(4)");await g.keyboard.press('KeyE');ok('fim do andar dá 3 escolhas',await ev("document.querySelectorAll('#modal .card').length")==3)
        await ev("UI.t0=0");await g.keyboard.press('Digit1');await ev("if(G.pause){UI.t0=0;document.querySelector('#modal .btn')?.click()}");ok('acampamento abre',await ev("G.st")=='camp')
        lv=await ev("P.lv");await g.click('#camp .ca:has-text("Dormir")');await g.wait_for_timeout(900);n=0
        ok('dormir abre a subida de nível',(await ev("document.querySelector('#modal h2').textContent")).startswith('Nível'));c0=await ev("P.at.for")
        while await ev("!!G.pause") and n<12:
            await ev("UI.t0=0");await g.keyboard.press('Digit1');n+=1
        ok(f'níveis aplicados {lv}>{await ev("P.lv")}, atributo {c0}>{await ev("P.at.for")}, {n} escolhas',await ev("P.lv")>lv and await ev("P.at.for")>c0)
        await g.click('#camp .ca:has-text("Cozinhar")');await ev("window.requestAnimationFrame=f=>setTimeout(()=>f(performance.now()),16)");await g.click('#camp .ca:has-text("Guisado")');
        for _ in range(3):
            await g.wait_for_timeout(600);await g.keyboard.press('Space')
        await g.wait_for_timeout(900);ok('cozinhar mata a fome',await ev("P.fome")<40 and 'Guisado do Véu' in await ev("P.meal.n"))
        sv=await ev("[P.lv,P.cls,G.floor,CAMP.h]");await g.reload();await g.wait_for_timeout(2500);await g.evaluate(F);await g.click('#title .go');ok('continuar volta ao acampamento '+str(sv),await ev("G.st==='camp'&&[P.lv,P.cls,G.floor,CAMP.h].join()")==','.join(map(str,sv)))
        await g.click('#camp .dc');ok('descer começa o andar 2 em '+await ev("W.bio"),await ev("G.st==='play'&&G.floor===1&&W.bio!=='cripta'"))
        d0=await ev("G.dist");await g.keyboard.press('Minus');d1=await ev("G.dist");await g.keyboard.press('Equal');ok(f'câmera afasta e aproxima {d0} {d1}',d1>d0 and await ev("G.dist")==d0)
        r=await ev("(()=>{P.hp=P.hpM;for(const e of En)e.npcCalm=1;if(!W.traps.length)trapAt(P.x+2,P.z);for(const t of W.traps){P.x=t.x;P.z=t.z;P.st='free';P.inv=0;t.hit=0;const h=P.hp;t.t=2.3;for(let i=0;i<20;i++){P.x=t.x;P.z=t.z;updTraps(1/60)}if(P.hp<h)return true}return false})()");ok('armadilha fere',r)
        r=await ev("(()=>{const s=W.sec;if(!s)return 'sem';const a=floorAt(cellOf(s.x),cellOf(s.z));breakPots(s.x,s.z,1);breakPots(s.x,s.z,1);return !a&&floorAt(cellOf(s.x),cellOf(s.z))})()");ok('parede falsa cai: '+str(r),bool(r))
        r=await ev("(()=>{UI.close();const m=P.hpM,o=[];for(let n=0;n<2;n++){P.hp=1;P.inv=0;P.guard=0;P.st='free';hurtP(9999,{x:P.x,z:P.z-1});STP(200);o.push(document.querySelector('#modal h2').textContent+P.tries);UI.t0=0;document.querySelector('#modal .btn.go').click();STP(3)}return [o.join(),P.st,P.hp<m&&P.hp===P.hpM,P.wear,Math.hypot(P.x-W.st.x,P.z-W.st.z)<2]})()");ok('duas quedas: '+str(r),r[0]=='Você caiu2,Você caiu1' and r[1]=='free' and r[2] and r[3]==2 and r[4])
        r=await ev("(()=>{P.hp=1;P.inv=0;P.guard=0;P.st='free';hurtP(9999,{x:P.x,z:P.z-1});STP(260);return P.st+' '+document.querySelector('#modal h2').textContent+' '+(localStorage.getItem('veupx.save')===null)})()");ok('terceira queda perde o personagem: '+r,'desfez true' in r)
        await ev("UI.close();newRun('mago','humano')");r=await ev("(()=>{P.eq.arma=mkItem({slot:'arma',type:'cajado',rar:0,first:1});recompute();let e,ang;for(const q of En){if(q.boss||q.npcCalm||q.asleep)continue;ang=[0,1.57,3.14,4.71].find(a=>floorAt(cellOf(q.x+Math.sin(a)*3),cellOf(q.z+Math.cos(a)*3))&&los(q.x,q.z,q.x+Math.sin(a)*3,q.z+Math.cos(a)*3));if(ang!==undefined){e=q;break}}P.x=e.x+Math.sin(ang)*3;P.z=e.z+Math.cos(ang)*3;collide(P,P.r);e.st='chase';let tired=0,back=0,max=e.staM;P.hpM=P.hp=9999;for(let i=0;i<60*40&&!tired;i++){P.hp=9999;step(1/60);if(G.pause)UI.close();if(e.tired)tired=1}return [tired,Math.round(e.sta),max]})()");ok('inimigo cansa: '+str(r),r[0]==1)
        r=await ev("(()=>{const e=En.find(e=>alive(e)&&!e.boss&&e.st!=='idle')||En.find(e=>alive(e)&&!e.boss);e.st='chase';e.trail=[[e.x,e.z]];P.x=W.bc.x;P.z=W.bc.z+30;G.warden.npcCalm=1;P.x=e.x+200;for(let i=0;i<60*6&&e.st!=='back'&&e.st!=='idle';i++)updE(e,1/60);return e.st})()");ok('inimigo desiste: '+r,r in('back','idle'))
        await ev("P.x=W.st.x;P.z=W.st.z;NPC.go({id:'odo',name:NPC.D.odo[0],mem:{}})");ok('conversa mostra retrato',await ev("!!document.querySelector('#modal.talking .tk img.bust')"));await ev("UI.close()")
        er=await ev("(()=>{UI.close();toPick();let n=0;for(const r in RACE)for(const c of ['guerreiro','mago','barbaro']){pr=r;drawPick(c);n++}for(const c in CLS){drawPick(c);n++}return n})()");ok(f'escolhas montadas sem erro ({er})',er>0)
        t=await new(viewport={'width':844,'height':390},has_touch=True,is_mobile=True);tv=t.evaluate
        await t.tap('#title .go');await t.wait_for_timeout(500);await t.tap('#cena .pl');await t.wait_for_timeout(300);ok('toque: começa',await tv("G.st")=='play');await tv("newRun('guerreiro','humano');STP(5)");ok('toque: botões visíveis',await t.is_visible('#tA'))
        cdp=await t.context.new_cdp_session(t);a=await tv("[P.x,P.z]");await cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':110,'y':280,'id':1}]});await cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':110,'y':235,'id':1}]});await tv("STP(30)");c=await tv("[P.x,P.z]");ok('toque: alavanca anda '+str([round(c[i]-a[i],1) for i in(0,1)]),a!=c)
        bx=await t.locator('#tD').bounding_box();await cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':110,'y':235,'id':1},{'x':bx['x']+20,'y':bx['y']+20,'id':2}]});await tv("STP(1)");ok('toque: esquiva andando (2 dedos)',await tv("P.st")=='roll');await cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});await tv("STP(60)")
        await t.tap('#tA');await tv("STP(1)");ok('toque: ataque',await tv("P.st")=='atk')
        await b.close()
asyncio.run(main())
