/* ===== NÚCLEO: estado, atributos, itens, combate ===== */
let P=null,G={st:'title',t:0,slow:0,hitstop:0,shake:0,yaw:PI,pit:.36,dist:6.4,man:9,lock:null,pause:0};
let En=[],Al=[],Pr=[],Zn=[],It=[],Lt=[],Later=[],Orb=null;
const later=(t,f)=>Later.push({t,f});
const META=(()=>{try{return JSON.parse(localStorage.getItem('veupx.meta'))||{}}catch(e){return{}}})();META.eco||(META.eco=[]);META.runs|=0;META.best|=0;
const saveMeta=()=>{try{localStorage.setItem('veupx.meta',JSON.stringify(META))}catch(e){}};

/* ---- itens ---- */
let uid=Date.now()%1e6;
function mkItem(o={}){const n=W?W.n:0,luck=o.luck||0;let rar=o.rar;if(rar===undefined){const v=Math.random()*100-luck-n*2;rar=v<2?4:v<11?3:v<31?2:v<64?1:0}
 if(rar===4){const L=LEG.filter(l=>(!o.slot||l[0]===o.slot)&&(!o.type||l[1]===o.type));if(L.length){const l=pick(L);const LS={Horizonte:'bow_long','Dívida':'axe_double','Sino Sem Badalo':'hammer_great','Lua Minguante':'scythe','Agulha do Véu':'halberd','Livro das Suas Mortes':'tome_dark','Sussurro':'dagger_curved','Última Palavra':'sword_great','Galho do Primeiro Incêndio':'staff_nature','Coroa do Rei Afogado':'helmet_horned','Costelas da Mãe':'chest_scale','Passos de Ontem':'boot_leather','Aro do Carcereiro':'ring_gold','Dente do Entreplano':'amulet_skull','Amém':'mace_spiked'};return fin({slot:l[0],type:l[1],n:l[2],q:l[3],m:{...l[4]},boon:l[5],rar:4,sk:LS[l[2]]})}rar=3}
 const slot=o.slot||pick(['arma','arma','elmo','peito','botas','anel','amuleto']),it={slot,rar,m:{}};
 if(slot==='arma')it.type=o.type||(Math.random()<.62?pick(CLS[P.cls].wpn):pick(Object.keys(WPN).slice(1)));let bn;if(slot==='arma'){const V=VAR[it.type],v=o.first?V[0]:pick(V);it.sk=v[0];bn=v[1];it.vd=v[2];it.vt=v[3];it.vr=v[4]}else{const v=pick(ARMK[slot]);it.sk=v[1];bn=v[0]}
 const pool=Object.keys(AFX),ks=[];while(ks.length<rar){const k=pick(pool);if(!ks.includes(k))ks.push(k)}
 for(const k of ks){const[a,b]=AFX[k];it.m[k]=Math.max(1,Math.round((a+rnd(b))*(1+n*.22)))}
 it.n=bn+(ks.length?' '+PRE[ks[0]]:'')+(ks.length>2?', '+PRE[ks[1]].toLowerCase():'');
 return fin(it);
 function fin(it){it.id=++uid;it.lv=n+1;it.up=0;const q=1+.2*it.rar+n*.26;if(it.slot==='arma'){const w=WPN[it.type];const vd=it.vd||1;it.dmg=Math.round(w.dmg*q*vd);if(w.mag)it.mag=Math.round(w.mag*q*vd)}else if(it.slot==='peito')it.m.armor=(it.m.armor||0)+Math.round(8*q);else if(it.slot==='elmo'||it.slot==='botas')it.m.armor=(it.m.armor||0)+Math.round(4*q);return it}}
const itemVal=i=>Math.round((12+i.lv*7)*(1+i.rar*1.15)*(1+i.up*.3)),upM=i=>1+i.up*.12;
function score(i){if(!i)return 0;let s=0;if(i.slot==='arma'){const w=WPN[i.type];s=(i.dmg+(i.mag||0)*.8)*upM(i)*1.6/Math.pow(w.t*(i.vt||1),.8)*(wAt(i.type)===CLS[P.cls].main?1.35:.75)}for(const k in i.m)s+=i.m[k]/(AFX[k]?AFX[k][0]:5)*3*(k==='armor'?.8:1);return s*upM(i)+(i.boon?15:0)}

/* ---- jogador ---- */
/* armas da sua classe usam o atributo principal dela */
const wAt=t=>CLS[P.cls].wpn.includes(t)?CLS[P.cls].main:WPN[t].at;
function newPlayer(cls,race='humano'){const c=CLS[cls],at={...c.at};for(const k in RACE[race].at)at[k]=Math.max(1,at[k]+RACE[race].at[k]);return{cls,race,at,lv:1,xp:0,pts:0,sub:-1,subPick:0,boons:[],eq:{},bag:[],mat:{},cons:{cura:1},sel:'cura',gold:0,flask:3,flaskMax:3,buffs:[],cd:[0,0,0,0],luc:100,aff:null,kills:0,x:0,z:0,y:0,yaw:PI,r:.42,st:'free',t:0,combo:0,m:{},proc:[],hits:0,broq:0,flags:{},seen:{}}}
const has=k=>P.has.has(k);
function recompute(full){const c=CLS[P.cls],m={};const add=o=>{if(o)for(const k in o)m[k]=(m[k]||0)+o[k]};P.has=new Set(P.boons);P.proc=[];
 for(const s in P.eq){const i=P.eq[s];if(!i)continue;const q=upM(i);for(const k in i.m)m[k]=(m[k]||0)+i.m[k]*q;if(i.boon)P.has.add(i.boon)}
 for(const b of P.has){const B=BOON[b];add(B[4]);if(B[5])P.proc.push(...B[5])}
 {const R=RACE[P.race];if(R){add(R.m);if(R.pr)P.proc.push(R.pr)}}
 if(P.sub>=0){const s=c.sub[P.sub];add(s[2]);if(P.lv>=7)add(s[2]);if(s[4])P.proc.push(...s[4])}
 for(const b of P.buffs)add(b.m);if(P.aff)add(P.aff.m);add(P.nm);add(P.cm);add(P.meal?.m);add(P.prep?.m);
 P.m=m;const g=k=>m[k]||0,A=P.A={};for(const k in ATR)A[k]=P.at[k]+g(k);
 const oh=P.hpM,om=P.mnM;P.hpM=Math.round((62+A.con*7+P.lv*6)*(1+g('hp')/100));P.stM=Math.round(78+A.con*2+A.des*2);P.mnM=Math.round((36+A.int*4+A.car*2+P.lv*2)*(1+g('mana')/100));
 if(full||!oh){P.hp=P.hpM;P.sta=P.stM;P.mn=P.mnM}else{if(P.hpM>oh)P.hp+=P.hpM-oh;P.hp=Math.min(P.hp,P.hpM);if(P.mnM>om)P.mn+=P.mnM-om;P.mn=Math.min(P.mn,P.mnM)}
 const w=P.eq.arma,W1=WPN[P.wt=P.bear?'punhos':w?w.type:'punhos'],W0=P.wp=w&&!P.bear?{...W1,t:W1.t*(w.vt||1),st:W1.st*Math.sqrt(w.vt||1),rng:W1.rng*(w.vr||1)}:W1,at0=w&&!P.bear?wAt(w.type):W0.at,q=w?upM(w):1,mg=w&&w.mag?w.mag*q:0;
 P.dmgA=((w&&!P.bear?w.dmg*q:W0.dmg+P.lv+(P.bear?14+P.lv*2:0))+mg*.5)*(1+A[at0]*.045)*(1+g('dmg')/100)*(1+P.lv*.03);
 P.pow=(9+P.lv*2+(w?w.dmg*q*.35:0)+mg)*(1+A[c.main]*.05)*(1+g('spell')/100);
 P.crit=4+A.des*.9+g('crit')+(W0.cr||0);P.critd=1.6+g('critd')/100;P.aspd=1+A.des*.008+g('aspd')/100;P.spd=5.1*(1+g('mspd')/100+A.des*.004);P.arm=g('armor')+A.con*.8;P.cdr=1/(1+g('cdr')/100);P.sumD=(1+g('sumd')/100)*(1+A.car*.03);
}
const mod=k=>Math.floor((P.A[k]-4)/2);
function setRig(){const o=P.rig;const f=P.buffs.find(b=>b.id==='urso'||b.id==='fera');P.bear=!!f;const r=f?buildBeast(f.id):buildHum(P.cls,0,P.race);if(o){scene.remove(o.g);r.g.position.copy(o.g.position)}P.rig=r;scene.add(r.g);if(!f)equipLook()}
function equipLook(){const w=P.eq.arma;if(P.rig.kind==='hum')setWeapon(P.rig,w?w.type:null,w?RCOL[w.rar]:0,w?w.sk:'')}
function buff(id,l,dur,m,bad){const b=P.buffs.find(q=>q.id===id);if(b){b.t=Math.max(b.t,dur);return}P.buffs.push({id,l,t:dur,m:m||{},bad});if(id==='urso'||id==='fera')setRig();recompute()}
function giveItem(i,quiet){if(!P.eq[i.slot]){P.eq[i.slot]=i;recompute();equipLook();toast(`${i.n} equipado`,RCOL[i.rar])}else if(P.bag.length>=24){P.gold+=itemVal(i);toast(`Mochila cheia: ${i.n} virou ouro`)}else{P.bag.push(i);P.newIt=1;if(!quiet)toast(i.n,RCOL[i.rar])}}
const addMat=(k,n=1)=>{P.mat[k]=(P.mat[k]||0)+n};
function addXp(v){P.xp+=v;let up=0;while(P.xp>=xpNeed(P.lv)){P.xp-=xpNeed(P.lv);P.lv++;P.pts++;up=1}if(up){recompute();P.hp=Math.min(P.hpM,P.hp+P.hpM*.4);P.mn=P.mnM;sfx('level');beam(P.x,P.z,0xffe090,1.2,.9);spark(P.x,P.y+1,P.z,40,0xffd870,{up:7});toast(`Nível ${P.lv}: escolha um atributo`,'#e3c26b')}}
const xpNeed=l=>Math.round(42*Math.pow(l,1.32));
function stress(v){if(P.st==='dead')return;const k=v<0?1:1/(1+(P.m.stress||0)/50);P.luc=clamp(P.luc-v*k,0,100);if(P.luc<=0&&!P.aff){const vir=Math.random()<.28+mod('car')*.03;const a=vir?pick([['Resoluto',{dmg:25,armor:20}],['Iluminado',{spell:35,cdr:20}],['Inabalável',{hp:20,ls:4}]]):pick([['Paranoico',{crit:-8,aspd:-12}],['Desesperado',{dmg:-18}],['Apático',{sreg:-40,mspd:-8}],['Masoquista',{armor:-25,dmg:12}]]);
  P.aff={n:a[0],m:a[1],good:vir,t:vir?60:75};P.luc=vir?100:25;recompute();banner(vir?`Virtude: ${a[0]}`:`Aflição: ${a[0]}`,vir?'A mente quebrou. O que sobrou é mais forte.':'A masmorra entrou na sua cabeça. Descanse na lanterna ou tome um chá.');sfx('roar')}}
