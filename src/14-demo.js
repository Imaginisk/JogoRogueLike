/* ===== FLUXO DA SALA, CÂMERA ISOMÉTRICA, DEFESA E CONTROLES ===== */
const ISO={yaw:-PI*.75,pit:.80,fov:25,dist:27,min:17,max:38};
function zoomBy(d){if(G.st!=='play')return;ISO.dist=G.dist=clamp(G.dist+d,ISO.min,ISO.max);try{localStorage.setItem('veupx.cam',G.dist)}catch(e){}}
/* a roda do mouse muda a distância e a escolha fica guardada */
{let v=0;try{v=+localStorage.getItem('veupx.cam')}catch(e){}if(v>=ISO.min&&v<=ISO.max)ISO.dist=v;else if(matchMedia('(pointer:coarse)').matches)ISO.dist=23}
const TCH=matchMedia('(pointer:coarse)').matches;if(TCH)document.documentElement.classList.add('tch');
if(TCH&&QAUTO)setQual('media');
/* ---- defesa: escudo segura melhor; levantar a guarda na hora certa apara ---- */
function guardHit(d,src,o){const a=Math.abs(adiff(P.yaw,Math.atan2(src.x-P.x,src.z-P.z)));if(a>1.45)return d;const sh=P.rig.v2?.shield,at=src.e&&!src.dead?src:null;
 if(G.t-(P.gT??-9)<.2){num(P.x,P.y+2.3,P.z,'Aparado','#ffe0a0');sfx('perf');G.slow=.3;G.hitstop=.08;spark(P.x+Math.sin(P.yaw)*.6,P.y+1.3,P.z+Math.cos(P.yaw)*.6,26,0xffc070,{sp:7,up:3});P.sta=Math.min(P.stM,P.sta+14);if(at){at.po+=at.poM*(at.boss?.34:1);at.poT=3;if(at.po>=at.poM&&at.st!=='stun'){at.po=0;cancelAct(at);at.st='stun';at.t=0;at.dur=at.boss?2.4:1.7;num(at.x,at.y+at.rig.h+.5,at.z,'Guarda quebrada','#f0a03c')}}return true}
 const c=d*(sh?.75:1.15)+(o.kb?8:0);P.stR=.7;if(P.sta<c){P.sta=0;P.guard=0;num(P.x,P.y+2.3,P.z,'Sem vigor','#c0a070');return d*.7}P.sta-=c;sfx('hit');G.shake=Math.max(G.shake,.16);spark(P.x+Math.sin(P.yaw)*.6,P.y+1.2,P.z+Math.cos(P.yaw)*.6,14,0xffb060,{sp:5});const b=Math.atan2(P.x-src.x,P.z-src.z),k=o.kb?.9:.28;P.x+=Math.sin(b)*k;P.z+=Math.cos(b)*k;collide(P,P.r);if(sh){num(P.x,P.y+2.2,P.z,'Defendido','#cbbf9f');return true}num(P.x,P.y+2.2,P.z,'Defendido','#cbbf9f');return Math.max(1,d*.22)}
/* ---- mira pelo cursor ---- */
const MS={x:0,y:0,t:-99},_ray=new T.Raycaster(),_pl=new T.Plane(new T.Vector3(0,1,0),0),_hp=new T.Vector3();
function aimYaw(){if(G.t-MS.t>6||TCH)return null;_ray.setFromCamera(_v2.set(MS.x/innerWidth*2-1,1-MS.y/innerHeight*2,0),cam);_pl.constant=-(P.y+.9);if(!_ray.ray.intersectPlane(_pl,_hp))return null;const dx=_hp.x-P.x,dz=_hp.z-P.z;return hyp(dx,dz)<.4?null:Math.atan2(dx,dz)}
function guardAim(){const a=aimYaw();if(a!==null)return a;const e=closest(P.x,P.z,9);return e?Math.atan2(e.x-P.x,e.z-P.z):null}
{const at=attack,ct=cast;attack=function(h){if(G.st==='play'&&P.st==='free'&&!G.lock){const a=aimYaw();if(a!==null)P.yaw=a}at(h)};cast=function(i){if(G.st==='play'&&P.st==='free'&&!G.lock){const a=aimYaw();if(a!==null)P.yaw=a}ct(i)}}
/* golpe pesado racha a parede falsa */
const _bp=breakPots;breakPots=function(x,z,r){_bp(x,z,r);const s=W?.sec;if(s&&s.hp>0&&hyp(s.x+.2-x,s.z-z)<r+1.25&&x<-8.8){s.hp--;s.m.position.x-=.05;s.m.rotation.y+=.015;sfx('boom');G.shake=.3;spark(s.x+.3,1.2,s.z,30,0x8a8272,{sp:4,up:3});if(s.hp<=0){worldG.remove(s.m);W.col=W.col.filter(c=>c!==s.c);W.found=1;for(let i=0;i<9;i++){const b=new T.Mesh(rockG(rnd(.12,.3),.8,i),EMAT);b.userData.keep=0;}
  for(let i=0;i<4;i++)later(i*.05,()=>spark(s.x,.6+i*.4,s.z,34,0x9a9080,{sp:5,up:2,l:1.1}));banner('Passagem secreta','A parede estava só fingindo');stress(-10);addXp(12)}}};
