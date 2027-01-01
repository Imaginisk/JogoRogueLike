/* ===== JORNADA: desafio do sino, dicas de quem começa, a cela (o que fica entre as vidas), equilíbrio, sons que faltavam ===== */
/* ---- sala do sino: tranca, três ondas, prêmio garantido ---- */
function sinoGeo(){return cached('sino',()=>{const b=PB();PACK.Build.D=1;for(const x of[-1.05,1.05]){b.rod([x,0,0],[x*.92,2.5,0],.13,.10,'#4a3a2e',5,8);b.rock(x,.12,0,.34,.2,.34,PACK.shade('#6a6660',.9),0,2)}b.rod([-1.2,2.45,0],[1.2,2.45,0],.12,.12,'#4a3a2e',5,8);b.rings([[0,1.05,0,.52,.52],[0,1.12,0,.50,.50],[0,1.3,0,.40,.40],[0,1.7,0,.31,.31],[0,1.95,0,.24,.24],[0,2.06,0,.10,.10]],'#8a6a34',2,16);b.rings([[0,1.03,0,.55,.55],[0,1.09,0,.55,.55]],'#c89a4a',2,16);b.gem(0,1.0,0,.10,.13,.10,'#3a3430',2);b.rod([0,2.05,0],[0,2.4,0],.05,.05,'#3a3430',2,6);PACK.Build.D=0;return packGeo([{v:b.v}])})}
function cercar(R){W.lock=R;W.smoke=[];const M=veuM(0xc89aff);for(const[i,j]of R.cells)for(const[a,b,ry]of[[1,0,PI/2],[-1,0,PI/2],[0,1,0],[0,-1,0]]){const q=W.grid.F.get(ck(i+a+2000,j+b+2000));if(q!==undefined&&q!==R.id&&floorAt(i+a,j+b)){const m=new T.Mesh(cached('veuG',()=>{const g=new T.PlaneGeometry(2.1,2.6);g.translate(0,1.3,0);return g}),M);m.userData.keep=1;m.position.set(i*CS+a,0,j*CS+b);m.rotation.y=ry;m.renderOrder=4;worldG.add(m);W.smoke.push(m)}}}
function abrir(){W.lock=null;for(const m of W.smoke||[])worldG.remove(m);W.smoke=[]}
function sinoEm(p){const m=new T.Mesh(sinoGeo(),DMAT);m.userData.keep=1;m.castShadow=m.receiveShadow=true;m.scale.setScalar(1.25);m.position.set(p.x,0,p.z);m.rotation.y=.78;worldG.add(m);sigil(p.x,p.z,2.6,0xc89aff,3);addIt({x:p.x,z:p.z,r:2.6,solid:.7,k:'sino',l:'Tocar o sino (três ondas, prêmio raro)',m,f(o){o.dead=1;W.prova={R:p.R,n:0,t:1.2,x:p.x,z:p.z};cercar(p.R);amostra('magia',.8,{r:.5});amostra('metal',1.2,{r:.45});G.shake=.4;wave(p.x,p.z,9,0xc89aff,1);banner('O sino chama','Três ondas. Ninguém sai até o fim.');fala('Eu tinha que mexer nisso.',{ja:1})}})}
function updProva(dt){const v=W.prova;if(!v||v.fim)return;if(P.st==='dead'){for(const e of En)if(e.prova&&!e.dead&&!e.gone){e.gone=1;scene.remove(e.rig.g)}En=En.filter(e=>!e.gone);W.prova=null;abrir();sinoEm({x:v.x,z:v.z,R:v.R});return}if(En.some(e=>e.prova&&alive(e)))return;if((v.t-=dt)>0)return;
 if(v.n>=3){v.fim=1;abrir();stress(-20);banner('Silêncio','O sino deve uma a você.');amostra('perf',1);sfx('level');chestV(v.x+1.8,v.z+1.8,PI*.25,3);UI.boons('O sino retribui','Uma bênção de quem não fugiu.');return}
 v.n++;v.t=1.4;const c=2+v.n+(W.n>2?1:0);for(let i=0;i<c;i++){const a=i/c*6.283+rnd(.6),d=rnd(3.6,5);let x=v.x+Math.sin(a)*d,z=v.z+Math.cos(a)*d;if(W.grid.F.get(ck(cellOf(x)+2000,cellOf(z)+2000))!==v.R.id){const[q,w]=pick(v.R.cells);x=q*CS;z=w*CS}const e=mkEnemy(pick(W.ew),x,z,v.n===3&&!i?{elite:pick(ELITE)}:{});e.prova=1;e.hp=e.hpM*=.8;e.D={...e.D,xp:e.D.xp*.4,mat:null,food:null};collide(e,e.r);e.st='chase';e.cd=rnd(1.2,2.6);sigil(e.x,e.z,1.1,0xc89aff,1);fleck(e.x,.8,e.z,10,0xc89aff,{sp:2,up:4,l:.7})}amostra('metal',.9,{r:.5+v.n*.08});toast(`Onda ${v.n} de 3`,'#c9a8ff')}
{const st=step;step=function(dt){st(dt);if(W?.grid&&G.st==='play')updProva(dt)};
 /* quem está preso na prova não desiste */const ue=updE;updE=function(e,dt){if(e.prova){e.hx=e.x;e.hz=e.z;e.lost=0}ue(e,dt)};
 const sf=startFloor;startFloor=function(n,s){sf(n,s);for(const p of W.pois)if(p.k==='prova')sinoEm(p)}}