/* dano no jogador */
function hurtP(d,src,o={}){if(P.st==='dead'||G.st!=='play')return false;
 if(P.guard&&src&&P.inv<=0){const g=guardHit(d,src,o);if(g===true)return false;d=g}
 if(P.inv>0){if(P.st==='roll'&&!P.perf){P.perf=1;G.slow=.35;P.mn=Math.min(P.mnM,P.mn+8);num(P.x,P.y+2.2,P.z,'Esquiva perfeita','#aef0ff');sfx('perf');spark(P.x,P.y+1,P.z,16,0xaef0ff);if(has('relogio'))for(let i=0;i<4;i++)P.cd[i]=Math.max(0,P.cd[i]-2.5)}return false}
 if(has('broquel')&&P.broq<=0){P.broq=11;num(P.x,P.y+2.2,P.z,'Bloqueado','#e6dfc6');spark(P.x,P.y+1,P.z,20,0xe6dfc6);sfx('hit');P.inv=.4;return false}
 d*=rnd(.9,1.1)*100/(100+Math.max(-40,P.arm));d=Math.max(1,Math.round(d));P.hp-=d;P.lastHurt=G.t;num(P.x,P.y+2.1,P.z,d,'#ff7a60');mFin.uniforms.hurt.value=1;G.shake=Math.min(.6,.12+d/P.hpM*1.6);sfx('hurt');spark(P.x,P.y+1.1,P.z,10,0xd03020);stress(d/P.hpM*30);
 if(src&&!src.dead&&src.e&&P.m.thorn)hurtE(src,d*P.m.thorn/100,{raw:1});if(o.st)pStatus(...o.st);
 if(P.hp<=0){if(has('suspiro')&&!P.flags.suspiro){P.flags.suspiro=1;P.hp=P.hpM*.4;P.inv=2;banner('Último Suspiro','Ainda não.');wave(P.x,P.z,6,0xffffff,.6);return true}P.hp=0;die();return true}
 const heavy=d>P.hpM*.13||o.kb;if(heavy&&!P.bear&&!(P.m.po>=60)&&P.st!=='roll'){P.st='hurt';P.t=0;P.dur=o.kb?.55:.34;P.inv=.5;if(src){const a=Math.atan2(P.x-src.x,P.z-src.z);P.vx=Math.sin(a)*(o.kb||4);P.vz=Math.cos(a)*(o.kb||4)}}return true}
function pStatus(s,t){const D={poison:['Veneno',{},3.2],burn:['Em chamas',{},4.5],bleed:['Sangrando',{},3]}[s];if(D){buff(s,D[0],t,D[1],1);P.buffs.find(b=>b.id===s).dps=D[2]*(1+W.n*.4)}}
const heal=(v,q)=>{v*=1+(P.m.heal||0)/100;const o=P.hp;P.hp=Math.min(P.hpM,P.hp+v);if(!q&&P.hp-o>1)num(P.x,P.y+2,P.z,'+'+Math.round(P.hp-o),'#8fe08a')};
function die(){P.st='dead';P.t=0;sfx('die');G.lock=null;META.runs++;META.best=Math.max(META.best,G.floor+1);saveMeta();clearSave();banner('Você morreu','E vai esquecer. De novo.');later(3.2,()=>UI.death())}

/* ---- inimigos ---- */
const DIFF=1.22; /* dificuldade: multiplica o dano dos inimigos */
function mkEnemy(k,x,z,o={}){const boss=o.boss,D=boss||o.def||ENE[k],n=W.n+(G.loop||0)*5,sc=(D.s||1)*(o.elite?o.elite[1].s||1.12:1);
 let rig;const lk=D.look;if(lk==='hound')rig=buildBeast('hound');else if(lk==='fung')rig=buildBlob('fung');else if(lk==='mimic'){rig=buildBlob('mimic');rig.mim=1}else if(lk==='kit')rig=buildKit(D.kit,k);else if(lk==='v2')rig=buildV2(D.v2);else if(lk==='spider')rig=buildSpider();else rig=buildHum(lk,lk==='self'||lk==='shade'?P.cls:0,lk==='self'||lk==='shade'?P.race:0);
 if(D.w){let w=D.w;if(w==='self')w=P.eq.arma?P.eq.arma.type:CLS[P.cls].wpn[0];if(w==='self'||(boss&&WPN[w].proj))w='espada';setWeapon(rig,w,o.elite?o.elite[2]:boss?W.th.glow:0xffa060,D.sk||'')}
 const e={e:1,k,D,n:(o.elite?D.n+' '+o.elite[0]:D.n),x,z,y:0,hx:x,hz:z,yaw:rnd(6.28),r:.45*sc,sc,rig,boss:!!boss,elite:o.elite,
  hpM:D.hp*(boss?7.5*(1+(G.loop||0)*2+n*.9):1+n*.85)*(o.elite?o.elite[1].hp:1),dmg:D.dmg*DIFF*(boss?1.12:1)*(1+n*(boss?.27:.34))*(o.elite?o.elite[1].dmg:1),spd:D.spd*(o.elite?o.elite[1].spd||1:1),po:0,poM:(D.po||30)*(boss?6:1)*(o.elite?1.8:1),stt:{},st:'idle',t:rnd(3),cd:rnd(.5,1.5),dead:0,vx:0,vz:0,grp:o.grp};
 e.hp=e.hpM;rig.g.scale.setScalar(sc);rig.h*=sc;rig.g.visible=false;scene.add(rig.g);if(o.elite||boss){const s=new T.Sprite(sprMat(o.elite?o.elite[2]:W.th.glow,.35));s.scale.setScalar(4/ (boss?1.2:1));s.position.y=1;rig.g.add(s)}En.push(e);return e}