/* ---- baú sombrio ---- */
function sarcChest(){const L=()=>{const b=PB(),r=RNG(5);for(let i=0;i<4;i++)brick(b,0,.1+i*.0+.12*i,0,1.0,.115,.6,i%2?'#4d3b2b':'#443425',r,0,5,.012);for(const x of[-.36,.36])b.box(x,.27,0,.09,.52,.66,'#5b5a55',2);b.box(0,.06,0,1.06,.08,.66,'#54524d',2);b.box(0,.4,.32,.2,.2,.05,'#8a7040',2);b.gem(0,.39,.36,.03,.045,.02,'#1a1712',2);return packGeo([{v:b.v}],{cos:.8})},K=()=>{const b=PB();PACK.Build.D=1;for(let i=0;i<7;i++){const a=i/7*PI,c=(i+1)/7*PI,p=(t,x)=>[x,Math.sin(t)*.24,.3-Math.cos(t)*.3+0];b.quad(p(a,-.5),p(a,.5),p(c,.5),p(c,-.5),i%2?'#4d3b2b':'#443425',5);b.quad(p(c,-.5),p(c,.5),p(a,.5),p(a,-.5),'#2a2018',5);for(const x of[-.36,.36])b.quad(p(a,x-.05).map((v,k)=>k===1?v+.02:v),p(a,x+.05).map((v,k)=>k===1?v+.02:v),p(c,x+.05).map((v,k)=>k===1?v+.02:v),p(c,x-.05).map((v,k)=>k===1?v+.02:v),'#5b5a55',2);for(const x of[-.5,.5])b.tri([x,0,.3],p(a,x),p(c,x),'#3a2c20',5)}PACK.Build.D=0;return packGeo([{v:b.v}],{cos:.8})};
 const g=new T.Group(),a=new T.Mesh(cached('dcb',L),DMAT),b=new T.Mesh(cached('dcl',K),DMAT);a.userData.keep=b.userData.keep=1;a.castShadow=b.castShadow=a.receiveShadow=true;b.position.set(0,.53,-.3);g.add(a,b);g.lid=b;return g}
