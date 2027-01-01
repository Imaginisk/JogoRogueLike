/* ===== PACOTE DE MODELOS: decodifica, suaviza e monta armas, móveis, itens e inimigos ===== */
const b64=(s,C)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new C(u.buffer)};
/* devolve {n: sólido, g: partes que brilham}; normais lisas até a quina de 52 graus */
function kitDec(D,rc,key){return cached('kd'+key,()=>{const s=D[0],V=b64(D[1],Int16Array),I=b64(D[2],Uint16Array),M=b64(D[3],Uint8Array),nt=M.length,fn=new Float32Array(nt*3),adj=new Map();
 for(let t=0;t<nt;t++){const a=I[t*3]*3,b=I[t*3+1]*3,c=I[t*3+2]*3,ux=V[b]-V[a],uy=V[b+1]-V[a+1],uz=V[b+2]-V[a+2],vx=V[c]-V[a],vy=V[c+1]-V[a+1],vz=V[c+2]-V[a+2];fn[t*3]=(uy*vz-uz*vy)*s*s;fn[t*3+1]=(uz*vx-ux*vz)*s*s;fn[t*3+2]=(ux*vy-uy*vx)*s*s;for(let k=0;k<3;k++){const v=I[t*3+k];let l=adj.get(v);l||adj.set(v,l=[]);l.push(t)}}
 const L=[[[],[],[],[]],[[],[],[],[]]];for(let t=0;t<nt;t++){const m=KMAT[M[t]],o=L[m[2]===2?1:0],lt=hyp(fn[t*3],fn[t*3+1],fn[t*3+2])||1;let c=rc&&rc[m[0]];if(c===undefined){_c.set(m[1]);_c.multiplyScalar(Math.min(m[2]===1?1.5:1.65,.5/Math.max(_c.r,_c.g,_c.b)))}else{_c.set(c);if(m[0].startsWith('skin'))_c.multiplyScalar(.46)}const cr=_c.r,cg=_c.g,cb=_c.b;
  for(let k=0;k<3;k++){const v=I[t*3+k];let x=0,y=0,z=0;for(const q of adj.get(v)){const l=hyp(fn[q*3],fn[q*3+1],fn[q*3+2])||1;if((fn[q*3]*fn[t*3]+fn[q*3+1]*fn[t*3+1]+fn[q*3+2]*fn[t*3+2])/(l*lt)>.61){x+=fn[q*3];y+=fn[q*3+1];z+=fn[q*3+2]}}const l=hyp(x,y,z)||1;o[0].push(V[v*3]*s,V[v*3+1]*s,V[v*3+2]*s);o[1].push(x/l,y/l,z/l);o[2].push(cr,cg,cb);o[3].push(m[2]===1?1:0)}}
 return{n:L[0][0].length?mkBG(L[0]):null,g:L[1][0].length?mkBG(L[1]):null}})}
function mkBG(o){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(o[0],3));g.setAttribute('normal',new T.Float32BufferAttribute(o[1],3));g.setAttribute('color',new T.Float32BufferAttribute(o[2],3));g.setAttribute('mt',new T.Float32BufferAttribute(o[3],1));g.computeBoundingSphere();return g}
/* junta geometrias já coloridas com matrizes */
function joinBG(L){const o=[[],[],[],[]];for(const[g0,m]of L){if(!g0)continue;const g=g0.clone().applyMatrix4(m);['position','normal','color','mt'].forEach((k,i)=>{const a=g.attributes[k].array;for(let q=0;q<a.length;q++)o[i].push(a[q])});g.dispose()}return o[0].length?mkBG(o):null}
const RCK=o=>o?JSON.stringify(o):'';
function kitMesh(n,rc){const d=kitDec(KDATA[n],rc,n+RCK(rc)),g=new T.Group();if(d.n){const m=new T.Mesh(d.n,MATB);m.castShadow=true;m.userData.keep=1;g.add(m)}if(d.g){const m=new T.Mesh(d.g,MATG);m.userData.keep=1;g.add(m)}return g}