function status(e,s,t){if(e.boss&&(s==='freeze'||s==='stun'||s==='root'))t*=.3;const c=e.stt[s];if(!c||c<t)e.stt[s]=t;if((s==='stun'||s==='freeze')&&e.act)cancelAct(e)}
const cancelAct=e=>{if(e.act){e.act.w?.end();e.act=null}};
function procs(e){for(const[s,c]of P.proc)if(Math.random()*100<c){if(s==='zap')chain(e,4,.45);else status(e,s,s==='freeze'?1:s==='bleed'?5:4)}}
function hurtE(e,d,o={}){if(e.dead||e.gone)return 0;if(e.asleep&&!e.boss)wake(e);
 let c=false;if(!o.raw){if(o.basic||o.skill){const nat=1+Math.floor(rnd(20));c=nat===20||Math.random()*100<P.crit;const hid=P.buffs.find(b=>b.id==='oculto');if(hid){d*=3;c=true;hid.t=0}if(c)d*=P.critd;if(has('furia'))d*=1+.7*(1-P.hp/P.hpM);if(P.m.exec&&e.hp/e.hpM<.35)d*=1+P.m.exec/100}d*=rnd(.9,1.1)}
 if(e.D.shield&&e.st!=='stun'&&!o.raw&&!e.stt.freeze&&!e.stt.stun&&o.sx!==undefined&&Math.abs(adiff(e.yaw,Math.atan2(o.sx-e.x,o.sz-e.z)))<1){d*=.3;num(e.x,e.y+e.rig.h+.4,e.z,'Escudo','#a8b0b0');o.po=(o.po||10)*1.6}
 if(e.st==='stun')d*=1.45;d*=100/(100+(e.D.arm||0)*2.2);d=Math.max(1,Math.round(d));e.hp-=d;e.fl=.09;flash(e.rig,1);e.barT=4;
 num(e.x+rnd(-.3,.3),e.y+e.rig.h+.2,e.z,d,c?'#ffd84a':o.raw?'#c8b8a0':'#fff',c);if(!o.raw||o.fx){spark(e.x,e.y+e.rig.h*.55,e.z,c?16:8,e.D.und?0xffe0a0:0xff5040,{sp:6});impact(e.x+rnd(-.2,.2),e.y+e.rig.h*.55,e.z+rnd(-.2,.2),c?0xffd060:0xffffff,c?1.9:1.1)}
 if(!o.raw){const ls=(P.m.ls||0)+(o.ls||0);if(ls)heal(d*ls/100,1);if(o.basic||(o.skill&&Math.random()<.4))procs(e)}
 if(o.st)status(e,...o.st);if(o.kb&&!e.boss){const a=Math.atan2(e.x-(o.sx??P.x),e.z-(o.sz??P.z)),k=o.kb/(e.D.po?2:1);e.vx+=Math.sin(a)*k;e.vz+=Math.cos(a)*k}
 if(!o.raw){e.po+=o.po||12;e.poT=3;if(e.po>=e.poM&&e.st!=='stun'){e.po=0;cancelAct(e);e.st='stun';e.t=0;e.dur=e.boss?2.6:1.3;num(e.x,e.y+e.rig.h+.7,e.z,'Guarda quebrada','#f0a03c');sfx('boom')}}
 if(e.st==='idle')aggro(e);if(e.hp<=0)killE(e);return d}
function aggro(e){if(e.boss)return;for(const q of En)if(!q.dead&&q.st==='idle'&&!q.boss&&!q.asleep&&(q===e||hyp(q.x-e.x,q.z-e.z)<8)){q.st='chase';q.cd=rnd(.4,1.6)}}
function wake(e){e.asleep=0;e.st='chase';e.rig.g.visible=true;sfx('roar')}
function killE(e){e.dead=1;e.t=0;cancelAct(e);P.kills++;sfx('die');spark(e.x,e.y+1,e.z,26,e.D.und?0xe8dfc0:0xc04030,{sp:5,up:5});if(G.lock===e)G.lock=null;
 const n=W.n;addXp(Math.round((e.D.xp)*(1+(e.boss?0:n*.45))*(e.elite?3:1)));if(has('colheita')){heal(P.hpM*.06);P.mn=Math.min(P.mnM,P.mn+6)}if(has('estilhaco'))later(.1,()=>nova(e.x,e.z,3,P.pow*.8,{col:0xe8dfc0,raw:1}));
 if(e.D.boom)later(.25,()=>{enemyBlast(e.x,e.z,2.6,e.dmg*.6,0xa0d050,['poison',4])});
 const gm=1+(P.m.gold||0)/100,lm=1+(P.m.loot||0)/100;drop('gold',e.x,e.z,Math.round(rnd(4,10)*(1+n*.4)*(e.boss?14:e.elite?5:1)*gm));
 const mk=e.D.mat||(e.boss?'veu':'osso');if(Math.random()<.72*lm)drop('mat',e.x,e.z,mk);if(e.elite||e.boss)drop('mat',e.x,e.z,'veu');if(e.boss)for(let i=0;i<4;i++)drop('mat',e.x,e.z,pick(Object.keys(MAT)));
 if(Math.random()<.13*lm||e.elite||e.k==='mim')drop('item',e.x,e.z,mkItem({luck:e.elite?22:e.k==='mim'?30:0}));if(e.boss){drop('item',e.x,e.z,mkItem({luck:100-60*Math.random(),rar:Math.random()<.35?4:3}));drop('item',e.x,e.z,mkItem({luck:35}))}
 if(Math.random()<.07*lm)drop('pot',e.x,e.z,pick(['cura','cura','furia','pedra','lucidez','bomba']));
 if(e.npc)e.npc.onKill?.();if(e.grp?.selo&&En.every(q=>q.grp!==e.grp||q.dead))e.grp.open();if(e.boss)bossDead(e)}
function drop(k,x,z,v){const a=rnd(6.28),d=rnd(.4,1.5),o={k,v,x:x+Math.cos(a)*d,z:z+Math.sin(a)*d,t:0};collide(o,.3);const c=k==='gold'?0xffd060:k==='mat'?0x90e0c8:k==='pot'?0xff70a0:RCOL[v.rar];
 const g=new T.Group(),m=new T.Mesh(k==='gold'?cached('g1',()=>new T.CylinderGeometry(.13,.13,.05,8)):k==='item'?cached('g2',()=>new T.OctahedronGeometry(.24)):cached('g3',()=>new T.DodecahedronGeometry(.13)),new T.MeshBasicMaterial({color:c}));const s=new T.Sprite(sprMat(c,.5));s.scale.setScalar(k==='item'?1.7:.9);const KM=k==='gold'?['coin',3.2]:k==='pot'?[POTK[v],2]:k==='mat'?({essencia:['gem_sapphire',1.6],veu:['gem_amethyst',2],osso:['bones',1.2],tecido:['scroll',1.2],brasa:['orb_fire',1.5]})[v]:null;let km=KM?kitMesh(KM[0]):null;if(km)km.scale.setScalar(KM[1]);if(k==='item'){if(v.slot==='arma'){km=mkWeapon(v.type,RCOL[v.rar],v.sk);km.scale.setScalar(.8);km.rotation.z=-.6;km.position.y=-.1}else if(v.sk){km=kitMesh(v.sk);km.scale.setScalar(v.slot==='anel'||v.slot==='amuleto'?4:1.3);km.position.y=-.1}}if(km){g.add(km,s);s.material.opacity=.28}else g.add(m,s);if(k==='item'){const b=new T.Mesh(cached('lb',()=>{const q=new T.CylinderGeometry(.05,.12,5,6,1,true);q.translate(0,2.5,0);return q}),fxMat(new T.Color(c).getHex(),.45));g.add(b)}
 g.position.set(o.x,gy(o.x,o.z)+.5,o.z);scene.add(g);o.g=g;Lt.push(o)}