function chestV(x,z,ry,rar){const m=sarcChest();m.position.set(x,gy(x,z),z);m.rotation.y=ry;worldG.add(m);return addIt({x,z,r:2,solid:.55,k:'bau',l:'Abrir baú',m,f(o){o.dead=1;m.lid.rotation.x=-1.4;sfx('pick');spark(x,o.y+.7,z,26,0xffb050,{up:5});drop('item',x,z,mkItem({rar}));drop('item',x,z,mkItem({luck:20}));drop('gold',x,z,Math.round(rnd(20,40)));drop('pot',x,z,pick(['cura','furia','lucidez']));for(let i=0;i<2;i++)drop('mat',x,z,pick(['osso','ferro','tecido']))}})}
/* ---- etapas ---- */
let SL={w:0,t:0};
/* ninguém sai da sala: salão, passagem do portão e alcova são as únicas áreas válidas */
const _col=collide;collide=function(o,rad){_col(o,rad);if(!W.room)return;const m=Math.min(rad,.5),A=[[-SX+m,SX-m,-SZ+m,SZ-m]];if(W.gate.o)A.push([-SX-1.2,-SX+m,.35,2.05]);if(W.found)A.push([-SX-3.6,-SX+m,5.2,7.4]);let b=1e9,bx=o.x,bz=o.z;for(const[a,c,d,e]of A){const x=clamp(o.x,a,c),z=clamp(o.z,d,e),q=hyp(x-o.x,z-o.z);if(q<b){b=q;bx=x;bz=z}}o.x=bx;o.z=bz};
let salaObj=()=>!P.eq.arma?'Reviste o corpo':SL.w<=1?'Avance pela cripta':SL.w===2?'Sobreviva':SL.w===3?'Algo se levanta do trono':SL.w===4?'Derrote o carcereiro':'Saia pelo portão';
function spawnV(k,x,z,o={}){const e=mkEnemy(k,x,z,o);if(G.loop){e.hpM=e.hp*=1+G.loop*.3}if(o.st)e.st=o.st;if(o.yaw!==undefined)e.yaw=o.yaw;if(o.fall){e.fall=o.fall;e.lift=o.fall;e.cd=1.2}return e}
const SZ0C=6.3;
function openGate(){if(W.gate.o)return;W.gate.o=1;sfx('boom');G.shake=.25;later(1.1,()=>{W.col=W.col.filter(c=>c!==W.gate.c)})}
function updSala(dt){const w=W;if(w.gate&&w.gate.o&&w.gate.y<2.7){w.gate.y=Math.min(2.7,w.gate.y+dt*2);w.gate.m.position.y=w.gate.y+rnd(-.008,.008)}
 for(const e of En)if(e.fall>0){e.fall-=dt*13;e.lift=Math.max(0,e.fall);e.act=null;e.st='chase';if(e.fall<=0){e.lift=0;sfx('roll');spark(e.x,.2,e.z,14,0x8a8272,{sp:3})}}
 if(w.gl)w.gl.material.opacity=.3+.14*Math.sin(G.t*3);
 if(G.st!=='play'||P.st==='dead')return;const live=En.filter(e=>alive(e)&&!e.wait&&!e.npcCalm).length;SL.t+=dt;
 if(SL.w===0&&(P.x<3.5||P.z<2.6||live<3)){SL.w=1;SL.t=0}
 else if(SL.w===1&&!live){SL.w=2;SL.t=0;SL.s=0}
 else if(SL.w===2){if(!SL.s&&SL.t>1.6){SL.s=1;openGate();banner('O portão se abre','Eles ouviram você');const L=G.loop||0;later(.9,()=>{spawnV('saq',-SX-.9,1.2,{st:'chase',yaw:PI/2})});later(2,()=>{spawnV('aco',-SX-.9,1.2,{st:'chase',yaw:PI/2})});for(let i=0;i<2+L;i++)later(1.4+i*.45,()=>{const a=rnd(6.28);const x=clamp(P.x+Math.cos(a)*4,-9,9),z=clamp(P.z+Math.sin(a)*4,-4,7.5);spawnV('ara',x,z,{st:'chase',fall:7})})}else if(SL.s&&SL.t>5&&!live){SL.w=3;SL.t=0}}
 else if(SL.w===3){if(SL.t>1&&!SL.r){SL.r=1;sfx('roar');G.shake=.5;for(const t of w.torch)t.boost=1}if(SL.t>2.2&&P.st==='free'&&!G.pause){SL.w=4;const e=G.warden;e.npcCalm=0;e.wait=0;e.st='chase';e.cd=1.4;G.boss=e;banner(e.n,CARC.say);G.lock=null}}}
{const st=step;step=function(dt){st(dt);if(W?.room)updSala(dt)}}
UI.death=function(){ACT=[];this.open(`<h2>Você morreu</h2><p class="talk">${['A cela está fria. Há um risco novo na parede. Você não lembra de ter feito.','Alguém arrasta seu corpo de volta. Alguém com as suas botas.','A masmorra não mata ninguém. Ela só recomeça a frase.'][META.runs%3]}</p><div class="stat"><div>Nível<b>${P.lv}</b></div><div>Mortos por você<b>${P.kills}</b></div></div><div class="acts" style="margin-top:16px"><button class="btn go" ${A(()=>{this.close();newRun(P.cls,P.race)})}>Acordar de novo</button><button class="btn" ${A(()=>{this.close();toPick()})}>Trocar de personagem</button></div>`,false)};
/* ---- câmera isométrica em perspectiva ---- */
let ccx=0,ccz=0,ccy=0,ccd=18;const snapCam=()=>{ccx=P.x;ccz=P.z;ccy=P.y;ccd=ISO.dist};
G.dist=ISO.dist;cam.near=.5;cam.far=90;
updCam=function(dt,rdt){const por=innerWidth/innerHeight;
 if(G.st==='title'){const t=G.t;cam.fov=30;cam.updateProjectionMatrix();const a=ISO.yaw+Math.sin(t*.06)*.09,p=.5,D=por<1?20:19.5,x=por<1?.7:1.2,z=por<1?-3.4:-3.6;cam.position.set(x-Math.sin(a)*Math.cos(p)*D,1.3+Math.sin(p)*D,z-Math.cos(a)*Math.cos(p)*D);cam.lookAt(x+(por<1?0:-1.9),por<1?-.4:1.6,z+(por<1?0:1.9));return}
 if(G.st==='pick'){const t=G.t,s=(RACE[P.race]||{}).s||1,D=por<1?13.5:8.8,a=P.yaw+.32+Math.sin(t*.4)*.3,sh=por<1?0:.62*D/5.4*.95;cam.fov=28;cam.updateProjectionMatrix();cam.position.set(P.x+Math.sin(a)*D,P.y+1.55*s+.35,P.z+Math.cos(a)*D);cam.lookAt(P.x+Math.cos(a)*sh,P.y+(por<1?-.12:1.02)*s,P.z-Math.sin(a)*sh);return}
 if(cam.fov!==ISO.fov){cam.fov=ISO.fov;cam.updateProjectionMatrix()}
 const L=G.lock;if(L&&(!alive(L)||hyp(L.x-P.x,L.z-P.z)>30))G.lock=null;G.yaw=ISO.yaw;const k=1-Math.exp(-rdt*7);let tx=P.x,tz=P.z;const F=G.boss||G.lock;if(F){tx=lerp(tx,F.x,.34);tz=lerp(tz,F.z,.34)}ccx=lerp(ccx,tx,k);ccz=lerp(ccz,tz,k);ccy=lerp(ccy,P.y,k);if(hyp(ccx-P.x,ccz-P.z)>18)snapCam();if(scene.fog&&W?.grid&&W.fd)scene.fog.density=W.fd*17/Math.max(17,ccd);
 const D0=G.dist*(por<.8?1.3:por<1.2?1.15:1)*(G.boss?1.14:1);ccd=lerp(ccd,D0,1-Math.exp(-rdt*3));G.shake=Math.max(0,G.shake-rdt*1.4);const s=reduced?0:G.shake*.3,cp=Math.cos(ISO.pit),sp=Math.sin(ISO.pit);G.cb=lerp(G.cb||0,G.boss?1.7:0,1-Math.exp(-rdt*3));cam.position.set(ccx-Math.sin(ISO.yaw)*cp*ccd+rnd(-s,s),ccy+1+G.cb+sp*ccd+rnd(-s,s),ccz-Math.cos(ISO.yaw)*cp*ccd+rnd(-s,s));cam.lookAt(ccx,ccy+1+G.cb,ccz);
 /* recorte em volta do herói quando algo passa na frente */_v.set(P.x,P.y+1,P.z).project(cam);UHOLE.value.set((_v.x*.5+.5)*RT.width,(_v.y*.5+.5)*RT.height,RT.height*3.1/ccd,1);UPV.value.set(0,0,_v2.set(P.x,P.y+1,P.z).applyMatrix4(cam.matrixWorldInverse).z*-1)};