/* variantes de arma: [modelo, nome, dano, duração do golpe, alcance, escala] */
const VAR={
espada:[['','Espada de Cavaleiro',1,1,1,1],['sword_short','Espada Curta',.86,.82,.9,1.15],['sword_longsword','Espada Longa',1.02,1,1.04,1.12],['sword_falchion','Falchion',1.12,1.06,.98,1.12],['sword_rapier','Florete',.86,.78,1.08,1.1],['sword_great','Montante',1.45,1.38,1.2,1.12]],
adaga:[['','Adaga',1,1,1,1],['dagger','Punhal',.94,.92,1,1.15],['dagger_curved','Adaga Curva',1.1,1.05,1,1.15]],
machado:[['','Machado de Guerra',1,1,1,1],['axe_hand','Machadinha',.82,.8,.88,1.2],['axe_great','Machado Grande',1.28,1.25,1.1,1.15],['axe_double','Machado Duplo',1.4,1.36,1.1,1.15]],
martelo:[['','Martelo Pesado',1,1,1,1],['hammer_war','Martelo de Guerra',.84,.84,.92,1.55],['hammer_great','Malho',1.15,1.12,1,1.7]],
maca:[['','Maça Sagrada',1,1,1,1],['mace_flanged','Maça de Flanges',.98,.95,1,1.4],['mace_spiked','Estrela da Manhã',1.12,1.08,1,1.4],['flail','Mangual',1.24,1.18,1.15,1.1]],
lanca:[['','Lança',1,1,1,1],['spear','Lança de Guarda',1,.96,1.05,1.1],['trident','Tridente',1.14,1.08,1,1.2],['halberd','Alabarda',1.38,1.32,1.06,1.1]],
foice:[['','Foice de Batalha',1,1,1,1],['scythe','Foice Longa',1.08,1.05,1.05,1.15],['sickle','Foice Curta',.8,.74,.74,1.35]],
arco:[['','Arco Recurvo',1,1,1,1],['bow_short','Arco Curto',.82,.76,.9,1.5],['bow_long','Arco Longo',1.18,1.16,1.1,1.35]],
cajado:[['','Cajado de Garras',1,1,1,1],['staff_crystal','Cajado de Cristal',1.04,1,1,1.1],['staff_nature','Cajado Vivo',.96,.92,1,1.1],['staff_runic','Cajado Rúnico',1.14,1.1,1,1.1]],
tomo:[['','Grimório',1,1,1,1],['spellbook','Livro de Feitiços',.95,.9,1,1.9],['tome_dark','Tomo Sombrio',1.12,1.08,1,1.9]],
besta:[['crossbow','Besta',1,1,1,1]],alaude:[['lute','Alaúde',1,1,1,1.25]],bastao:[['staff_quarter','Bastão',1,1,1,1.12]],varinha:[['wand','Varinha',1,1,1,1.5]]};
const ARMK={elmo:[['Capuz','hood_mage'],['Elmo Aberto','helmet_open'],['Elmo de Cavaleiro','helmet_knight'],['Elmo Chifrudo','helmet_horned'],['Chapéu','hat_wizard']],peito:[['Couraça','chest_plate'],['Gibão','chest_leather'],['Cota de Escamas','chest_scale'],['Manto','robe_mage']],botas:[['Botas','boot_leather'],['Grevas','boot_plate']],anel:[['Anel','ring_gold'],['Aro de Jade','ring_jade']],amuleto:[['Amuleto do Sol','amulet_sun'],['Amuleto de Caveira','amulet_skull']]};
const POTK={cura:'potion_health',furia:'potion_stamina',pedra:'potion_poison',lucidez:'potion_mana',eter:'orb_ice',bomba:'orb_fire'};
function kitWeapon(t,col,sk){const v=VAR[t]?.find(q=>q[0]===sk)||[sk,'',1,1,1,1],c=new T.Color(col||0xb9beb2),g=new T.Group(),m=kitMesh(sk,{steel:mix2(0xc6d0d6,c,.16),iron:0x59636e,wood:0x6a452e,gold:0xc09a4e});m.scale.setScalar(v[5]);if(t==='arco')m.position.x=-.16*v[5];g.add(m);
 if(col&&col!=='#b9beb2'&&col!==0xffa060){const s=new T.Sprite(sprMat(c,.28));s.scale.set(.55,.9,1);s.position.y=(t==='arco'||t==='tomo')?.1:.62*v[5];g.add(s)}return g}
const _mkW=mkWeapon;mkWeapon=function(t,col,sk){return sk&&KDATA[sk]?kitWeapon(t,col,sk):_mkW(t,col)};
setWeapon=function(r,t,col,sk){if(r.wm){r.wm.parent?.remove(r.wm);r.wm=null}r.w=t;if(!t||t==='punhos')return;const L=t==='alaude'?'torso':t==='arco'||t==='tomo'?'wL':'wR';if(!r.j[L])return;if(!sk&&!weaponParts(t)[0].length)sk=VAR[t]?.[0][0];const m=mkWeapon(t,col,sk);
 if(t==='alaude'){m.position.set(.06,.2,.2);m.rotation.set(0,0,-1.05)}else if(t==='arco')m.rotation.set(0,PI/2,0);else if(t==='besta'){m.rotation.set(PI,0,0);m.position.set(0,-.05,.02)}else if(t==='tomo')m.rotation.set(sk?-.2:.5,0,0);else m.rotation.x=PI/2;r.j[L].add(m);r.wm=m};