function takeLoot(o){scene.remove(o.g);sfx('pick');if(o.k==='gold'){P.gold+=o.v;num(P.x,P.y+2.3,P.z,'+'+o.v+' ouro','#e3c26b')}else if(o.k==='mat'){addMat(o.v);toast(MAT[o.v],'#6cc4ae')}else if(o.k==='pot'){P.cons[o.v]=(P.cons[o.v]||0)+1;toast(POT[o.v][0],'#ff90b0')}else giveItem(o.v)}

/* ---- consultas ---- */
const alive=e=>!e.dead&&!e.gone;
const near=(x,z,r,f)=>En.filter(e=>alive(e)&&hyp(e.x-x,e.z-z)<r+e.r&&(!f||f(e)));
function closest(x,z,r,yaw,cone=PI){let b=null,bs=1e9;for(const e of En){if(!alive(e)||e.npcCalm)continue;const d=hyp(e.x-x,e.z-z)-e.r;if(d>r)continue;const a=yaw===undefined?0:Math.abs(adiff(yaw,Math.atan2(e.x-x,e.z-z)));if(a>cone)continue;const s=d+a*3+(e.asleep?99:0);if(s<bs){bs=s;b=e}}return b}
function target(r=16){if(G.lock&&alive(G.lock)&&hyp(G.lock.x-P.x,G.lock.z-P.z)<r+4)return G.lock;return closest(P.x,P.z,r,P.yaw,2.2)||closest(P.x,P.z,Math.min(r,8))}
/* área que atinge inimigos */
function nova(x,z,r,d,o={}){wave(x,z,r,o.col??0xffffff);let n=0;for(const e of near(x,z,r)){hurtE(e,d*(o.und&&e.D.und?o.und:1),{skill:!o.raw,raw:o.raw,fx:1,st:o.st,kb:o.kb,po:o.po||16,sx:x,sz:z,ls:o.ls});n++}breakPots(x,z,r);return n}
function chain(from,n,dm,st){let cur=from,seen=new Set(),src={x:P.x,y:P.y+1.3,z:P.z};for(let i=0;i<n&&cur;i++){seen.add(cur);const to={x:cur.x,y:cur.y+cur.rig.h*.6,z:cur.z};arcLine(src,to,0xbfd8ff);hurtE(cur,P.pow*dm,{raw:1,fx:1,st});src=to;const c=cur;cur=En.filter(e=>alive(e)&&!e.asleep&&!seen.has(e)&&hyp(e.x-c.x,e.z-c.z)<7).sort((a,b)=>hyp(a.x-c.x,a.z-c.z)-hyp(b.x-c.x,b.z-c.z))[0]}sfx('cast')}
function breakPots(x,z,r){for(const p of W.pots||[])if(!p.dead&&hyp(p.x-x,p.z-z)<r+.4){p.dead=1;worldG.remove(p.m);const i=W.col.indexOf(p.c);if(i>=0)W.col.splice(i,1);spark(p.x,gy(p.x,p.z)+.4,p.z,14,0xb08050);sfx('hit');if(Math.random()<.55)drop('gold',p.x,p.z,Math.round(rnd(2,8)*(1+W.n*.4)));if(Math.random()<.35)drop('mat',p.x,p.z,pick(['osso','tecido','fungo','ferro']))}}
function enemyBlast(x,z,r,d,col,st,kb){wave(x,z,r,col);sfx('boom');spark(x,gy(x,z)+.4,z,22,col,{sp:6,up:4});if(hyp(P.x-x,P.z-z)<r+P.r)hurtP(d,{x,z},{st,kb});for(const a of Al)if(hyp(a.x-x,a.z-z)<r+.4)a.hp-=d;const s=hyp(P.x-x,P.z-z);G.shake=Math.max(G.shake,.35*clamp(1-s/16,0,1))}

/* ---- projéteis ---- */
const PSH={nota:()=>merge([['sph',[.15,1],[0,0,0],[0,0,.4],0xffffff,[1.25,.85,.8]],['cyl',[.022,.022,.55,6],[.14,.28,0],,0xffffff],['spk',[[[.14,.55,0],[.26,.46,0],[.3,.32,0]],.04,.01,5,.5],,,0xffffff]]),flecha:()=>merge([['cyl',[.018,.018,.9,4],[0,0,0],[PI/2,0,0],0xffffff],['cone',[.05,.16,4],[0,0,.5],[PI/2,0,0],0xffffff]]),faca:()=>merge([['cone',[.07,.5,4],[0,0,0],[PI/2,0,0],0xffffff,[1,1,1]]]),lanca:()=>merge([['cone',[.13,1.7,5],[0,0,0],[PI/2,0,0],0xffffff]]),orbe:()=>merge([['sph',[.34,1],[0,0,0],,0xffffff]]),tornado:()=>merge([['cone',[1.1,2.6,8],[0,.6,0],[PI,0,0],0xffffff]]),bola:()=>merge([['oct',[.2],[0,0,0],,0xffffff]])};
function shoot(o){const s=o.shape||'bola',g=new T.Group(),m=new T.Mesh(cached('p'+s,PSH[s]),new T.MeshBasicMaterial({color:o.col,transparent:s==='tornado',opacity:s==='tornado'?.4:1}));const sp=new T.Sprite(sprMat(o.col,.6));sp.scale.setScalar(s==='orbe'?2.6*(o.r>1?1.6:1):s==='flecha'||s==='faca'?.6:1.3);if(s==='orbe'&&o.r>1)m.scale.setScalar(2.4);g.add(m,sp);scene.add(g);Pr.push({...o,m:g,t:0,life:o.life||(o.rng||26)/o.spd,hit:new Map()})}
function updProj(dt){for(let i=Pr.length;i--;){const p=Pr[i];p.t+=dt;if(p.hom){const q=p.foe?P:closest(p.x,p.z,12);if(q){const a=Math.atan2(q.x-p.x,q.z-p.z);p.yaw+=clamp(adiff(p.yaw,a),-1,1)*Math.min(1,dt*(p.foe?p.hom*1.6:5.5))}}
  p.x+=Math.sin(p.yaw)*p.spd*dt;p.z+=Math.cos(p.yaw)*p.spd*dt;const y=gy(p.x,p.z)+(p.shape==='tornado'?.8:1.15);p.y=p.y===undefined?y:lerp(p.y,y,.2);p.m.position.set(p.x,p.y,p.z);p.m.rotation.y=p.shape==='tornado'?p.t*14:p.yaw;if(Math.random()<.5)spark(p.x,p.y,p.z,1,p.col,{sp:.5,up:.5,g:1,l:.35,sz:.12,j:.05});
  let end=p.t>p.life||(p.r<1&&blocked(p.x,p.z,p.y-gy(p.x,p.z)));
  if(p.foe){if(hyp(p.x-P.x,p.z-P.z)<P.r+.38){if(P.inv>0)hurtP(p.d,p.src);else{hurtP(p.d,p.src,{st:p.st});end=1}}for(const a of Al)if(hyp(p.x-a.x,p.z-a.z)<.8){a.hp-=p.d;end=1}}
  else{for(const e of En){if(!alive(e)||e.npcCalm)continue;const h=p.hit.get(e);if(h!==undefined&&(!p.rehit||p.t-h<p.rehit))continue;if(hyp(p.x-e.x,p.z-e.z)<e.r+(p.r||.35)){p.hit.set(e,p.t);if(p.aoe){end=1;break}if(p.ally)hurtE(e,p.d,{raw:1,fx:1});else hurtE(e,p.d,{basic:p.basic,skill:!p.basic,st:p.st,po:p.po||12,kb:1.5,sx:p.x-Math.sin(p.yaw)*3,sz:p.z-Math.cos(p.yaw)*3});if(p.basic)onBasic(e);sfx('hit');if(!p.pierce){end=1;break}}}breakPots(p.x,p.z,(p.r||.3))}
  if(end){if(p.aoe){nova(p.x,p.z,p.aoe,p.d,{col:p.col,st:p.st,po:25});spark(p.x,p.y,p.z,30,p.col,{sp:7,up:5});sfx('boom');G.shake=Math.max(G.shake,.15)}else spark(p.x,p.y,p.z,6,p.col);scene.remove(p.m);Pr.splice(i,1)}}}