let shN=0;/* sombras: a do herói a cada quadro (ou alternado), as fixas mais espaçadas */
function shadowBudget(){shN++;const lo=QUAL[QK].ps<2;plight.shadow.autoUpdate=false;PL[0].shadow.autoUpdate=false;sun.shadow.autoUpdate=false;if(shN<4||(lo?shN%3===0:shN%2===0))plight.shadow.needsUpdate=true;if(shN<4||shN%(lo?6:4)===1)PL[0].shadow.needsUpdate=true;if(shN<4||(lo?shN%3===1:shN%2===1))sun.shadow.needsUpdate=true}
updWorld=function(dt){shadowBudget();const f=UT.value,w=W,play=G.st==='play';if(!play)UHOLE.value.w=0;UP.value.set(P.x,P.y,P.z);if(w.dust)w.dust.material.uniforms.h.value=RT.height*.5/Math.tan(cam.fov*PI/360)*2.2;
 for(let i=0;i<PL.length;i++){const l=PL[i],t=w.torch[i];if(!t){l.intensity=0;continue}l.position.set(t.x,t.y+.35,t.z);l.color.set(t.c);t.b=lerp(t.b||0,t.boost&&SL.w<5?1:0,dt*2);l.intensity=t.i*(1+t.b*.5)*(1+Math.sin(f*11+t.p)*.07+Math.sin(f*23.7+t.p*3)*.05+Math.sin(f*5.1+t.p)*.05);l.distance=15;if(t.m)t.m.scale.setScalar(t.s*(1+t.b*.3+Math.sin(f*12+t.p)*.07))}
 for(let i=0;i<4;i++){const t=w.torch[i];if(t&&Math.random()<dt*(5+(t.b||0)*14))spark(t.x,t.y-.2,t.z,1,0xff8a30,{sp:.4,up:2,g:-1.3,l:1.5,sz:.045})}
 if(w.grate&&Math.random()<dt*7)spark(w.grate.x+rnd(-.7,.7),.1,w.grate.z+rnd(-.7,.7),1,0xff6a24,{sp:.2,up:1.4,g:-.8,l:1.8,sz:.04});
 const F=P.rig?.fire;if(F){F.getWorldPosition(_v);plight.position.set(lerp(P.x,_v.x,.8)+.12,_v.y+1,lerp(P.z,_v.z,.8)+.12);plight.intensity=(play?22:22)*(1+Math.sin(f*13)*.07+Math.sin(f*29)*.05);plight.color.set(0xff9448);if(play&&Math.random()<dt*5)spark(_v.x,_v.y+.4,_v.z,1,0xff8a30,{sp:.3,up:1.4,g:-1,l:.8,sz:.035})}
 else{plight.position.set(P.x+1.1,P.y+3.1,P.z+1.1);plight.intensity=play?21:20;plight.color.set(0xffb27a)}plight.distance=13;
 if(!play){const s=G.st==='pick'?1:0;plight.position.set(P.x+Math.sin(P.yaw+.75)*2.3,P.y+2.6,P.z+Math.cos(P.yaw+.75)*2.3);plight.intensity=s?34:0;plight.color.set(0xffead2)}};
