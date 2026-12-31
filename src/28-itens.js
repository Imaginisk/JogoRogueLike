/* ===== ITENS QUE MUDAM O JEITO DE JOGAR: runas, comparação clara, loja no acampamento ===== */
/* runa: [nome, espaço, o que faz]. O efeito mora nos ganchos logo abaixo. */
const RUNA={
nevasca:['da Nevasca','arma','O terceiro golpe da sequência congela.'],
estouro:['do Estouro','arma','Golpe crítico acerta também quem está em volta do alvo.'],
eco:['do Eco','arma','Depois de usar uma habilidade, o próximo golpe causa o dobro.'],
emboscada:['da Emboscada','arma','+70% de dano em inimigo com a vida cheia.'],
trovao:['do Trovão','arma','A cada 5 acertos, um raio salta entre três inimigos.'],
coveiro:['do Coveiro','arma','A cada 7 mortes, um esqueleto luta por você durante 30 s.'],
sede:['da Sede','arma','Matar com golpe pesado devolve um frasco. Uma vez a cada 20 s.'],
delirio:['do Delírio','elmo','Quanto mais estresse, mais dano: até +40%.'],
jejum:['do Jejum','elmo','Com fome acima de 50%, +25% de dano.'],
contra:['do Contragolpe','elmo','Aparar zera a recarga da habilidade mais demorada.'],
vigia:['do Vigia','elmo','+25% de dano com a vida acima de 80%.'],
casca:['da Casca','peito','Depois de 6 s sem apanhar, o próximo golpe sofrido causa metade.'],
brasas:['das Brasas','peito','Inimigos colados em você pegam fogo.'],
tumba:['da Tumba','peito','Abaixo de 40% da vida, um golem de osso se levanta para ajudar. Recarga de 60 s.'],
folego:['do Fôlego','peito','Sem vigor, os golpes gastam vida em vez de parar.'],
rastro:['do Rastro','botas','Rolar deixa uma explosão de fogo para trás.'],
geada:['da Geada','botas','Esquiva perfeita congela todos em volta.'],
pressa:['da Pressa','botas','Matar dá +30% de velocidade por 4 s.'],
fumaca:['da Fumaça','botas','Rolar esconde você: o próximo golpe causa o triplo. Recarga de 9 s.'],
ganancia:['da Ganância','anel','Cada 100 de ouro no bolso dá +2% de dano, até +30%.'],
sangue:['do Sangue','anel','Sem éter, as habilidades gastam vida.'],
frasco:['do Frasco','anel','Beber um frasco solta uma onda de luz que fere e empurra.'],
gemeo:['do Gêmeo','anel','A primeira habilidade usada em cada luta não tem recarga.'],
gula:['da Gula','amuleto','Refeições dão 50% mais efeito.'],
calmaria:['da Calmaria','amuleto','Matar um inimigo de elite tira 25 de estresse e cura 20%.'],
relampago:['do Relâmpago','amuleto','Rolar na hora certa solta um raio em cadeia.'],
sorte:['da Sorte','amuleto','Baús trazem um item a mais.']};
const temR=k=>!!P?.run?.has(k);
const CORR='#7ad8ff';
/* adjetivo no gênero e número da peça */
const concorda=(b,a)=>{if(/^d[oa] /.test(a))return a;const w=b.split(' ')[0],f=/(a|as|lança|foice|maça)$/i.test(w)&&!/^(Mapa)$/.test(w)||/^Foice$/i.test(w),p=/s$/.test(w);if(f)a=a.replace(/o$/,'a');if(p)a=a.replace(/([ao])$/,'$1s').replace(/z$/,'zes').replace(/el$/,'éis').replace(/al$/,'ais');return a};
{const m0=mkItem;mkItem=function(o={}){if(o.slot==='arma'&&!o.type||!o.slot&&Math.random()<.3)o={...o,slot:o.slot||'arma',type:o.type||(Math.random()<.85?pick(CLS[P.cls].wpn):undefined)};const it=m0(o),c=CLS[P.cls];if(it.rar<4){/* atributos que servem para esta classe */
  const ruim=k=>ATR[k]&&k!==c.main&&k!=='con'||k==='sumd'&&!usaInv()||k==='gold';for(const k of Object.keys(it.m))if(ruim(k)){const v=it.m[k];delete it.m[k];let n;const L=[c.main,'hp','crit','aspd','cdr','ls','armor','spell','dmg'].filter(q=>!it.m[q]);n=pick(L);const[a,b]=AFX[n];it.m[n]=Math.max(1,Math.round((a+rnd(b))*(1+(it.lv-1)*.22)))}
  /* menos linhas, números que se sentem */const L=Object.keys(it.m).filter(k=>k!=='armor'||it.slot!=='peito'&&it.slot!=='elmo'&&it.slot!=='botas');if(it.rar>=2&&L.length>it.rar-1)delete it.m[pick(L)];for(const k in it.m)if(!ATR[k])it.m[k]=k==='ls'?Math.round(it.m[k]*15)/10:Math.round(it.m[k]*(k==='armor'?1.25:1.75))}
  {const f=Object.keys(it.m).find(k=>PRE[k]&&(k!=='armor'||Object.keys(it.m).length<2)),b=it.rar<4&&(it.slot==='arma'?VAR[it.type]?.find(v=>v[0]===it.sk)?.[1]:ARMK[it.slot]?.find(v=>v[1]===it.sk)?.[0]);if(b)it.n=b+(f&&it.rar?' '+concorda(b,PRE[f]):'')}
  if(o.run||it.rar>=2&&Math.random()<[0,0,.7,1,0][it.rar]||it.rar===1&&Math.random()<.12){const L=Object.keys(RUNA).filter(k=>RUNA[k][1]===it.slot);it.run=o.run||pick(L);it.n=(it.rar===4?it.n:it.n.replace(/ (Cruel|Rúnic\w+|Afiad\w+|Letal|Velo\w+|Robust\w+|Etére\w+|Blindad\w+|Famint\w+|Ligeir\w+|Alad\w+|Incansáve\w+|Seren\w+|Soberan\w+|Avarent\w+|Lúcid\w+|Espinhos\w+|Crué\w+|Leta\w+|d[oa] \w+)$/,'')+' '+RUNA[it.run][0])}return it};
 const usaInv=()=>P.known?.some(i=>skRaw(i)?.fx?.some(f=>f.k==='sum'))||[0,1,2].some(i=>CLS[P.cls].sk[i].fx.some(f=>f.k==='sum'));
 const t0=itTxt;itTxt=i=>t0(i)+(i.run?`<b class="run">${RUNA[i.run][2]}</b>`:'');
 const rc=recompute;recompute=function(f){rc(f);const S=P.run||(P.run=new Set());if(!(S instanceof Set))P.run=new Set();P.run.clear();for(const s in P.eq)if(P.eq[s]?.run)P.run.add(P.eq[s].run)}}