/* ---- ataques básicos ---- */
function onBasic(e){P.hits++;if(has('sede'))P.mn=Math.min(P.mnM,P.mn+3);else P.mn=Math.min(P.mnM,P.mn+1.2);if(has('meteoro')&&P.hits%9===0)rain({n:1,area:0,r:3.4,dm:2,gap:0,delay:.5,col:0xffb050},e.x,e.z)}
function attack(heavy){if(G.st!=='play')return;if(P.st!=='free'){P.buf=heavy?'heavy':'atk';P.bufT=.35;return}const w=P.wp,cost=w.st*(heavy?1.8:1);if(P.sta<6)return;P.sta-=cost;P.stR=.55;P.st='atk';P.t=0;P.heavy=heavy;P.did=0;P.dur=w.t*(heavy?1.65:1)/P.aspd;P.an=P.bear?'thr':heavy?(w.proj?w.an[0]:P.wt==='lanca'?'thr':P.wt==='punhos'?'punch':'over'):w.an[P.combo%3];P.wf=heavy?.55:.4;P.c3=P.combo%3===2;P.comboT=.9;P.combo++;
 const t=target(w.proj?w.rng:5.5);if(t){P.yaw=P.aim=Math.atan2(t.x-P.x,t.z-P.z);P.tgt=t}else P.aim=P.yaw,P.tgt=null;if(!w.proj)later(P.dur*P.wf*.7,()=>sfx('swing'))}
function doHit(){const w=P.wp,q=P.heavy?2.15:P.c3?1.35:1,d=P.dmgA*q;
 if(w.proj&&!P.bear){const p=w.proj,n=P.heavy?3:1;for(let i=0;i<n;i++)shoot({x:P.x+Math.sin(P.yaw)*.6,z:P.z+Math.cos(P.yaw)*.6,yaw:P.yaw+(i-(n-1)/2)*.16,d:P.dmgA*(P.heavy?.95:q),spd:p.spd,col:p.col,shape:p.shape,r:p.r,hom:p.hom,basic:1,po:w.po,rng:w.rng});sfx('shoot');if(P.heavy&&has('sismo'))nova(P.x,P.z,4,P.dmgA*.9,{col:0xd9a060,po:30});return}
 const rg=(P.bear?2.9:w.rng)*(P.heavy?1.12:1)*(has('gigante')?1.12:1),arc=P.bear?2:P.heavy?Math.max(1.2,w.arc*.8):w.arc;slash(P.x,P.y+1.05,P.z,P.yaw,rg,arc,P.eq.arma?new T.Color(RCOL[P.eq.arma.rar]).lerp(new T.Color(0xffffff),.5).getHex():0xffffff,P.an==='over'?1.32:P.an==='slR'?.22:P.an==='slL'?-.22:0,P.an==='slL'||P.an==='over'?-1:1);
 let n=0;for(const e of near(P.x,P.z,rg)){const a=Math.abs(adiff(P.yaw,Math.atan2(e.x-P.x,e.z-P.z)));if(a>arc/2+.25&&hyp(e.x-P.x,e.z-P.z)>e.r+.7)continue;hurtE(e,d,{basic:1,po:w.po*(P.heavy?2.4:1),kb:P.heavy?6:2.2,sx:P.x,sz:P.z});onBasic(e);n++}
 breakPots(P.x+Math.sin(P.yaw)*rg*.5,P.z+Math.cos(P.yaw)*rg*.5,rg*.55);if(n){G.hitstop=P.heavy?.09:.045;G.shake=Math.max(G.shake,P.heavy?.22:.08);sfx(P.heavy?'crit':'hit')}if(P.heavy&&has('sismo')){nova(P.x+Math.sin(P.yaw)*1.5,P.z+Math.cos(P.yaw)*1.5,4,P.dmgA*.9,{col:0xd9a060,po:30});sfx('boom')}}
function dodge(){if(G.st!=='play')return;if(P.st==='roll'||P.st==='dead'||P.st==='hurt'&&P.t<.2){P.buf='dodge';P.bufT=.3;return}if(P.st==='atk'&&!P.did&&P.t/P.dur>.25&&P.t/P.dur<P.wf){P.buf='dodge';P.bufT=.4;return}const c=22*(1-(P.m.dodge||0)/100);if(P.sta<8)return;P.sta-=c;P.stR=.6;P.st='roll';P.t=0;P.dur=.52;P.inv=.36;P.perf=0;
 const v=inputDir();if(v.l>.2)P.yaw=v.a;else if(G.lock)P.yaw=Math.atan2(P.x-G.lock.x,P.z-G.lock.z);P.ry=P.yaw;P.rs=10.2*(has('vento')?1.25:1);sfx('roll');spark(P.x,P.y+.1,P.z,6,0x8a8a80,{sp:2,up:1});if(has('passo')){const x=P.x,z=P.z;later(.28,()=>{nova(x,z,3,P.pow*1.1,{col:0xffa050,po:20});sfx('boom')})}}

/* ---- habilidades ---- */
let skillAt=i=>{const c=CLS[P.cls];return i<3?(P.lv>=[1,2,5][i]?c.sk[i]:null):P.sub>=0?c.sub[P.sub][3]:null};
function cast(i){if(G.st!=='play')return;const s=skillAt(i);if(!s||P.st==='dead')return;if(P.cd[i]>0||P.mn<s.c){if(P.mn<s.c&&P.cd[i]<=0)num(P.x,P.y+2.2,P.z,'Sem éter','#5c9bd8');return}if(P.st!=='free'){P.buf='s'+i;P.bufT=.4;return}
 P.mn-=s.c;P.cd[i]=s.cd*P.cdr;P.cdM=P.cdM||[];P.cdM[i]=P.cd[i];P.st='cast';P.t=0;P.dur=.42;P.did=0;P.sk=s;P.an=s.fx[0].k==='nova'||s.fx[0].k==='buff'||s.fx[0].k==='sum'?'roar':s.fx[0].k==='cone'?'slR':'cast';P.wf=.4;const t=target(18);if(t)P.yaw=Math.atan2(t.x-P.x,t.z-P.z);sfx('cast')}