/* ---- telas ---- */
const TW={guerreiro:'espada'};
function heroPose(cls){P=newPlayer(cls,pr);P.x=0;P.z=-3.1;P.y=0;P.yaw=.5;recompute(1)}
scenery=heroPose;
toTitle=function(){const old=P?.rig;clearFloor();if(old)scene.remove(old.g);if(Orb){scene.remove(Orb.g);Orb=null}G.st='title';G.floor=0;G.loop=0;genSala(1377);pr='humano';heroPose('paladino');P.x=1.6;P.z=-1.7;P.yaw=PI+.35;setRig();setWeapon(P.rig,'espada',null);const B=mkEnemy('boss',0,-6.9,{boss:CARC});B.npcCalm=1;if(B.rig.wm)B.rig.wm.scale.setScalar(1.3);B.yaw=.1;B.rig.g.visible=true;B.rig.g.position.set(0,.36,-6.9);SL={w:0,t:0};
 show('#title',1);show('#pick',0);show('#hud',0);$('#touch').classList.remove('on');$('#title .row').innerHTML='';const b=(t,c,fn)=>{const e=document.createElement('button');e.className='btn '+c;e.textContent=t;e.onclick=()=>{audioOn();fn()};$('#title .row').append(e)};b('Entrar na cripta','go',toPick)};