/* sinais no mapa: o jogador escolhe para onde ir */
{const m0=HUD.map;HUD.map=function(){m0.call(this);if(!W.grid)return;const c=mapC,S=316,k=S/2/21,f=[Math.sin(G.yaw),Math.cos(G.yaw)];for(const p of W.pois){if(p.k==='segredo'&&!W.found)continue;const R=W.L.rooms.find(q=>q.ci*CS===p.x&&q.cj*CS===p.z);if(!R||!R.cells.some(([i,j])=>W.seen.has(ck(i+2000,j+2000))))continue;const L={tesouro:['#f0d48a','T'],mercado:['#ffc060','$'],npc:['#8ac4f0','?'],altar:['#c987e8','+'],fogo:['#ff9a4a','F'],prova:['#c9a8ff','S'],segredo:['#f0d48a','!']}[p.k];if(!L)continue;let dx=p.x-P.x,dz=p.z-P.z,x=(-dx*f[1]+dz*f[0])*k,y=-(dx*f[0]+dz*f[1])*k;const d=Math.hypot(x,y);if(d<30)continue;if(d>S/2-24){x*=(S/2-24)/d;y*=(S/2-24)/d}c.font='800 26px "Alegreya Sans",sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineWidth=6;c.strokeStyle='#0a0708';c.strokeText(L[1],S/2+x,S/2+y);c.fillStyle=L[0];c.fillText(L[1],S/2+x,S/2+y)}}}
/* ---- dicas: aparecem quando fazem sentido, uma vez na vida ---- */
const K=(...k)=>k.map(q=>`<kbd>${nomeK(q)}</kbd>`).join(' ');
const DIC={
andar:[()=>TCH?'Arraste o lado esquerdo da tela para andar.':PAD.on?'Alavanca esquerda para andar.':`${K('↑','←','↓','→')} para andar.`,()=>G.t0F>2,()=>hyp(P.vx,P.vz)>1],
corpo:[()=>TCH?'Chegue perto do corpo e toque no botão de interagir.':`Chegue perto do corpo caído e aperte ${K('E')}.`,()=>!P.eq.arma&&G.t0F>7,()=>!!P.eq.arma],
bater:[()=>TCH?'Toque na espada para bater. Segure para continuar.':`${K('Espaço')} para bater. Segure para continuar batendo.`,()=>P.eq.arma&&perto(7),()=>P.combo>2],
rolar:[()=>TCH?'O chão acendeu: saia dali ou role.':`O chão acendeu: saia dali ou role com ${K('Shift')}.`,()=>En.some(e=>alive(e)&&e.act&&hyp(e.x-P.x,e.z-P.z)<6),()=>P.st==='roll'],
habil:[()=>TCH?'A habilidade gasta éter, o globo azul. Toque no ícone dela.':`${K(SKK[0])} usa a habilidade. Ela gasta éter, o globo azul.`,()=>perto(8)&&P.kills>0&&P.mn>skillAt(0)?.c,()=>P.st==='cast'],
vigor:[()=>'A barra amarela é o seu vigor. Vazia, você não bate nem rola. Os inimigos têm uma igual: bata quando eles ofegarem.',()=>P.sta<14,()=>P.sta>P.stM*.8],
frasco:[()=>TCH?'Toque no frasco para se curar.':`${K('F')} bebe um frasco de cura. Beba longe dos inimigos.`,()=>P.hp<P.hpM*.5&&P.flask>0,()=>P.st==='drink'],
pesado:[()=>TCH?'O golpe pesado quebra a guarda de escudos.':`${K('S')} é o golpe pesado. Quebra a guarda e derruba escudos.`,()=>P.kills>3&&perto(6),()=>P.heavy],
defesa:[()=>TCH?'Segure o escudo para defender. No instante do golpe, você apara, atordoa e ganha um contragolpe.':`Segure ${K('Ctrl')} para defender. No instante do golpe, você apara, atordoa e ganha um contragolpe.`,()=>P.kills>6&&perto(6),()=>P.guard],
mochila:[()=>TCH?'Você achou algo melhor. Abra a mochila.':`Você achou algo melhor. ${K('Tab')} abre a mochila.`,()=>P.melhor&&!P.fight,()=>G.pause],
comida:[()=>'Isso é comida. Cozinhe no acampamento: prato bem feito acalma a mente e fortalece o próximo andar.',()=>Object.values(P.ing||{}).some(v=>v>0),()=>0],
mapa:[()=>'As letras no mapa são salas: T tesouro, F fogueira, S sino, $ loja, + altar. Entrar vale a pena, mas ninguém obriga.',()=>G.t0F>50&&!P.fight,()=>0],
mente:[()=>'O estresse passou de 60. Acima de 70 aparecem vultos que ferem a mente. Descanse numa fogueira ou mate os vultos.',()=>100-P.luc>60,()=>0],
nivel:[()=>'Um nível está pronto. Ele só chega quando você dorme no acampamento.',()=>readyLv().n>0&&!P.fight,()=>0],
guardiao:[()=>'Guardiões trancam a sala. Decore o golpe, saia, bata duas vezes, saia de novo.',()=>!!G.boss,()=>0],
sino:[()=>'O sino tranca a sala e chama três ondas. Quem fica de pé leva um item raro e uma bênção.',()=>It.some(o=>o.k==='sino'&&!o.dead&&hyp(o.x-P.x,o.z-P.z)<9),()=>0]};
const perto=r=>En.some(e=>alive(e)&&!e.npcCalm&&!e.asleep&&hyp(e.x-P.x,e.z-P.z)<r);
META.dic||(META.dic=[]);
{const E=$('#dica');let at=null,t=0,cd=1.5,ck0=0;G.t0F=0;const st=step;step=function(dt){st(dt);if(!P||G.st!=='play')return;G.t0F+=dt;if(!OPT.dicas||P.st==='dead'){if(at){at=null;E.classList.remove('on')}return}
  if(at){t+=dt;if(t>1.6&&DIC[at][2]()||t>11){META.dic.push(at);saveMeta();at=null;cd=2.2;E.classList.remove('on')}return}if((cd-=dt)>0||(ck0-=dt)>0)return;ck0=.3;for(const k in DIC)if(!META.dic.includes(k)&&DIC[k][1]()){at=k;t=0;E.innerHTML=DIC[k][0]();E.classList.add('on');amostra('clique',.4);break}};
 const sf=startFloor;startFloor=function(n,s){G.t0F=0;P.melhor=0;sf(n,s)}}
/* ---- equilíbrio (medido em partidas automáticas, ver PROGRESSO.md) ---- */
{const mk=mkEnemy;mkEnemy=function(k,x,z,o={}){const e=mk(k,x,z,o),n=W.n;e.dmg*=e.boss?[1,.98,1.0,1.12,.9][n]??.9:[1.05,1.02,1.02,1.34,1.32][n]??1.32;e.hp=e.hpM*=e.boss?[1.1,1.3,1.75,2.35,2.3][n]??2.3:[1,1.08,1.3,1.6,1.85][n]??1.85;return e}}
/* ---- sons que faltavam ---- */
{const ks=(n,f)=>{const o=window[n];return o};const m0=UI.menu,c0=UI.close,b0=breakPots;UI.menu=function(t,k){if(!k)amostra('abre',.5);m0.call(this,t,k)};UI.close=function(){if(!mo.classList.contains('hide'))amostra('fecha',.35);c0.call(this)};
 breakPots=function(x,z,r){const n=W.pots?.filter?.(p=>!p.dead&&!p.gone).length;b0(x,z,r);if(W.pots?.filter?.(p=>!p.dead&&!p.gone).length<n)amostra('vaso',.8,{x,z})};
 const gh=guardHit;guardHit=function(d,s,o){const v=P.sta,r=gh(d,s,o);if(P.sta<v)amostra('escudo',.9,{x:P.x,z:P.z});return r};
 const ec=UI.eco;UI.eco=function(i){amostra('pagina',.7);ec.call(this,i)};
 const st=status;status=function(e,s,t){const n=e.stt[s];st(e,s,t);if(!n)amostra({burn:'fogo',freeze:'gelo'}[s]||'',.35,{x:e.x,z:e.z})}}
{const o=UI.open,g=goCamp;UI.open=function(...a){$('#dica').classList.add('nao');return o.apply(this,a)};const c=UI.close;UI.close=function(){c.call(this);if(G.st==='play')$('#dica').classList.remove('nao')};goCamp=function(l){$('#dica').classList.add('nao');$('#fala').classList.remove('on');g(l)};const s=startFloor;startFloor=function(n,q){$('#dica').classList.remove('nao','on');s(n,q)}}
/* na sala do sino o prêmio vem no fim: os inimigos chamados não largam itens */
{const d0=drop,k0=killE;let q=0;drop=function(k,x,z,v){if(q&&k!=='gold')return;d0(k,x,z,v)};killE=function(e){q=e.prova&&!e.boss?1:0;k0(e);q=0}}
{const t=toTitle;toTitle=function(){$('#dica').classList.add('nao');$('#fala').classList.remove('on');$('#louco').style.opacity=0;t()}}