function runSkill(s,eco){const t=target(18),aim=()=>t&&alive(t)?t:{x:P.x+Math.sin(P.yaw)*6,z:P.z+Math.cos(P.yaw)*6};for(const f of s.fx)runFx(f,aim(),t);if(!eco&&has('ecoarc')&&Math.random()<.3){later(.35,()=>{num(P.x,P.y+2.4,P.z,'Eco','#c987e8');runSkill(s,1)})}}
function rain(f,x,z){for(let i=0;i<f.n;i++){const a=rnd(6.28),d=Math.sqrt(Math.random())*f.area,px=x+Math.cos(a)*d,pz=z+Math.sin(a)*d;later((f.delay||0)+i*(f.gap||0),()=>{if(f.bolt||f.n===1)beam(px,pz,f.col,f.r*.5);nova(px,pz,f.r,P.pow*f.dm,{col:f.col,st:f.st,po:18});spark(px,gy(px,pz)+.4,pz,10+f.r*5,f.col,{sp:4+f.r,up:4});if(f.r>1.9){sfx('boom');G.shake=Math.max(G.shake,f.r>4?.4:.14)}else sfx('hit')})}}
function runFx(f,a,t){const pw=P.pow;switch(f.k){
 case'proj':for(let i=0;i<f.n;i++)shoot({x:P.x+Math.sin(P.yaw)*.7,z:P.z+Math.cos(P.yaw)*.7,yaw:P.yaw+(f.n>1?(i/(f.n-1)-.5)*f.spread:0),d:pw*f.dm,spd:f.spd,col:f.col,shape:f.shape,r:f.r||.4,hom:f.hom,st:f.st,aoe:f.aoe,pierce:f.pierce,rehit:f.rehit,po:f.po,rng:f.spd<10?22:30});sfx('shoot');break;
 case'nova':for(let i=0;i<(f.hits||1);i++)later(i*(f.gap||0),()=>{nova(P.x,P.z,f.r,pw*f.dm,{col:f.col,st:f.st,kb:f.kb,ls:f.ls,und:f.und,po:f.po||20});if(f.spin){P.yaw+=1.6;slash(P.x,P.y+1,P.z,P.yaw,f.r,5,f.col)}});sfx('boom');G.shake=Math.max(G.shake,.18);break;
 case'cone':for(let i=0;i<(f.hits||1);i++)later(i*(f.gap||0),()=>{slash(P.x,P.y+1,P.z,P.yaw,f.r,f.arc,f.col,i%2?.2:-.2);for(const e of near(P.x,P.z,f.r))if(Math.abs(adiff(P.yaw,Math.atan2(e.x-P.x,e.z-P.z)))<f.arc/2+.2){hurtE(e,pw*f.dm,{skill:1,st:f.st,ls:f.ls,po:12,sx:P.x,sz:P.z});if(f.ls)arcLine({x:e.x,y:e.y+1,z:e.z},{x:P.x,y:P.y+1.2,z:P.z},f.col)}sfx('swing')});break;
 case'dash':P.dash={d:f.d,t:.24,T:.24,f,hit:new Set()};P.inv=Math.max(P.inv,.3);break;
 case'blink':{if(t){const b=Math.atan2(t.x-P.x,t.z-P.z);spark(P.x,P.y+1,P.z,24,0x8899cc);P.x=t.x+Math.sin(b)*(t.r+.9);P.z=t.z+Math.cos(b)*(t.r+.9);collide(P,P.r);P.yaw=b+PI;spark(P.x,gy(P.x,P.z)+1,P.z,24,0x8899cc);slash(P.x,gy(P.x,P.z)+1,P.z,P.yaw,2.4,2,0xc0d0ff);hurtE(t,pw*f.dm,{skill:1,po:30,sx:P.x,sz:P.z});sfx('crit');P.inv=Math.max(P.inv,.3)}else{P.dash={d:6,t:.2,T:.2,f:{dm:0,r:0},hit:new Set()};P.inv=.3}break}
 case'multiblink':for(let i=0;i<f.n;i++)later(i*.13,()=>{const q=pick(near(P.x,P.z,8.5));if(!q)return;runFx({k:'blink',dm:f.dm},q,q)});P.inv=Math.max(P.inv,f.n*.14);break;
 case'chain':if(t)chain(t,f.n,f.dm,f.st);break;
 case'rain':{const s=f.at==='self';rain(f,s?P.x:a.x,s?P.z:a.z);break}
 case'zone':{const s=f.at==='self';addZone(s?P.x:a.x,s?P.z:a.z,f);break}
 case'trap':{const m=new T.Mesh(cached('trap',()=>merge([['tor',[.45,.05],[0,.05,0],[PI/2,0,0],0x8a8e90],...[0,1,2,3,4,5].map(i=>['cone',[.05,.25,4],[Math.cos(i)*.45,.15,Math.sin(i)*.45],,0xc0c4c6])])),MATB);m.position.set(P.x,gy(P.x,P.z),P.z);scene.add(m);Zn.push({x:P.x,z:P.z,trap:f,t:0,dur:25,m});break}
 case'buff':buff(f.id,f.l,f.dur,f.m);spark(P.x,P.y+1,P.z,26,0xffd080,{up:5});break;
 case'heal':heal(P.hpM*f.pct/100);spark(P.x,P.y+1,P.z,24,0x90f0a0,{up:4,g:-1});break;
 case'stress':stress(f.v);break;case'cdr':for(let i=0;i<4;i++)P.cd[i]=Math.max(0,P.cd[i]-(P.sk&&skillAt(i)===P.sk?0:f.v));break;
 case'sum':for(let i=0;i<f.n;i++)summon(f.t,f.dur,i,f.n);break}}
function addZone(x,z,f){const m=new T.Mesh(discG,fxMat(f.col,.28)),r=new T.Mesh(ringG,fxMat(f.col,.8));m.add(r);tilt(m,x,z,0);m.scale.setScalar(f.r);fxG.add(m);Zn.push({x,z,f,t:0,dur:f.dur,tk:0,m,fx:1})}
function updZones(dt){for(let i=Zn.length;i--;){const q=Zn[i];q.t+=dt;let end=q.t>=q.dur;if(q.trap){const e=near(q.x,q.z,.9)[0];if(e&&q.t>.4){nova(q.x,q.z,q.trap.r,P.pow*q.trap.dm,{col:0xffb060,st:q.trap.st,po:40});sfx('boom');end=1}}
  else{if(q.f.follow){q.x=P.x;q.z=P.z;tilt(q.m,q.x,q.z,0);q.m.scale.setScalar(q.f.r)}q.tk-=dt;if(Math.random()<.5){const a=rnd(6.28),d=rnd(q.f.r);spark(q.x+Math.cos(a)*d,gy(q.x,q.z)+.2,q.z+Math.sin(a)*d,1,q.f.col,{sp:.4,up:3,g:-1,l:.8})}if(q.tk<=0){q.tk=.5;for(const e of near(q.x,q.z,q.f.r))hurtE(e,P.pow*q.f.dm*.6,{raw:1,fx:1,st:q.f.st});if(q.f.heal&&hyp(P.x-q.x,P.z-q.z)<q.f.r)heal(P.hpM*q.f.heal/100,1)}}
  if(end){(q.fx?fxG:scene).remove(q.m);Zn.splice(i,1)}}}

/* ---- aliados ---- */
const ALD={osso:['hum','espada',30,.7,4.4,2.2],soldado:['hum','lanca',40,.75,4.6,3.2],golem:['hum','martelo',160,1.7,3,2.8,1.5],lobo:['beast','',45,.75,6.4,1.8],urso:['beast','',140,1.3,4.6,2.4],anjo:['hum','',60,.8,3.6,13],torre:['blob','',90,.75,0,16],osvaldo:['hum','espada',160,1,4.6,2.3]};
function summon(t,dur,i=0,n=1){const D=ALD[t],r=D[0]==='beast'?buildBeast(t):D[0]==='blob'?buildBlob('torre'):buildHum(t==='golem'?'armor':t==='osvaldo'?'npcO':t);if(D[1])setWeapon(r,D[1],0x9fe0ff);const a=P.yaw+(i-(n-1)/2)*1.1,sc=D[6]||1;const o={t0:t,D,rig:r,x:P.x+Math.sin(a)*1.8,z:P.z+Math.cos(a)*1.8,yaw:P.yaw,r:.4,hp:(D[2]+P.lv*8)*P.sumD,dur,cd:.4,st:'free',t:0,an:t==='golem'?'over':t==='soldado'?'thr':t==='anjo'?'cast':'slR'};o.hpM=o.hp;r.g.scale.setScalar(sc);collide(o,.4);scene.add(r.g);Al.push(o);spark(o.x,gy(o.x,o.z)+.5,o.z,22,0x9fe8c0,{up:5});return o}
function updAllies(dt){for(let i=Al.length;i--;){const a=Al[i];a.dur-=dt;a.cd-=dt;a.t+=dt;if(a.hp<=0||a.dur<=0){spark(a.x,a.y+1,a.z,20,0x9fe8c0);scene.remove(a.rig.g);Al.splice(i,1);continue}
  const D=a.D,e=closest(a.x,a.z,14),dP=hyp(P.x-a.x,P.z-a.z);let sp=0,mv=null;if(dP>18&&D[4]){a.x=P.x+rnd(-2,2);a.z=P.z+rnd(-2,2);collide(a,.4)}
  if(a.st==='atk'){if(!a.did&&a.t>.3){a.did=1;const d=P.pow*D[3]*P.sumD;if(a.tg&&alive(a.tg)){if(a.t0==='torre'||a.t0==='anjo')shoot({x:a.x,z:a.z,yaw:Math.atan2(a.tg.x-a.x,a.tg.z-a.z),d,spd:26,col:a.t0==='anjo'?0xffe090:0xe8d8a0,shape:a.t0==='anjo'?'orbe':'flecha',r:.4,ally:1});else if(hyp(a.tg.x-a.x,a.tg.z-a.z)<D[5]+a.tg.r+.6){hurtE(a.tg,d,{raw:1,fx:1});a.tg.po+=6;sfx('hit')}}}if(a.t>.65)a.st='free'}
  else if(e&&!e.asleep&&dP<16){const d=hyp(e.x-a.x,e.z-a.z)-e.r;a.yaw+=adiff(a.yaw,Math.atan2(e.x-a.x,e.z-a.z))*Math.min(1,dt*10);if(d<D[5]){if(a.cd<=0){a.st='atk';a.t=0;a.did=0;a.tg=e;a.cd=a.t0==='golem'?1.5:1}}else mv=a.yaw}
  else if(dP>3.2)mv=Math.atan2(P.x-a.x,P.z-a.z);
  if(mv!==null&&D[4]){a.yaw+=adiff(a.yaw,mv)*Math.min(1,dt*9);sp=D[4];a.x+=Math.sin(a.yaw)*sp*dt;a.z+=Math.cos(a.yaw)*sp*dt}for(const b of Al)if(b!==a){const dx=a.x-b.x,dz=a.z-b.z,d=hyp(dx,dz);if(d<.8&&d>.01){a.x+=dx/d*dt*2;a.z+=dz/d*dt*2}}collide(a,.35);a.y=gy(a.x,a.z);a.rig.g.position.set(a.x,a.y,a.z);a.rig.g.rotation.y=a.yaw;animate(a.rig,dt,a.st==='atk'?{m:'atk',p:a.t/.65,an:a.an,wf:.42,sp:0}:{m:'idle',sp})}}