toPick=function(){if(G.st!=='title')toTitle();for(const e of En)scene.remove(e.rig.g);En=[];G.st='pick';G.t=0;show('#title',0);show('#hud',0);show('#pick',1);$('#touch').classList.remove('on');drawPick(pc)};
swapRig=function(cls){const o=P.rig;heroPose(cls);P.rig=o;setRig();setWeapon(P.rig,CLS[cls].wpn[0],null);if(P.rig.fire)P.rig.fire.visible=false;const R=RACE[pr];P.rig.g.scale.set(R.w||R.s||1,R.s||1,R.w||R.s||1);P.rig.g.position.set(P.x,P.y,P.z)};
{const eq=equipLook;equipLook=function(){const w=P.eq.arma;if(P.rig.kind==='hum')setWeapon(P.rig,w?w.type:null,w&&w.rar>0?RCOL[w.rar]:null,w?w.sk:'');const f=P.rig.fire;if(f)f.visible=!w||!['arco','besta','alaude','tomo'].includes(w.type)}}
newRun=function(cls,race=pr){const o=P?.rig;P=newPlayer(cls,race);P.rig=o;recompute(1);if(Orb){scene.remove(Orb.g);Orb=null}G.loop=0;G.ord=null;begin();startFloor(0,Math.floor(Math.random()*1e9));later(3.4,()=>P.eq.arma||toast('Há um corpo ao seu lado. Reviste.','#c9a25c'))};
{const bg=begin;begin=function(){bg();G.dist=ISO.dist;$('#touch').classList.toggle('on',TCH)}}
save=function(){};
/* ---- mouse ---- */
canvas.addEventListener('pointerdown',e=>{audioOn();if(G.st!=='play'||G.pause||e.pointerType==='touch')return;MS.x=e.clientX;MS.y=e.clientY;MS.t=G.t;if(e.button===0){attack(0);IN.hold=1}else if(e.button===2)IN.guard=1;else if(e.button===1){toggleLock();e.preventDefault()}});
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;MS.x=e.clientX;MS.y=e.clientY;MS.t=G.t});
addEventListener('pointerup',e=>{if(e.pointerType==='touch')return;if(e.button===2)IN.guard=0;else IN.hold=0});addEventListener('blur',()=>{IN.guard=0});addEventListener('contextmenu',e=>e.preventDefault());
canvas.addEventListener('wheel',e=>{e.preventDefault();zoomBy(Math.sign(e.deltaY)*1.5)},{passive:false});
/* ---- toque ---- */
{const T0=$('#touch'),b=(id,ic,x,y,c='')=>`<button id="${id}" class="${c}" style="--x:${x};--y:${y}">${icon(ic)}<span class="cd" hidden></span><span class="n"></span></button>`;
 T0.innerHTML=`<div id="joy"><i><u></u></i></div>`+b('tA','sword',22,26,'big')+b('tH','hammer',112,20)+b('tD','footprints',106,84)+b('tG','shield-plus',40,116)+[0,1,2,3].map(i=>b('t'+i,'star',[176,172,112,44][i],[24,88,150,182][i])).join('')+b('tF','flask-round',240,24)+b('tI','heart',240,88)+b('tM','backpack',180,152);
 const J=$('#joy'),ji=J.querySelector('i'),ju=J.querySelector('u');let id=null,ox=0,oy=0;const end=()=>{id=null;IN.x=IN.y=0;ji.style.cssText='';ju.style.transform=''};
 J.addEventListener('pointerdown',e=>{audioOn();if(id!==null)return;id=e.pointerId;J.setPointerCapture(id);const r=J.getBoundingClientRect();ox=e.clientX;oy=e.clientY;ji.style.left=ox-r.left+'px';ji.style.top=oy-r.top+'px';ji.style.bottom='auto'});
 J.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;let dx=e.clientX-ox,dy=e.clientY-oy;const l=hyp(dx,dy),m=48;if(l>m){dx*=m/l;dy*=m/l}ju.style.transform=`translate(${dx}px,${dy}px)`;IN.x=dx/m;IN.y=-dy/m});J.addEventListener('pointerup',end);J.addEventListener('pointercancel',end);
 const on=(i,d,u)=>{const q=$('#'+i);q.addEventListener('pointerdown',e=>{e.preventDefault();audioOn();q.classList.add('dn');if(G.st==='play'&&!G.pause)d()});const z=()=>{q.classList.remove('dn');u&&u()};q.addEventListener('pointerup',z);q.addEventListener('pointercancel',z);q.addEventListener('pointerleave',z)};
 on('tA',()=>{attack(0);IN.hold=1},()=>IN.hold=0);on('tH',()=>attack(1));on('tD',dodge);on('tG',()=>IN.guard=1,()=>IN.guard=0);for(let i=0;i<4;i++)on('t'+i,()=>cast(i));on('tF',flask);on('tI',()=>useCons());on('tM',()=>UI.menu('equip'));
 const sl=HUD.slow,up=HUD.upd;HUD.slow=function(){sl.call(this);if(!TCH)return;for(let i=0;i<4;i++){const s=skillAt(i),q=$('#t'+i),ic=s?s.ic:'lock-keyhole';if(q.dataset.i!==ic){q.dataset.i=ic;q.querySelector('svg').outerHTML=icon(ic)}q.classList.toggle('off',!s||P.mn<s.c)}$('#tF .n').textContent=P.flask;$('#tI .n').textContent=P.cons[P.sel]||0};
 HUD.upd=function(dt){up.call(this,dt);if(!TCH||G.st!=='play')return;for(let i=0;i<4;i++){const c=P.cd[i],q=$('#t'+i).querySelector('.cd');q.hidden=!(c>0);if(c>0){const t=''+Math.ceil(c);if(q.textContent!==t)q.textContent=t}}}}