/* ---- ganchos ---- */
const hot=(e,o)=>o&&(o.basic||o.skill)&&!o.raw;
{const he=hurtE;hurtE=function(e,d,o={}){if(!P?.run?.size||!hot(e,o))return he(e,d,o);let k=1;if(temR('emboscada')&&e.hp>=e.hpM*.999)k*=1.7;if(temR('delirio'))k*=1+.4*clamp((100-P.luc)/100,0,1);if(temR('jejum')&&P.fome>50)k*=1.25;if(temR('vigia')&&P.hp>P.hpM*.8)k*=1.25;if(temR('ganancia'))k*=1+Math.min(.3,Math.floor(P.gold/100)*.02);if(o.basic&&P.ecoN){k*=2;later(0,()=>P.ecoN=0)}
  const h0=e.hp,r=he(e,d*k,o);if(!alive(e)&&!(h0>0))return r;
  if(o.basic){if(temR('nevasca')&&P.c3&&alive(e)){status(e,'freeze',1.1);fleck(e.x,1,e.z,8,0x9adfff,{sp:3,up:3})}if(temR('trovao')&&(P.trN=(P.trN||0)+1)>=5){P.trN=0;later(.05,()=>chain(e,3,.7))}}
  if(temR('estouro')&&r>P.dmgA*1.45&&!P.estT){P.estT=1;later(.04,()=>{P.estT=0;wave(e.x,e.z,2.6,0xffd060,.3);for(const q of near(e.x,e.z,2.6,q=>q!==e))he(q,r*.5,{raw:1,fx:1})})}return r};
 const ke=killE;killE=function(e){const hv=P.st==='atk'&&P.heavy;ke(e);if(e.vulto)return;if(temR('pressa'))buff('pressa','Pressa',4,{mspd:30});if(temR('coveiro')&&(P.covN=(P.covN||0)+1)>=7){P.covN=0;summon('osso',30);toast('Alguém se levantou para ajudar',CORR)}if(temR('sede')&&hv&&G.t-(P.sedT??-99)>20&&P.flask<P.flaskMax){P.sedT=G.t;P.flask++;toast('Um frasco voltou a encher',CORR);amostra('pocao',.6)}if(temR('calmaria')&&e.elite){stress(-25);heal(P.hpM*.2)}};
 const hp=hurtP;hurtP=function(d,s,o={}){const pf=P.perf,g0=P.guard;if(temR('casca')&&P.inv<=0&&G.t-(P.lastHurt??-99)>6){d*=.5;num(P.x,P.y+2.5,P.z,'Casca','#c8b48a')}const r=hp(d,s,o);if(P.perf&&!pf){if(temR('geada')){wave(P.x,P.z,4.5,0x9adfff,.5);for(const e of near(P.x,P.z,4.5))status(e,'freeze',1.6)}if(temR('relampago')){const e=near(P.x,P.z,8)[0];if(e)chain(e,4,.9)}}
  if(r&&temR('tumba')&&P.st!=='dead'&&P.hp<P.hpM*.4&&G.t-(P.tumT??-99)>60){P.tumT=G.t;summon('golem',22);sigil(P.x,P.z,2.4,0xe8dfc0,1);toast('A tumba respondeu',CORR)}return r};
 const dg=dodge;dodge=function(){const o=P.st,x=P.x,z=P.z;dg();if(P.st!=='roll'||o==='roll')return;if(temR('rastro'))later(.18,()=>nova(x,z,2.3,P.pow*.55,{col:0xff7a2a,st:['burn',3],kb:3}));if(temR('fumaca')&&G.t-(P.fumT??-99)>9){P.fumT=G.t;buff('oculto','Oculto',2.2,{});fleck(x,.8,z,16,0x2a2432,{sp:2,up:2,sz:.3})}};
 const ct=cast;cast=function(i){const s=skillAt(i);if(!s)return ct(i);const o=P.st,m0=P.mn;let paga=0;if(temR('sangue')&&P.mn<s.c&&P.cd[i]<=0&&P.st==='free'&&P.hp>P.hpM*.15){paga=Math.min(P.hp-1,(s.c-P.mn)*.9);P.mn=s.c}ct(i);if(P.st==='cast'&&o!=='cast'){if(paga){P.hp-=paga;num(P.x,P.y+2.2,P.z,Math.round(paga),'#ff5040')}if(temR('eco'))P.ecoN=1;if(temR('gemeo')&&!P.gemU&&P.fight!==0){P.gemU=1;P.cd[i]=.3;toast('O gêmeo repete o gesto',CORR)}}else if(paga)P.mn=m0};
 const at=attack;attack=function(h){if(temR('folego')&&P.st==='free'&&P.sta<P.wp.st*(h?1.8:1)+1&&P.hp>P.hpM*.12){const c=Math.round(P.hpM*.02);P.hp-=c;P.sta=Math.min(P.stM,P.sta+P.wp.st*(h?1.8:1)+2);num(P.x,P.y+2.2,P.z,c,'#ff5040')}at(h)};
 const fk=flask;flask=function(){const n=P.flask;fk();if(P.flask<n&&temR('frasco'))later(.45,()=>nova(P.x,P.z,4,P.pow*1.1,{col:0xfff0a0,kb:8}))};
 const gd=guardHit;guardHit=function(d,s,o){const r=gd(d,s,o);if(r===true&&temR("contra")&&G.t-(P.gT??-9)<.25&&G.t-(P.ctT??-9)>1){P.ctT=G.t;let b=0;for(let i=1;i<4;i++)if(P.cd[i]>P.cd[b])b=i;P.cd[b]=0;HUD.dirty=1}return r};
 const st=step;let bT=0,sl=0;step=function(dt){st(dt);if(!P?.run?.size||G.st!=='play')return;if(temR('brasas')&&(bT-=dt)<0){bT=.7;for(const e of near(P.x,P.z,1.9)){status(e,'burn',2);spark(e.x,.9,e.z,4,0xff8a30,{up:2})}}if(P.gemU){const l=En.some(e=>alive(e)&&(e.st==='chase'||e.st==='atk'));sl=l?0:sl+dt;if(sl>3)P.gemU=0}}}