/* ---- IA inimiga ---- */
function startAct(e,name){const A=ATK[name];const tg=e.tg;e.act={A,t:0,did:0,name};e.st='atk';const w=A.wu*(e.enr?.86:1);e.act.wu=w;const yaw=e.yaw,c=e.sc>1.5?1:1;
 if(A.k==='arc')e.act.w=warn('arc',e.x,e.z,yaw,A.rng*(e.boss?1:e.sc)+.3,A.arc);
 else if(A.k==='circ'){const o=(A.off||0)*(e.boss?1:e.sc);e.act.px=e.x+Math.sin(yaw)*o;e.act.pz=e.z+Math.cos(yaw)*o;e.act.w=warn('circ',e.act.px,e.act.pz,0,A.r)}
 else if(A.k==='leap'){e.act.px=tg.x;e.act.pz=tg.z;const d=hyp(tg.x-e.x,tg.z-e.z);if(A.fast&&d>A.rng){e.act.px=e.x+Math.sin(yaw)*A.rng;e.act.pz=e.z+Math.cos(yaw)*A.rng}e.act.w=warn('circ',e.act.px,e.act.pz,0,A.r)}
 else if(A.k==='charge')e.act.w=warn('line',e.x,e.z,yaw,A.d,A.w);
 else if(A.k==='tele'){e.act.tele=1}
 if(e.boss&&A.k!=='arc')sfx('roar')}
function hitArc(e,rg,arc,d,o){const tgts=[P,...Al];{const an=e.act?.A.an;slash(e.x,e.y+.95*e.sc,e.z,e.yaw,rg,Math.max(1.3,arc),e.boss?W.th.glow:0xff9a70,an==='over'?1.32:rnd(-.25,.25),an==='slL'||an==='over'?-1:1)}sfx('swing');for(const q of tgts){const dd=hyp(q.x-e.x,q.z-e.z);if(dd<rg+q.r&&(Math.abs(adiff(e.yaw,Math.atan2(q.x-e.x,q.z-e.z)))<arc/2+.12||dd<e.r+.3)){if(q===P)hurtP(d,e,o);else q.hp-=d}}}
function fire(e){const A=e.act.A,d=e.dmg*A.m,o={st:e.elite?.[1].st||A.st,kb:A.kb};if(e.elite?.[1].ls)e.hp=Math.min(e.hpM,e.hp+e.hpM*.04);
 switch(A.k){case'arc':hitArc(e,A.rng*(e.boss?1:e.sc)+.25,A.arc,d,o);break;
 case'circ':enemyBlast(e.act.px,e.act.pz,A.r,d,A.col||0xffa070,o.st,A.kb);break;
 case'proj':{const n=A.n||1,y=Math.atan2(e.tg.x-e.x,e.tg.z-e.z);for(let i=0;i<n;i++)shoot({foe:1,src:e,x:e.x+Math.sin(y)*.6,z:e.z+Math.cos(y)*.6,yaw:y+(n>1?(i/(n-1)-.5)*A.spread:0),d,spd:A.spd,col:A.col,shape:A.shape,hom:A.hom,r:.35,rng:26,st:o.st});sfx('shoot');break}
 case'ring':{const n=A.n+(e.enr?4:0);for(let k=0;k<(e.enr?2:1);k++)later(k*.5,()=>{if(e.dead)return;for(let i=0;i<n;i++)shoot({foe:1,src:e,x:e.x,z:e.z,yaw:i/n*6.283+k*.2,d,spd:A.spd,col:A.col,r:.35,rng:26})});sfx('shoot');break}
 case'rain':for(let i=0;i<A.n;i++){const a=rnd(6.28),r=i?rnd(1.5,7):0,x=P.x+Math.cos(a)*r,z=P.z+Math.sin(a)*r;later(i*.13,()=>{const w=warn('circ',x,z,0,A.r);let t=0;FX.push({t:0,d:.95,u(p){w.upd(p)},e(){w.end();beam(x,z,A.col,.6,.3);enemyBlast(x,z,A.r,d,A.col,W.n===2?['poison',3]:null)}})})}break;
 case'call':for(let i=0;i<2+(e.enr?1:0);i++){const a=rnd(6.28),q=mkEnemy(e.D.add,e.x+Math.cos(a)*4,e.z+Math.sin(a)*4);q.hpM=q.hp=q.hpM*.55;q.st='chase';q.minion=1;spark(q.x,q.y+1,q.z,24,W.th.glow,{up:6})}break}}