Object.assign(POSE,{xbow:{w:{torso:[0,-.25,0],aR:[-1.35,0,.12],fR:[-.25,0,0],aL:[-1.35,0,-.55],fL:[-.55,0,0]},s:{torso:[-.1,-.25,0],aR:[-1.62,0,.12],fR:[-.3,0,0],aL:[-1.5,0,-.55],fL:[-.6,0,0]}},
lute:{w:{torso:[-.08,.25,0],aR:[-.75,0,.2],fR:[-1.5,0,0],aL:[-1,0,.35],fL:[-1.5,0,0]},s:{torso:[.14,-.2,0],aR:[-.55,0,.32],fR:[-1.15,0,0],aL:[-1,0,.35],fL:[-1.5,0,0],head:[-.2,.2,0]}}});

/* ---- corpos do pacote no esqueleto do jogo: corpo de uma classe com cabeça de uma raça ---- */
function buildKit(S,key){const C=KCHAR['c_'+S.body],H=S.race?KCHAR['r_'+S.race]:null,J=C.j,g=new T.Group(),spin=new T.Group(),j={},ms=[];g.add(spin);
 const v=n=>new T.Vector3(...J[n]),dec=(o,n,src)=>o.p[n]?kitDec(o.p[n],S.rc,'c'+src+n+key):null;
 const M=(k,L)=>{const a=cached('kc'+key+k,()=>({n:joinBG(L.map(q=>[q[0]?.n,q[1]])),g:joinBG(L.map(q=>[q[0]?.g,q[1]]))})),o=[];if(a.n){const m=new T.Mesh(a.n,MATB);m.castShadow=true;ms.push(m);o.push(m)}if(a.g)o.push(new T.Mesh(a.g,MATG));return o};
 const G=(n,par,x,y,z,...m)=>{const q=new T.Group();q.position.set(x,y,z);par.add(q);m.flat().forEach(e=>e&&q.add(e));j[n]=q;return q},I=new T.Matrix4(),dn=new T.Vector3(0,-1,0),D=(a,b)=>new T.Quaternion().setFromUnitVectors(v(b).sub(v(a)).normalize(),dn);
 const hy=J.hips[1],hips=G('hips',spin,0,hy,0,M('hp',[[dec(C,'hips',S.body),I]])),to=G('torso',hips,0,J.spine[1]-hy,0,M('sp',[[dec(C,'spine',S.body),I]]));
 const hs=S.hs||1;G('head',to,0,J.head[1]-J.spine[1],0,M('hd',[[H?dec(H,'head',S.race):dec(C,'head',S.body),new T.Matrix4().makeScale(hs,hs,hs)]]));
 for(const[s,n]of[['R','R'],['L','L']]){const U='upper_arm.'+s,F='forearm.'+s,Hd='hand.'+s,q1=D(U,F),q2=D(F,Hd),l1=v(F).distanceTo(v(U)),l2=v(Hd).distanceTo(v(F));const p=v(U);
  const a=G('a'+n,to,p.x,p.y-J.spine[1],p.z,M('u'+n,[[dec(C,U,S.body),new T.Matrix4().makeRotationFromQuaternion(q1)]]));
  const f=G('f'+n,a,0,-l1,0,M('f'+n,[[dec(C,F,S.body),new T.Matrix4().makeRotationFromQuaternion(q2)],[dec(C,Hd,S.body),new T.Matrix4().makeRotationFromQuaternion(q2).setPosition(0,-l2,0)]]));G('w'+n,f,0,-l2-.06,.02);
  const Th='thigh.'+s,Sh='shin.'+s,Ft='foot.'+s,q3=D(Th,Sh),q4=D(Sh,Ft),l3=v(Sh).distanceTo(v(Th)),l4=v(Ft).distanceTo(v(Sh)),t=v(Th);
  const l=G('l'+n,hips,t.x,t.y-hy,t.z,M('t'+n,[[dec(C,Th,S.body),new T.Matrix4().makeRotationFromQuaternion(q3)]]));G('k'+n,l,0,-l3,0,M('s'+n,[[dec(C,Sh,S.body),new T.Matrix4().makeRotationFromQuaternion(q4)],[dec(C,Ft,S.body),new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion()).setPosition(0,-l4,0)]]))}
 for(const[jn,mod,p,r,sc]of S.acc||[]){const m=kitMesh(mod,S.rc);m.position.set(...p);m.rotation.set(...(r||Z3));m.scale.setScalar(sc||1);j[jn].add(m);m.children.forEach(c=>c.material===MATB&&ms.push(c))}
 if(S.w)spin.scale.set(S.w,1,S.w);return{g,spin,j,ms,mat:MATB,kind:'hum',o:{},ph:rnd(9),h:1.76,hy}}

