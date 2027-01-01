"""Teclas à escolha, controle, contragolpe, reações, atiradores, avisos e alcance. uso: refino.py [andares por bioma]"""
import asyncio,sys
from playwright.async_api import async_playwright
N=int(sys.argv[1]) if len(sys.argv)>1 else 6
F="window.STP=(n)=>{for(let i=0;i<n;i++){if(!G.pause)step(1/60);updCam(1/60,1/60)}HUD.upd(.01)};renderAll=()=>{};CENA.toca=async()=>{}"
falhas=0
async def main():
    global falhas
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        g=await b.new_page(viewport={'width':1200,'height':700});g.set_default_timeout(0);ev=g.evaluate
        def err(e):
            global falhas
            falhas+=1;print('ERR',e,(e.stack or '')[:500])
        g.on('pageerror',err)
        def ok(n,v):
            global falhas
            falhas+=not v;print(('PASSOU ' if v else 'FALHOU ')+n)
        await g.add_init_script("window.requestAnimationFrame=f=>1;window.__P=null;navigator.getGamepads=()=>window.__P?[window.__P]:[]")
        await g.goto('file:///home/claude/veu-das-cinzas/dist/VeuDasCinzas.html');await g.wait_for_timeout(2500);await ev(F)
        ok('menu mostra as setas',await ev("/↑/.test($('#kdt').textContent)&&/Espaço/.test($('#kdt').textContent)"))
        await ev("novaCampanha();newRun('guerreiro','humano');P.eq.arma=mkItem({slot:'arma',type:'espada',rar:0,first:1});recompute();equipLook();for(const e of En)e.npcCalm=1;UI.close();STP(5)")
        pos=lambda:ev("[P.x,P.z]")
        async def segura(k,n=20):
            a=await pos();await g.keyboard.down(k);await ev(f"STP({n})");await g.keyboard.up(k);await ev("STP(2)");c=await pos();return abs(a[0]-c[0])+abs(a[1]-c[1])
        ok('de fábrica, W não anda',await segura('KeyW')<.01);ok('de fábrica, seta anda',await segura('ArrowDown')>.5)
        # troca pelo menu de opções
        await ev("opcoes('controles');UI.t0=-1e9");await ev('UI.t0=-1e9');await g.click('button:has-text("WASD")');await ev("UI.close()")
        for k in ['KeyW','KeyS','KeyD','KeyA']:ok('WASD: '+k+' anda',await segura(k)>.4)
        ok('WASD: setas ainda andam',await segura('ArrowUp')>.3)
        await ev("P.sta=P.stM;STP(60)");await g.keyboard.press('KeyS');await ev("STP(1)");ok('WASD: S não bate',await ev("P.st")=='free')
        await g.keyboard.press('KeyJ');await ev("STP(1)");ok('WASD: J bate',await ev("P.st==='atk'&&!P.heavy"));await ev("STP(90);P.sta=P.stM")
        await g.keyboard.down('KeyJ');await ev("STP(75)");ok('WASD: segurar J continua',await ev("P.combo>1||P.st==='atk'"));await g.keyboard.up('KeyJ');ok('WASD: soltar J para',await ev("!IN.keys.Space"));await ev("STP(90);P.sta=P.stM")
        await g.keyboard.press('KeyV');await ev("STP(1)");ok('WASD: V golpe pesado',await ev("P.st==='atk'&&!!P.heavy"));await ev("STP(120);P.sta=P.stM")
        await g.keyboard.press('Space');await ev("STP(1)");ok('WASD: Espaço rola',await ev("P.st")=='roll');await ev("STP(60);P.sta=P.stM")
        await g.keyboard.down('KeyC');await ev("STP(3)");ok('WASD: C defende',await ev("P.guard"));await g.keyboard.up('KeyC');await ev("STP(3)");ok('WASD: soltar C baixa a guarda',not await ev("P.guard"))
        ok('painel e avisos mostram as teclas novas',await ev("$('#s0 .k').textContent==='1'&&K('S').includes('>V<')&&/W/.test($('#kdt').textContent)"))
        # troca de uma tecla só
        await ev("opcoes('controles');UI.t0=-1e9");await ev('UI.t0=-1e9');await g.click('.tk2 button:has-text("Frasco")');await g.keyboard.press('KeyT');ok('troca uma tecla',await ev("teclaDe('frasco')==='KeyT'&&!CAP"))
        await ev('UI.t0=-1e9');await g.click('.tk2 button:has-text("Interagir")');await g.keyboard.press('KeyT');ok('conflito troca as duas',await ev("teclaDe('interagir')==='KeyT'&&teclaDe('frasco')==='KeyE'"))
        await ev('UI.t0=-1e9');await g.click('.tk2 button:has-text("Defender")');await g.keyboard.press('ControlLeft');ok('recusa Ctrl com W',await ev("teclaDe('defender')==='KeyC'&&/fecha a aba/.test(bx.textContent)"))
        await ev('UI.t0=-1e9');await g.click('.tk2 button:has-text("Defender")');await g.keyboard.press('Escape');ok('Esc cancela sem fechar',await ev("!CAP&&!!G.pause"))
        await ev('UI.t0=-1e9');await g.click('button:has-text("Voltar ao padrão")');ok('volta ao padrão',await ev("teclaDe('frasco')==='KeyF'"));await ev('UI.t0=-1e9');await g.click('.opl button:has-text("Setas")');ok('volta às setas',await ev("teclaDe('cima')==='ArrowUp'"));await ev("UI.close();STP(5)")
        # controle
        PD="(ax,bt={})=>{window.__P={connected:true,axes:ax,buttons:Array.from({length:17},(_,i)=>({pressed:!!bt[i],value:bt[i]?1:0}))}}"
        async def pad(ax='[0,0]',bt='{}',n=1):await ev(f"({PD})({ax},{bt});STP({n})")
        await ev('P.x=W.st.x;P.z=W.st.z;P.st="free";STP(2)');a=await pos();await pad('[0,-1]','{}',20);c=await pos();ok('controle: alavanca anda',abs(a[0]-c[0])+abs(a[1]-c[1])>.3);await pad('[0,0]','{}',3);a=await pos();await ev("STP(5)");ok('controle: soltar para',await pos()==a)
        ok('controle: avisos mudam',await ev("PAD.on&&nomeK('Espaço')==='X'"));await ev("P.sta=P.stM");await pad(bt='{2:1}',n=2);ok('controle: X bate',await ev("P.st")=='atk');await pad(n=90);await ev("P.sta=P.stM")
        await pad(bt='{1:1}',n=2);ok('controle: B rola',await ev("P.st")=='roll');await pad(n=60);await pad(bt='{4:1}',n=3);ok('controle: LB defende',await ev("P.guard"));await pad(n=3);ok('controle: soltar LB',not await ev("P.guard"))
        await ev("P.known=['guerreiro:0'];P.slots=['guerreiro:0',null,null,null];P.mnM=P.mn=200;P.cd=[0,0,0,0];P.sta=P.stM");await pad(bt='{7:1}');await pad(bt='{7:1,2:1}',n=3);ok('controle: RT+X habilidade',await ev("P.cd[0]>0"));await pad(n=90)
        await pad(bt='{9:1}');ok('controle: Start pausa',await ev("!!G.pause"));await pad();f0=await ev("document.activeElement.textContent");await pad(bt='{13:1}');await pad();await pad(bt='{13:1}');ok('controle: navega no menu',await ev("bx.contains(document.activeElement)"));await pad();await pad(bt='{1:1}');ok('controle: B fecha',not await ev("!!G.pause"));await pad();await ev("window.__P=null;STP(2)");ok('controle desligado solta tudo',await ev("!PAD.on&&!IN.hold&&!IN.guard&&nomeK('Espaço')==='Espaço'"))
        # combate
        r=await ev("""(()=>{const o={};const mk=()=>{const e=mkEnemy('sen',P.x,P.z+1.5,{});e.npcCalm=0;e.hp=e.hpM=1e6;e.D={...e.D,shield:0};e.st='chase';e.cd=99;return e};P.st='free';P.inv=0;P.yaw=0;P.crit=-1;const e=mk();
          const med=c=>{let t=0;for(let i=0;i<60;i++){P.contra=c?G.t+1:0;e.po=0;e.st='chase';t+=hurtE(e,100,{basic:1,po:0})}return t/60};const m0=med(0),m1=med(1);o.razao=m1/m0;
          P.contra=0;P.guard=1;P.gT=G.t;P.sta=P.stM;const h=P.hp;hurtP(20,e,{});o.apara=P.contra>G.t&&P.hp===h;P.contra=0;P.guard=0;P.inv=.3;P.st='roll';P.perf=0;hurtP(20,e,{});o.esq=P.contra>G.t;P.st='free';P.inv=0;
          P.contra=0;e.stt={};e.reaT=0;e.st='chase';const v=e.hp;status(e,'poison',3);status(e,'burn',3);STP(3);o.rea=e.hp<v&&!e.stt.poison&&!e.stt.burn;const v2=e.hp;status(e,'poison',3);status(e,'burn',3);o.pausa=e.stt.poison>0;
          let dev=0;const sh=shoot;shoot=q=>{if(!q.foe)dev=1;return sh(q)};P.guard=1;P.gT=G.t;P.yaw=0;P.inv=0;shoot({foe:1,src:e,x:P.x,z:P.z+.6,yaw:Math.PI,d:10,spd:8,col:0xff0000,r:.35,rng:20});IN.guard=1;P.gO=1;updProj(1/60);STP(2);o.devolve=!!dev;shoot=sh;IN.guard=0;e.gone=1;scene.remove(e.rig.g);return o})()""")
        print(r);ok('contragolpe dói quase o dobro',1.7<r['razao']<2.1);ok('aparar abre contragolpe',r['apara']);ok('esquiva perfeita abre contragolpe',r['esq']);ok('fogo com veneno reage e consome',r['rea']);ok('reação tem pausa',r['pausa']);ok('aparar tiro devolve',r['devolve'])
        # atirador atrás de pilar
        r=await ev("""(()=>{for(const e of En){e.gone=1;scene.remove(e.rig.g)}En=[];const o=[];for(const s of [3,5,8,13,21,34]){startFloor(1,s);for(const e of En){e.gone=1;scene.remove(e.rig.g)}En=[];const R=W.L.rooms.filter(q=>q.cells.length>20)[0];P.x=R.ci*CS-3.5;P.z=R.cj*CS;collide(P,P.r);const c={x:R.ci*CS,z:R.cj*CS,r:.8,h:4};W.col.push(c);const e=mkEnemy('aco',R.ci*CS+3.5,R.cj*CS);collide(e,e.r);e.st='chase';e.cd=0;P.hpM=P.hp=1e6;const ini=tiroLivre(e,P);let t=-1;for(let i=0;i<600;i++){P.inv=9;step(1/60);if(t<0&&tiroLivre(e,P))t=i/60}o.push([ini,t])}return o})()""");print('atiradores',r);ok('atirador sai de trás do pilar',all(t>=0 and t<6 for i,t in r if not i))
        r=await ev("(()=>{for(const e of En){e.gone=1;scene.remove(e.rig.g)}En=[];P.st='free';P.hp=P.hpM;const a=P.ing.erva||0;foodAt(P.x+2,P.z,'cripta','erva');STP(60);return (P.ing.erva||0)-a})()");ok('ingrediente perto vem até a mão',r==1)
        # avisos
        ok('cor dos avisos',await ev("""(()=>{OPT.aviso='ceu';const w=warn('circ',P.x,P.z,0,2);const c=w.g.children.some(q=>q.material.fragmentShader?.includes('1.25)'));w.upd(.5);w.end();OPT.aviso='fogo';return c&&!fxG.children.includes(w.g)})()"""))
        r=await ev(f"""(async()=>{{let t=0,a=0,d=0,mx=0;const s0=soltaPresos;soltaPresos=()=>0;for(const b of PED)for(let k=0;k<{N};k++){{const n=b==='cripta'?0:b==='corte'?4:1+k%3;G.ord=['cripta','brejo','luar','ermo','corte'];G.ord[n]=b;startFloor(n,900+k*53);const R=alcance();for(const o of It)if(o.k==='ing'){{t++;if(!R.tem(o.x,o.z,o.r-.15))a++}}const q=performance.now();s0();mx=Math.max(mx,performance.now()-q);const R2=alcance();for(const o of It)if(o.k==='ing'&&!R2.tem(o.x,o.z,o.r-.15))d++;await 0}}return [t,a,d,Math.round(mx)]}})()""");print('ingredientes, presos antes, presos depois, ms',r);ok('nenhum ingrediente preso',r[2]==0)
        await b.close();print('FALHAS',falhas);sys.exit(falhas>0)
asyncio.run(main())