/* baú com item extra; todo baú de tesouro traz pelo menos um item com runa */
{const c0=chestV;chestV=function(x,z,ry,rar){const o=c0(x,z,ry,rar),f=o.f;o.f=function(q){f.call(this,q);amostra('bau',1);if(temR('sorte'))drop('item',x,z,mkItem({luck:30}))};return o}}
/* ---- comparar de verdade: veste em silêncio, mede e tira ---- */
function medeEq(slot,i){const o=P.eq[slot],s=[P.hp,P.sta,P.mn];P.eq[slot]=i||undefined;recompute();const w=P.wp,r={golpe:P.dmgA/w.t*P.aspd*(1+Math.min(100,P.crit)/100*(P.critd-1)),poder:P.pow*(1+.0*P.crit),vida:P.hpM,arm:P.arm,cdr:1/P.cdr,spd:P.spd,ls:P.m.ls||0};P.eq[slot]=o;if(!o)delete P.eq[slot];recompute();[P.hp,P.sta,P.mn]=s;return r}
const nota2=r=>100*(.55*Math.log(Math.max(1,r.golpe))+.45*Math.log(Math.max(1,r.poder))+.75*Math.log(r.vida*(100+Math.max(-40,r.arm))/100)+.35*Math.log(r.cdr)+.4*Math.log(r.spd))+r.ls*2.5;
score=function(i){if(!i)return 0;const b=medeEq(i.slot,null),a=medeEq(i.slot,i);return nota2(a)-nota2(b)+(i.run?9:0)+(i.boon?12:0)};
function compara(i){const a=medeEq(i.slot,P.eq[i.slot]),b=medeEq(i.slot,i),pc=(x,y)=>Math.round((y/x-1)*100),L=[['Golpes',pc(a.golpe,b.golpe),'%'],['Habilidades',pc(a.poder,b.poder),'%'],['Vida',Math.round(b.vida-a.vida),''],['Armadura',Math.round(b.arm-a.arm),''],['Recarga',pc(a.cdr,b.cdr),'%'],['Velocidade',pc(a.spd,b.spd),'%'],['Roubo de vida',Math.round((b.ls-a.ls)*10)/10,'%']].filter(q=>q[1]);return L}
const cmpTxt=i=>{const L=compara(i);return`<span class="cmp">${L.map(([n,v,u])=>`<i class="${v>0?'b':'r'}">${n} ${v>0?'+':'−'}${Math.abs(v)}${u}</i>`).join('')||'<i>Igual ao que você usa</i>'}</span>`};
/* mochila e ficha do item com a comparação no lugar do número solto */
{const m0=UI.menu;UI.menu=function(tab,keep){m0.call(this,tab,keep);if(tab!=='equip')return;const L=P.bag.slice().sort((a,b)=>score(b)-score(a)),R=[...bx.querySelectorAll('.it')].slice(Object.keys(SLOT).length);R.forEach((e,n)=>{const i=L[n];if(!i)return;const d=score(i)-score(P.eq[i.slot]);const s=e.querySelector(':scope>span:last-child');if(s){s.className='vd '+(d>4?'b':d<-4?'r':'');s.textContent=d>4?'Melhor':d<-4?'Pior':'Parecido'}e.querySelector('div').insertAdjacentHTML('beforeend',cmpTxt(i))});
  const pior=P.bag.filter(i=>score(i)-score(P.eq[i.slot])<-4&&i.rar<3);if(pior.length>1){bx.querySelector('h3:last-of-type')?.insertAdjacentHTML('afterend',`<div class="acts"><button class="btn sm" ${A(()=>{for(const i of pior)for(let n=0;n<2+i.rar;n++)addMat(pick(i.slot==='arma'||i.slot==='elmo'?['ferro','ferro','osso']:i.slot==='anel'||i.slot==='amuleto'?['essencia','ferro']:['tecido','ferro']));P.bag=P.bag.filter(i=>!pior.includes(i));amostra('metal',.8);this.menu(tab,1)})}>Desmontar os ${pior.length} piores</button></div>`)}};
 const i0=UI.item;UI.item=function(i,eq){i0.call(this,i,eq);if(!eq&&P.eq[i.slot]){const h=bx.querySelector('h3');h?.insertAdjacentHTML('beforebegin',`<h3>Se equipar</h3>${cmpTxt(i)}`)}};
 const g0=giveItem;giveItem=function(i,q){const v=!P.eq[i.slot];g0(i,q);if(v){amostra('equipa',.8);return}if(q||G.st!=='play')return;if(score(i)-score(P.eq[i.slot])>4){P.melhor=1;toast('Melhor que o seu: abra a mochila','#8fd07f')}}}