/* ---- miniaturas 3D para a mochila e as lojas ---- */
const thS=new T.Scene(),thC=new T.OrthographicCamera(-1,1,1,-1,.1,20),thR=new T.WebGLRenderTarget(144,144,{samples:4}),thumbs={};{const h=new T.HemisphereLight(0xffffff,0x8a7a70,3.4),d=new T.DirectionalLight(0xfff0d8,5.2),d2=new T.DirectionalLight(0x9ab8ff,3.2);d.position.set(-2,3,4);d2.position.set(4,1,2);thS.add(h,d,d2)}
function thumb(key,mk,tilt=0){if(thumbs[key]!==undefined)return thumbs[key];try{const o=mk(),w=new T.Group(),b=new T.Box3();o.traverse(q=>{if(q.isSprite)q.visible=false});o.rotation.z+=tilt;w.add(o);w.rotation.set(.38,tilt?.35:-.6,0);w.updateMatrixWorld(true);w.traverse(q=>{if(q.isMesh)b.expandByObject(q)});const c=b.getCenter(new T.Vector3()),s=b.getSize(new T.Vector3()),r=Math.max(s.x,s.y)*.56;thC.left=c.x-r;thC.right=c.x+r;thC.top=c.y+r;thC.bottom=c.y-r;thC.position.set(0,0,10);thC.updateProjectionMatrix();thS.add(w);thS.environment=scene.environment;
  const cc=new T.Color(),ca=ren.getClearAlpha();ren.getClearColor(cc);ren.setClearColor(0,0);const au=ren.shadowMap.autoUpdate;ren.shadowMap.autoUpdate=false;ren.setRenderTarget(thR);ren.clear();ren.render(thS,thC);const px=new Uint8Array(144*144*4);ren.readRenderTargetPixels(thR,0,0,144,144,px);ren.setRenderTarget(null);ren.setClearColor(cc,ca);ren.shadowMap.autoUpdate=au;thS.remove(w);
  const cv=document.createElement('canvas');cv.width=cv.height=144;const x=cv.getContext('2d'),im=x.createImageData(144,144);/* exposição automática: aço escuro e vidro claro ficam legíveis */const lv=[];for(let q=0;q<px.length;q+=4)if(px[q+3]>200)lv.push(Math.max(px[q],px[q+1],px[q+2])/255);lv.sort((a,b)=>a-b);const gn=Math.max(.35,Math.min(7,.62/Math.max(.02,lv[Math.floor(lv.length*.88)]||.5)));for(let y=0;y<144;y++)for(let i=0;i<144;i++){const a=((143-y)*144+i)*4,e=(y*144+i)*4,al=px[a+3];for(let k=0;k<3;k++)im.data[e+k]=al?Math.min(255,Math.pow(Math.min(1.2,px[a+k]/255*gn),1/2.2)*255):0;im.data[e+3]=al}x.putImageData(im,0,0);return thumbs[key]=cv.toDataURL()}catch(e){return thumbs[key]=null}}
function itThumb(i){if(i.slot==='arma')return thumb('w'+i.type+(i.sk||'')+i.rar,()=>mkWeapon(i.type,RCOL[i.rar],i.sk||(weaponParts(i.type)[0].length?'':VAR[i.type][0][0])),i.type==='tomo'?0:-.8);return i.sk?thumb('a'+i.sk,()=>kitMesh(i.sk)):null}
const thImg=(u,ic)=>u?`<img class="th" src="${u}" alt="">`:icon(ic);

/* ---- móveis e objetos de cenário ---- */
for(const n of['bookshelf','table','bench','crate','cage','well','door_wood','gate_iron','altar','bones','barrel','lever','spike_trap','rune_portal','chest','sarcophagus','lantern','potion_health','potion_mana','tome_dark','scroll','coin','backpack','shield_round','shield_kite','sword_longsword','axe_great']){KIT_X['p_'+n]=()=>kitDec(KDATA[n],{stone:0x8a8d94,stone_dark:0x6a6d76,wood:0x7a5236,wood_dark:0x4a3628},'p'+n).n;KIT_X['pg_'+n]=()=>kitDec(KDATA[n],{stone:0x8a8d94,stone_dark:0x6a6d76,wood:0x7a5236,wood_dark:0x4a3628},'p'+n).g}