function updE(e,dt){
 const r=e.rig;if(e.dead){e.t+=dt;animate(r,dt,{m:'die',sp:0});if(e.t>1.3)r.g.position.y-=dt*.9;if(e.fl>0&&(e.fl-=dt)<=0)flash(r,0);if(e.t>2.8){scene.remove(r.g);e.gone=1}return}
 const dP=hyp(P.x-e.x,P.z-e.z);const vis=dP<46;r.g.visible=vis&&!e.asleep;if(!vis&&!e.boss)return;if(e.asleep||e.npcCalm){if(e.npcCalm){e.y=gy(e.x,e.z);r.g.position.set(e.x,e.y,e.z);animate(r,dt,{m:'idle',sp:0})}return}
 if(e.fl>0&&(e.fl-=dt)<=0)flash(r,0);if(e.barT>0)e.barT-=dt;if(e.poT>0){if((e.poT-=dt)<=0)e.po=0}
 /* status */let slow=1,stop=0;for(const s in e.stt){if((e.stt[s]-=dt)<=0){delete e.stt[s];continue}if(s==='freeze'){slow=e.boss?.6:0;if(!e.boss)stop=1}if(s==='stun')stop=1;if(s==='root')slow=Math.min(slow,.05)}
 e.dot=(e.dot||0)-dt;if(e.dot<=0){e.dot=.5;const S=e.stt,b=P.pow*.5;let d=0,c=0;if(S.burn){d+=b*.34;c=0xff8030}if(S.poison){d+=b*.26;c=0x90d050}if(S.bleed){d+=b*.3;c=0xd03030}if(d){hurtE(e,d,{raw:1});spark(e.x,e.y+r.h*.6,e.z,4,c,{sp:1,up:2,g:0})}if(S.freeze)spark(e.x,e.y+r.h*.5,e.z,5,0xb0e8ff,{sp:.6,up:1,g:0,j:.4});if(e.dead)return}
 e.vx*=Math.exp(-dt*7);e.vz*=Math.exp(-dt*7);e.x+=e.vx*dt;e.z+=e.vz*dt;e.t+=dt;let sp=0,an={m:'idle',sp:0};
 let tg=P,td=dP;const hid=P.buffs.some(b=>b.id==='oculto');if(P.st==='dead')td=99;for(const a of Al){const d=hyp(a.x-e.x,a.z-e.z)+(hid?-20:1.5);if(d<td){td=d;tg=a}}if(hid&&tg===P)td=99;e.tg=tg;td=hyp(tg.x-e.x,tg.z-e.z);const ta=Math.atan2(tg.x-e.x,tg.z-e.z);
 if(stop&&e.st!=='stun')an={m:e.stt.stun?'stun':'idle',sp:0};
 else if(e.st==='stun'){an={m:'stun',sp:0};if(e.t>e.dur){e.st='chase';e.cd=.4}}
 else if(e.st==='idle'){if(e.wt===undefined||e.t>e.wt){e.t=0;e.wt=rnd(2,5);e.wa=Math.random()<.55?null:Math.atan2(e.hx+rnd(-5,5)-e.x,e.hz+rnd(-5,5)-e.z)}if(e.wa!=null){e.yaw+=adiff(e.yaw,e.wa)*Math.min(1,dt*4);sp=e.spd*.35}if(dP<(hid?3:11.5)&&P.st!=='dead'&&!e.boss&&(!W.grid||pathD(e)<8)){aggro(e)}}
 else if(e.st==='atk'){const a=e.act;if(!a)e.st='chase';else{a.t+=dt*(slow<1&&slow>.1?slow:1);const A=a.A,p=a.t/a.wu;
  if(!a.did){if(p<.62&&A.k!=='leap'&&A.k!=='charge'||A.k==='charge'&&p<.5){e.yaw+=adiff(e.yaw,ta)*Math.min(1,dt*(e.boss?4:5));if(a.w&&A.k==='arc')tilt(a.w.g,e.x,e.z,e.yaw);if(a.w&&A.k==='circ'&&A.off){const o=A.off*(e.boss?1:e.sc);a.px=e.x+Math.sin(e.yaw)*o;a.pz=e.z+Math.cos(e.yaw)*o;tilt(a.w.g,a.px,a.pz,0)}if(a.w&&A.k==='charge')tilt(a.w.g,e.x,e.z,e.yaw)}
   if(a.tele&&p>.45){a.tele=0;spark(e.x,e.y+1,e.z,30,0xa8e8f0);const b=tg.yaw??0,bx=tg.x-Math.sin(b)*(A.r-.4),bz=tg.z-Math.cos(b)*(A.r-.4);e.x=bx;e.z=bz;collide(e,e.r);e.yaw=Math.atan2(tg.x-e.x,tg.z-e.z);spark(e.x,gy(e.x,e.z)+1,e.z,30,0xa8e8f0);a.w=warn('arc',e.x,e.z,e.yaw,A.r+.4,A.arc)}
   a.w?.upd(clamp(p,0,1));
   if(A.k==='leap'&&p>.6){const q=(p-.6)/.4;if(!a.sx){a.sx=e.x;a.sz=e.z;e.yaw=Math.atan2(a.px-e.x,a.pz-e.z)}const z=clamp(q,0,1),off=A.fast?0:.9;e.x=lerp(a.sx,a.px-Math.sin(e.yaw)*off,z);e.z=lerp(a.sz,a.pz-Math.cos(e.yaw)*off,z);e.lift=Math.sin(z*PI)*(A.fast?.9:4)}
   if(p>=1){a.did=1;a.w?.end();a.w=null;e.lift=0;if(A.k==='charge'){a.ch=.42;a.hit=0}else if(A.k==='leap')enemyBlast(a.px,a.pz,A.r,e.dmg*A.m,0xffa070,e.elite?.[1].st,A.kb);else if(A.k==='tele')hitArc(e,A.r+.5,A.arc,e.dmg*A.m,{});else fire(e);if(A.k!=='charge'&&A.k==='arc'){e.vx+=Math.sin(e.yaw)*(e.boss?5:2.6);e.vz+=Math.cos(e.yaw)*(e.boss?5:2.6)}a.t=a.wu}}
  else{if(a.ch>0){a.ch-=dt;const v=A.d/.42;e.x+=Math.sin(e.yaw)*v*dt;e.z+=Math.cos(e.yaw)*v*dt;spark(e.x,e.y+.3,e.z,3,0xffa060);if(!a.hit&&hyp(P.x-e.x,P.z-e.z)<A.w*.5+e.r+.35){a.hit=1;hurtP(e.dmg*A.m,e,{kb:A.kb})}}
   if(a.t-a.wu>(A.rec*(e.enr?.8:1))+(A.k==='charge'?.4:0)){e.act=null;if(A.next&&td<9)startAct(e,A.next);else{e.st='chase';e.cd=(e.boss?rnd(.8,1.7):rnd(1.3,2.8))*(e.enr?.7:1)}}}
  if(e.act){const a2=e.act;an={m:'atk',p:a2.did?.5+.5*clamp((a2.t-a2.wu)/A.rec,0,1):.49*clamp(a2.t/a2.wu,0,1),an:A.an,wf:.49,sp:0}}else an={m:'idle',sp:0}}}
 else{ /* perseguir */e.cd-=dt;e.yaw+=adiff(e.yaw,ta)*Math.min(1,dt*(e.boss?5:7));const D=e.D,rn=ATK[D.atk[0]].rng,busy=En.filter(q=>q.act&&!q.dead&&!q.boss).length,can=e.boss||busy<(W.n>2?2:1);
  if(!e.boss&&!e.minion&&(hyp(e.x-e.hx,e.z-e.hz)>30&&td>9||td>34)){e.st='idle';e.hx=e.x;e.hz=e.z}
  if(e.cd<=0&&can&&slow>.1&&(!W.grid||los(e.x,e.z,tg.x,tg.z))){let pool=D.atk.concat(e.enr?D.p2:[]).filter(k=>{const A=ATK[k],m=A.rng*(A.k==='arc'&&!e.boss?e.sc:1);if(A.k==='call'&&En.filter(q=>q.minion&&alive(q)).length>2)return false;return td<m*(A.k==='arc'||A.k==='circ'?.92:1)+tg.r&&!(A.k==='leap'&&!A.fast&&td<4)&&!(A.k==='charge'&&td<5)});if(e.boss&&pool.length>1)pool=pool.filter(k=>k!==e.last);if(pool.length){const k=pick(pool);e.last=k;startAct(e,k)}}
  if(e.st==='chase'){let a=W.grid?navA(e,ta,tg):ta,go=0;if(D.keep){if(td>D.keep+2)go=1;else if(td<D.keep-4){a=ta+PI;go=.7}else{a=ta+PI/2*(e.ph||(e.ph=Math.random()<.5?1:-1));go=.45}}else if(td>rn*.75+tg.r)go=1;else if(!can||e.cd>.3){a=ta+PI/2*(e.ph||(e.ph=Math.random()<.5?1:-1))+(td<1.6?.9*(e.ph):0);go=.35}
   if(go){sp=e.spd*go*slow;e.x+=Math.sin(a)*sp*dt;e.z+=Math.cos(a)*sp*dt;if(e.stk===undefined)e.stk=0;const mv=hyp(e.x-(e.ox||0),e.z-(e.oz||0));if(go===1&&mv<sp*dt*.25)e.stk+=dt;else e.stk=Math.max(0,e.stk-dt*.5);if(e.stk>.25){const b=ta+1.3*(e.ph||(e.ph=1));e.x+=Math.sin(b)*sp*dt*1.4;e.z+=Math.cos(b)*sp*dt*1.4;if(e.stk>1.2){e.ph*=-1;e.stk=0}}}}}
 if(e.st==='idle'&&sp){e.x+=Math.sin(e.yaw)*sp*dt;e.z+=Math.cos(e.yaw)*sp*dt}
 e.ox=e.x;e.oz=e.z;for(const q of En)if(q!==e&&alive(q)&&!q.asleep){const dx=e.x-q.x,dz=e.z-q.z,m=e.r+q.r+.15,d2=dx*dx+dz*dz;if(d2<m*m&&d2>1e-5){const d=Math.sqrt(d2),k=(m-d)*.5*(q.boss?1.6:1);if(!e.boss){e.x+=dx/d*k;e.z+=dz/d*k}}}
 collide(e,e.r);if(W.room);else if(!e.boss&&!e.minion){const dx=e.x-W.ar.x,dz=e.z-W.ar.z,d=hyp(dx,dz);if(d<W.ar.r+1){e.x=W.ar.x+dx/d*(W.ar.r+1);e.z=W.ar.z+dz/d*(W.ar.r+1)}}else{const dx=e.x-W.ar.x,dz=e.z-W.ar.z,d=hyp(dx,dz);if(d>W.ar.r-1.2){e.x=W.ar.x+dx/d*(W.ar.r-1.2);e.z=W.ar.z+dz/d*(W.ar.r-1.2)}}
 if(e.boss&&!e.enr&&e.hp<e.hpM*.5){e.enr=1;cancelAct(e);e.st='stun';e.t=0;e.dur=.8;banner(e.n,'está furioso');sfx('roar');wave(e.x,e.z,9,W.th.glow,.8);G.shake=.4}
 if(an.m==='idle')an.sp=sp;e.y=gy(e.x,e.z);r.g.position.set(e.x,e.y+(e.lift||0),e.z);r.g.rotation.y=e.yaw;if(!stop||e.stt.stun)animate(r,dt,an)}