/* ---- barraca da Mirela no acampamento ---- */
function lojaNova(){const n=G.floor,S=Object.keys(SLOT).sort(()=>Math.random()-.5).slice(0,4);return{it:S.map((s,i)=>mkItem({slot:s,rar:i===0?3:i===1?2:undefined,luck:18})),pot:['cura',pick(['furia','pedra','eter','lucidez'])],ing:[...Object.keys(ING)].sort(()=>Math.random()-.5).slice(0,3),vela:0,fr:0,fz:0}}
const precoIt=i=>Math.round(itemVal(i)*(i.rar>=3?2.1:1.5)*(META.cela?.mirela?.8:1));
function loja(){const c=CAMP,L=c.loja||(c.loja=lojaNova());ACT=[];const pf=Math.round(220*(1+(P.frC||0)*.8)),pv=Math.round(120+G.floor*70),pr=Math.round(140+G.floor*60),bt=(ic,t,d,p,f,no)=>`<button class="it" ${no||P.gold<p?'disabled style="opacity:.5"':''} ${A(()=>{P.gold-=p;amostra('moeda',1);f();save();loja()})}>${ic}<div><b>${t}</b><small>${d}</small></div><b style="color:var(--gold)">${no||p}</b></button>`;
 const volta=()=>{UI.close();campDraw()};UI.open(`<div class="hd"><div><h2>Barraca da Mirela</h2><p class="sub">Você tem ${P.gold} de ouro. “Eu acampo onde o dinheiro acampa.”</p></div><button class="xx" aria-label="Fechar" ${A(volta)}>${icon('x')}</button></div>
 <h3>Peças</h3>${L.it.map(i=>bt(thImg(itThumb(i),itIc(i)),`<span style="color:${RCOL[i.rar]}">${i.n}</span>`,itTxt(i)+cmpTxt(i),precoIt(i),()=>{L.it=L.it.filter(q=>q!==i);giveItem(i,1)})).join('')||'<p class="sub">Você levou tudo.</p>'}
 <h3>Serviços</h3>${bt(icon('flask-round'),'Mais um frasco de cura','Para o resto da partida.',pf,()=>{P.flaskMax++;P.flask=P.flaskMax;P.frC=(P.frC||0)+1;L.fr=1},L.fr?'vendido':P.flaskMax>=8?'máximo':0)}${bt(icon('flame'),'Vela da alma','Uma tentativa a mais no próximo andar.',pv,()=>{L.vela=1;P.vela=1},L.vela?'acesa':0)}${bt(icon('gem'),'Trocar a runa da arma',P.eq.arma?.run?`Agora: ${RUNA[P.eq.arma.run][2]}`:'A sua arma não tem runa. Ela grava uma.',pr,()=>{const i=P.eq.arma,K=Object.keys(RUNA).filter(k=>RUNA[k][1]==='arma'&&k!==i.run),k=pick(K);if(i.run)i.n=i.n.replace(' '+RUNA[i.run][0],'');i.run=k;i.n+=' '+RUNA[k][0];recompute();toast(RUNA[k][2],CORR);amostra('forja',1)},P.eq.arma?0:'sem arma')}
 <h3>Mantimentos</h3>${L.pot.map(k=>bt(poTh(k),POT[k][0],POT[k][3],16+G.floor*6,()=>{P.cons[k]=(P.cons[k]||0)+1})).join('')}${L.ing.map((k,n)=>bt(icon(k),ING[k][0],'Para a panela.',10+G.floor*4,()=>{addIng(k);L.ing.splice(n,1)})).join('')}
 <h3>Vender</h3>${P.bag.length?`<div class="acts">${P.bag.map(i=>{const v=Math.round(itemVal(i)*.55);return`<button class="btn sm" style="color:${RCOL[i.rar]}" ${A(()=>{P.gold+=v;P.bag=P.bag.filter(q=>q!==i);amostra('moeda',1);save();loja()})}>${i.n}: ${v}</button>`}).join('')}</div>`:'<p class="sub">A mochila está vazia.</p>'}<button class="btn" style="margin-top:14px" ${A(volta)}>Voltar ao fogo</button>`,false,1)}
{const cd=campDraw;campDraw=function(tab=''){cd(tab);if(tab||!CAMP)return;const c=$('#camp .cl');if(!c)return;c.insertAdjacentHTML('beforeend',`<button class="ca" ${Cb(()=>loja())}>${icon('coins')}<div><b>Barraca da Mirela</b><small>Você tem ${P.gold} de ouro. Peças, frascos e uma vela para a alma.</small></div></button>`)};
 const sf=startFloor;startFloor=function(n,s){sf(n,s);if(P.vela){P.tries=TRY+1;P.vela=0}}}
