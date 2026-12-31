/* GERADO por tools/gen_pack.py: gerador do pacote Véu das Cinzas v2, adaptado para o jogo */
const PACK=(()=>{

const V={
 add:(a,b)=>a.map((x,i)=>x+b[i]),sub:(a,b)=>a.map((x,i)=>x-b[i]),scale:(a,s)=>a.map(x=>x*s),dot:(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),
 cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len:a=>Math.hypot(...a),norm:a=>{const d=Math.hypot(...a)||1;return a.map(x=>x/d)}
};
const M={
 id:()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],
 mul:(a,b)=>{let c=new Array(16).fill(0);for(let x=0;x<4;x++)for(let y=0;y<4;y++)for(let k=0;k<4;k++)c[x*4+y]+=a[k*4+y]*b[x*4+k];return c},
 t:(x,y,z)=>[1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1],
 s:(x,y,z)=>[x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1],
 y:r=>[Math.cos(r),0,-Math.sin(r),0,0,1,0,0,Math.sin(r),0,Math.cos(r),0,0,0,0,1],
 x:r=>[1,0,0,0,0,Math.cos(r),Math.sin(r),0,0,-Math.sin(r),Math.cos(r),0,0,0,0,1],
 z:r=>[Math.cos(r),Math.sin(r),0,0,-Math.sin(r),Math.cos(r),0,0,0,0,1,0,0,0,0,1],
 perspective:(fov,aspect,n,f)=>{let t=1/Math.tan(fov/2);return[t/aspect,0,0,0,0,t,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0]},
 ortho:(l,r,b,t,n,f)=>[2/(r-l),0,0,0,0,2/(t-b),0,0,0,0,-2/(f-n),0,-(r+l)/(r-l),-(t+b)/(t-b),-(f+n)/(f-n),1],
 look:(e,c,up=[0,1,0])=>{let z=V.norm(V.sub(e,c)),x=V.norm(V.cross(up,z)),y=V.cross(z,x);return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-V.dot(x,e),-V.dot(y,e),-V.dot(z,e),1]},
 point:(m,p)=>{let[x,y,z]=p;return[m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],m[2]*x+m[6]*y+m[10]*z+m[14],m[3]*x+m[7]*y+m[11]*z+m[15]]}
};
function rng(seed){let a=seed|0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t;
function rgb(c){if(Array.isArray(c))return c;let v=parseInt(c.replace('#',''),16);return[(v>>16&255)/255,(v>>8&255)/255,(v&255)/255]}
function shade(c,k){return rgb(c).map(v=>clamp(v*k,0,1))}
class Build{
 constructor(){this.v=[]}
 tri(a,b,c,color,kind=0,normal=null){let n=normal||V.norm(V.cross(V.sub(b,a),V.sub(c,a)));let co=rgb(color);for(let p of[a,b,c])this.v.push(...p,...n,...co,kind)}
 quad(a,b,c,d,color,kind=0){this.tri(a,b,c,color,kind);this.tri(a,c,d,color,kind)}
 box(x,y,z,w,h,d,c,k=0,rot=0){let pts=[];for(let yy of[-h/2,h/2])for(let zz of[-d/2,d/2])for(let xx of[-w/2,w/2])pts.push([x+xx*Math.cos(rot)+zz*Math.sin(rot),y+yy,z-xx*Math.sin(rot)+zz*Math.cos(rot)]);let face=[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]];for(let i=0;i<6;i++)this.quad(...face[i].map(j=>pts[j]),shade(c,i===1?1.08:i===0?.75:1),k)}
 rings(levels,c,k=0,n=10,phase=0,variation=.055){if(Build.D&&n>6){variation*=.5;n=Math.round(n*1.7);if(levels.length>2){const L=levels,o=[];for(let i=0;i<L.length-1;i++){const a=L[Math.max(0,i-1)],b=L[i],e=L[i+1],f=L[Math.min(L.length-1,i+2)];for(let q=0;q<3;q++){const t=q/3;o.push(b.map((v,m)=>{const x=.5*(2*v+(e[m]-a[m])*t+(2*a[m]-5*v+4*e[m]-f[m])*t*t+(3*v-a[m]-3*e[m]+f[m])*t*t*t);return m>2?Math.max(.001,x):x}))}}o.push(L[L.length-1]);levels=o}}let pts=levels.map(([x,y,z,rx,rz])=>Array.from({length:n},(_,i)=>{let a=phase+i*2*Math.PI/n;return[x+rx*Math.cos(a),y,z+rz*Math.sin(a)]}));for(let j=0;j<pts.length-1;j++)for(let i=0;i<n;i++){let a=pts[j][i],b=pts[j][(i+1)%n],d=pts[j+1][i],e=pts[j+1][(i+1)%n];this.quad(a,d,e,b,shade(c,1+variation*Math.sin(i*13.53+j*4.77)),k)}let lo=levels[0].slice(0,3),hi=levels.at(-1).slice(0,3);for(let i=0;i<n;i++){this.tri(lo,pts[0][i],pts[0][(i+1)%n],c,k);this.tri(hi,pts.at(-1)[(i+1)%n],pts.at(-1)[i],c,k)}}
 rod(a,b,ra,rb,c,k=0,n=7){if(Build.D&&ra>.012)n=Math.max(8,Math.round(n*1.4));let d=V.norm(V.sub(b,a)),u=V.norm(V.cross(d,Math.abs(d[1])>.9?[0,0,1]:[0,1,0])),v=V.cross(d,u);let p=[],q=[];for(let i=0;i<n;i++){let t=i*2*Math.PI/n,r=V.add(V.scale(u,Math.cos(t)),V.scale(v,Math.sin(t)));p.push(V.add(a,V.scale(r,ra)));q.push(V.add(b,V.scale(r,rb)))}for(let i=0;i<n;i++){let j=(i+1)%n;this.quad(p[i],p[j],q[j],q[i],c,k);this.tri(a,p[j],p[i],c,k);this.tri(b,q[i],q[j],c,k)}}
 gem(x,y,z,rx,ry,rz,c,k=2){this.rings([[x,y-ry,z,.001,.001],[x,y,z,rx,rz],[x,y+ry,z,.001,.001]],c,k,6)}
 rock(x,y,z,rx,ry,rz,c,k=0,seed=1){let r=rng(seed);let l=[[x,y-ry*.58,z,rx*.62,rz*.68],[x+(r()-.5)*rx*.35,y,z,rx,rz],[x+(r()-.5)*rx*.55,y+ry*.7,z+(r()-.5)*rz*.4,rx*.46,rz*.38]];this.rings(l,c,k,5+Math.floor(r()*3),r()*2,.16)}
 // tapered rings with an irregular polygon silhouette, flattened top and bevel.
 slab(x,z,sizeX,sizeZ,height,c,r){let hx=sizeX*.485,hz=sizeZ*.485,bevel=.055+r()*.04;let pts=[[-hx+bevel,-hz], [hx-bevel,-hz], [hx,-hz+bevel], [hx,hz-bevel], [hx-bevel,hz], [-hx+bevel,hz], [-hx,hz-bevel], [-hx,-hz+bevel]].map(p=>[x+p[0]+(r()-.5)*.025,z+p[1]+(r()-.5)*.025]);let lower=pts.map(p=>[p[0],height-.065,p[1]]),top=pts.map(p=>[mix(p[0],x,.025),height+(r()-.5)*.018,mix(p[1],z,.025)]),mid=[x,height+.002,z];for(let i=0;i<8;i++){let j=(i+1)%8;this.quad(lower[i],top[i],top[j],lower[j],shade(c,.64),6);this.tri(mid,top[j],top[i],shade(c,.98+r()*.025),6,[0,1,0])}}

 append(other,transform){let a=other.v;for(let i=0;i<a.length;i+=10){let p=M.point(transform,a.slice(i,i+3)),n=V.norm([transform[0]*a[i+3]+transform[4]*a[i+4]+transform[8]*a[i+5],transform[1]*a[i+3]+transform[5]*a[i+4]+transform[9]*a[i+5],transform[2]*a[i+3]+transform[6]*a[i+4]+transform[10]*a[i+5]]);this.v.push(...p.slice(0,3),...n,...a.slice(i+6,i+10))}}
}

const COLORS={iron:'#41454a',steel:'#747574',gold:'#9c7948',dark:'#212123',cloth:'#3b3f39',leather:'#483c31',skin:'#c2b58d',bone:'#aba18c',stone:'#494844',black:'#101113',flame:'#ffa32e'};
const C=COLORS;
const TAU=Math.PI*2;
function geomRing(b,x,z,y,r1,r2,h,c,k=0,n=12){b.rings([[x,y,z,r1,r1],[x,y+h,z,r2,r2]],c,k,n)}
function ringFlat(b,x,y,z,r,w,c,k=0,n=24){for(let i=0;i<n;i++){let a=i*TAU/n,A=(i+1)*TAU/n;let p=(t,R)=>[x+Math.cos(t)*R,y,z+Math.sin(t)*R];b.quad(p(a,r-w),p(A,r-w),p(A,r),p(a,r),c,k)}}
function crest(b,x,y,z,s=1,c=C.gold){b.rod([x,y-.08*s,z],[x,y+.105*s,z],.015*s,.013*s,c,2,5);b.rod([x-.061*s,y+.023*s,z],[x+.061*s,y+.023*s,z],.012*s,.012*s,c,2,5);b.gem(x,y-.01*s,z,.022*s,.028*s,.015*s,c,2)}
function clothCape(b,col,scale=1,hood=false){
 const cols=13,rows=7,grid=[];for(let j=0;j<rows;j++){let f=j/(rows-1),row=[];for(let i=0;i<cols;i++){let u=i/(cols-1)*2-1;let width=mix(.27,.68,Math.pow(f,.75));let y=mix(1.48,.22,f)+(j===rows-1?(.13*Math.sin(i*2.4)+.1*Math.cos(i*5.2)):0);let x=u*width,y2=y*scale,z=-.135-f*.29-.10*Math.cos(u*Math.PI/2)-.03*Math.sin(i*2.05+j*.32)*f;row.push([x*scale,y2,z*scale])}grid.push(row)}
 for(let j=0;j<rows-1;j++)for(let i=0;i<cols-1;i++){if(j===rows-2&&(i===2||i===9))continue;let shadeK=.78+.24*Math.cos(i*2.1);b.quad(grid[j][i],grid[j+1][i],grid[j+1][i+1],grid[j][i+1],shade(col,shadeK),1)}
 for(let i of[1,4,7,10])for(let j=1;j<rows-2;j++){let p=grid[j][i],q=grid[j+1][i];b.rod([p[0],p[1],p[2]-.008],[q[0],q[1],q[2]-.008],.008,.003,shade(col,.42),1,4)}
}
function hoodGeom(b,col,y=1.68,s=1){let coords=[];const n=14;for(let j=0;j<5;j++){let ht=[-.23,-.10,.08,.23,.30][j],r=[.225,.209,.215,.135,.018][j];coords.push(Array.from({length:n+1},(_,i)=>{let a=Math.PI+.82+i/n*(Math.PI*2-1.64);return[Math.sin(a)*r*s,(y+ht*s),-Math.cos(a)*r*s-.025*s]}))}
 // Back and sides, with an open and pointed face edge towards +Z.
 for(let j=0;j<4;j++)for(let i=0;i<n;i++)b.quad(coords[j][i],coords[j+1][i],coords[j+1][i+1],coords[j][i+1],shade(col,.84+.21*Math.sin(i*1.9+j)),1);
 // explicit hood face rim and folded flaps
 let rim=[[-.20,y-.2,.10],[-.20,y+.035,.10],[-.115,y+.205,.10],[0,y+.277,.075],[.13,y+.18,.10],[.20,y+.02,.10],[.20,y-.20,.08]];
 for(let i=0;i<rim.length-1;i++)b.rod(rim[i].map((v,k)=>k===1?y+(v-y)*s:v*s),rim[i+1].map((v,k)=>k===1?y+(v-y)*s:v*s),.025*s,.022*s,shade(col,1.26),1,5)
 b.rings([[0,y-.24,0,.25*s,.18*s],[0,y-.15,-.01,.23*s,.17*s]],shade(col,.75),1,10);
}
function blade(b,origin,length=.84,width=.055,col=C.steel,kind=2,tilt=0){
 let[x,y,z]=origin,levels=[0,.14*length,.78*length,length],verts=[];for(let i=0;i<4;i++){let w=width*[.8,1,.72,.015][i],l=levels[i];verts.push([x-w,y+l*Math.cos(tilt),z+l*Math.sin(tilt)],[x,y+l*Math.cos(tilt)-.019*Math.sin(tilt),z+l*Math.sin(tilt)+.019*Math.cos(tilt)],[x+w,y+l*Math.cos(tilt),z+l*Math.sin(tilt)],[x,y+l*Math.cos(tilt)+.019*Math.sin(tilt),z+l*Math.sin(tilt)-.019*Math.cos(tilt)])}
 for(let j=0;j<3;j++)for(let i=0;i<4;i++)b.quad(verts[j*4+i],verts[(j+1)*4+i],verts[(j+1)*4+(i+1)%4],verts[j*4+(i+1)%4],shade(col,i%2?.73:1.13),kind)
}
function weaponMesh(type,color=C.steel){
 let b=new Build();let h=[0,-.51,.08],c=C;
 b.rod([0,-.61,.06],[0,-.41,.10],.031,.031,c.leather,5,7);
 if(type==='sword'||type==='greatsword'||type==='dagger'){
  let l=type==='greatsword'?1.30:type==='dagger'?.40:.91,w=type==='greatsword'?.09:type==='dagger'?.055:.047;
  b.rod([-.14,-.39,.11],[.14,-.39,.11],.024,.024,c.gold,2,6);b.gem(0,-.64,.07,.037,.055,.04,c.iron);
  blade(b,[0,-.36,.11],l,w,color,2,Math.PI*.54);
 }else if(type==='axe'||type==='hammer'||type==='mace'){
  b.rod([0,-.65,-.05],[0,-.38,.91],.038,.028,c.leather,5,7);
  if(type==='axe'){let p=[[-.055,-.36,.78],[-.27,-.38,.74],[-.37,-.38,.98],[-.22,-.38,1.1],[.04,-.36,.95]];for(let i=1;i<p.length-1;i++)b.tri(p[0],p[i],p[i+1],color,2);b.rod([-.23,-.38,.81],[-.23,-.38,1.02],.04,.025,c.iron,2)}
  else if(type==='hammer'){b.box(0,-.38,.91,.30,.17,.20,c.iron,2);b.box(.18,-.38,.91,.08,.21,.23,c.steel,2);b.box(-.18,-.38,.91,.08,.21,.23,c.steel,2)}
  else{b.gem(0,-.38,.91,.13,.13,.16,c.iron);for(let i=0;i<6;i++){let a=i*TAU/6;b.rod([0,-.38,.91],[Math.cos(a)*.18,-.38+Math.sin(a)*.18,.92],.042,.003,c.steel,2)}}
 }else if(type==='staff'||type==='scythe'){
  b.rod([0,-.88,-.02],[0,.79,.08],.035,.022,c.leather,5,8);
  for(let j=0;j<4;j++)b.rod([-.04,.60+j*.045,.08],[.045,.62+j*.045,.08],.015,.015,c.gold,2,5);
  if(type==='scythe'){let last=[0,.74,.08];for(let i=1;i<=8;i++){let t=i/8,p=[-.50*t,.79+.18*Math.sin(t*Math.PI)-.14*t,.09];b.rod(last,p,.065*(1-t)+.008,.062*(1-t)+.004,c.steel,2,4);last=p}}
  else{b.rings([[0,.71,.08,.03,.03],[0,.82,.08,.11,.10],[0,.94,.08,.07,.07],[0,1.04,.08,.001,.001]],'#c49146',4,7);for(let s of[-1,1])b.rod([0,.64,.08],[s*.095,.94,.08],.018,.006,c.gold,2)}
 }else if(type==='bow'||type==='crossbow'){
  if(type==='bow'){let p=[];for(let i=0;i<=12;i++){let t=i/12,a=(t-.5)*Math.PI;p.push([Math.cos(a)*.21,-.51+(t-.5)*1.2,.09])}for(let i=0;i<12;i++)b.rod(p[i],p[i+1],.021,.021,c.leather,5,6);b.rod(p[0],p[12],.005,.005,c.bone,3,5)}
  else{b.box(0,-.51,.34,.10,.10,.65,c.leather,5);for(let s of[-1,1]){b.rod([0,-.49,.5],[s*.42,-.49,.42],.028,.02,c.iron,2);b.rod([s*.42,-.49,.42],[0,-.49,.23],.005,.005,c.bone,3,4)}}
 }else if(type==='lute'){b.rings([[0,-.71,.16,.08,.06],[0,-.57,.16,.15,.10],[0,-.35,.16,.08,.065]],'#73533a',5,10);b.box(0,-.15,.16,.05,.06,.40,c.leather,5)}
 return b;
}
const CLASS_LIST=[
{id:'fighter',name:'Guerreiro',symbol:'⚔',hp:125,atk:24,spd:3.65,type:'sword',color:'#45433e',armor:'plate',skill:'Golpe do ferro',desc:'Lâmina e proteção. Um golpe em arco rompe a guarda inimiga.',skillType:'cleave'},
{id:'paladin',name:'Paladino',symbol:'✦',hp:135,atk:20,spd:3.4,type:'greatsword',color:'#514e3a',armor:'plate',skill:'Voto da luz',desc:'Cavaleiro de metal gasto. Uma onda sagrada cura e repele.',skillType:'holy'},
{id:'cleric',name:'Clérigo',symbol:'✚',hp:108,atk:19,spd:3.6,type:'mace',color:'#575044',armor:'mantle',skill:'Última prece',desc:'Vestes litúrgicas e maça. Recupera vida e queima os mortos.',skillType:'heal'},
{id:'wizard',name:'Mago',symbol:'✧',hp:78,atk:26,spd:3.72,type:'staff',color:'#3e4646',armor:'hat',skill:'Orbe ígneo',desc:'Manto de eremita. Dispara energia arcana e uma explosão de fogo.',skillType:'fire'},
{id:'ranger',name:'Ranger',symbol:'➴',hp:96,atk:23,spd:4.05,type:'bow',color:'#384743',armor:'hood',skill:'Chuva de flechas',desc:'Arqueiro das ruínas. Ataques à distância e múltiplos disparos.',skillType:'volley'},
{id:'druid',name:'Druida',symbol:'❦',hp:104,atk:21,spd:3.75,type:'staff',color:'#444b36',armor:'antler',skill:'Raízes sepulcrais',desc:'Casca, couro e galhos mortos. A natureza aprisiona os inimigos.',skillType:'root'},
{id:'barbarian',name:'Bárbaro',symbol:'ᛉ',hp:145,atk:30,spd:3.75,type:'axe',color:'#5c3f35',armor:'fur',skill:'Fúria de cinzas',desc:'Couro marcado e machado pesado. A fúria causa dano em área.',skillType:'rage'},
{id:'rogue',name:'Ladino',symbol:'◈',hp:88,atk:24,spd:4.5,type:'dagger',color:'#303b39',armor:'hood',skill:'Passo das sombras',desc:'Capuz gasto e lâmina curta. Avança e atinge o alvo próximo.',skillType:'dash'},
{id:'monk',name:'Monge',symbol:'☉',hp:103,atk:20,spd:4.35,type:'staff',color:'#665a43',armor:'wrap',skill:'Sopro do vazio',desc:'Faixas de linho. Um ataque circular atordoa os inimigos.',skillType:'cleave'},
{id:'bard',name:'Bardo',symbol:'♪',hp:94,atk:21,spd:4,type:'lute',color:'#59404b',armor:'hood',skill:'Canto fúnebre',desc:'Manto vinho e alaúde. Enfraquece os inimigos e recupera foco.',skillType:'root'},
{id:'sorcerer',name:'Feiticeiro',symbol:'✶',hp:82,atk:28,spd:3.8,type:'staff',color:'#59423c',armor:'hood',skill:'Brasas vorazes',desc:'Magia instável e vestes queimadas. Lança três projéteis.',skillType:'volley'},
{id:'warlock',name:'Bruxo',symbol:'☾',hp:90,atk:25,spd:3.82,type:'staff',color:'#49404b',armor:'hood',skill:'Pacto do abismo',desc:'Manto negro e foco profano. Drena energia dos inimigos.',skillType:'drain'},
{id:'artificer',name:'Artífice',symbol:'⚙',hp:112,atk:24,spd:3.65,type:'crossbow',color:'#5d4d36',armor:'plate',skill:'Carga de estilhaços',desc:'Metal rebitado e besta. Uma carga fragmenta os guardiões.',skillType:'fire'},
{id:'necromancer',name:'Necromante',symbol:'☠',hp:91,atk:26,spd:3.67,type:'scythe',color:'#41403c',armor:'bones',skill:'Chamado da cripta',desc:'Capuz, ossos e foice. Invoca um pulso que drena os mortos.',skillType:'drain'}
];
const RACES=[{id:'human',name:'Humano',scale:1,w:1,skin:'#b8a78d',hp:0,spd:0},{id:'elf',name:'Elfo',scale:1.04,w:.9,skin:'#c9bea2',hp:-5,spd:.18},{id:'drow',name:'Drow',scale:1.04,w:.91,skin:'#716c85',hp:-3,spd:.15},{id:'dwarf',name:'Anão',scale:.81,w:1.2,skin:'#ab8b68',hp:17,spd:-.18},{id:'halfling',name:'Halfling',scale:.68,w:.93,skin:'#b2a083',hp:-7,spd:.15},{id:'gnome',name:'Gnomo',scale:.70,w:.88,skin:'#bdb69a',hp:-8,spd:.13},{id:'goblin',name:'Goblin',scale:.76,w:.94,skin:'#78805a',hp:-8,spd:.32},{id:'orc',name:'Orc',scale:1.12,w:1.25,skin:'#646e55',hp:16,spd:-.08},{id:'half_orc',name:'Meio-orc',scale:1.07,w:1.15,skin:'#78806a',hp:10,spd:0},{id:'ogre',name:'Ogro',scale:1.36,w:1.48,skin:'#878265',hp:30,spd:-.40},{id:'hobgoblin',name:'Hobgoblin',scale:1.04,w:1.08,skin:'#7f7456',hp:8,spd:.03},{id:'tiefling',name:'Infernal',scale:1.02,w:1.0,skin:'#99635a',hp:0,spd:.06},{id:'dragonborn',name:'Dracônico',scale:1.12,w:1.20,skin:'#8b7661',hp:12,spd:-.07},{id:'aasimar',name:'Celestial',scale:1.02,w:1.0,skin:'#c2b79a',hp:4,spd:.02}];
function actorGeometry(renderer,cl,race,kind='hero'){
 const b=new Build(),arm=new Build(),leg=new Build(),off=new Build();let color=cl.color,skin=race.skin,armor=cl.armor,plate=armor==='plate',skeleton=kind==='skeleton'||armor==='bones',boss=kind==='boss',cloth=shade(color,.88);let iron=plate?'#4d5256':'#373c3c';if(boss){iron='#4d4842';color='#4c2d28';cloth='#482724'}
 // fitted breastplate, overlapping lames, layered tattered cloth, antique metal hardware
 b.rings([[0,.83,0,.15,.12],[0,.94,0,.19,.13],[0,1.1,0,.175,.13],[0,1.34,0,.255,.16],[0,1.48,0,.20,.12]],plate?iron:cloth,plate?2:1,10);
 b.rings([[0,.79,0,.205,.135],[0,.91,0,.19,.135]],C.leather,5,10);
 b.rings([[0,.90,0,.202,.142],[0,.958,0,.197,.14]],'#352b22',5,10);
 b.box(0,.93,.153,.10,.062,.028,C.gold,2);b.box(0,.93,.172,.058,.030,.009,'#423c2d',5);
 for(let s of[-1,1]){b.box(s*.175,.84,.065,.095,.14,.105,'#453629',5,s*.15);b.box(s*.175,.865,.125,.075,.03,.02,C.gold,2);
  if(plate){for(let j=0;j<3;j++){let y=1.02+j*.077;b.rings([[0,y,0,.187+j*.014,.143+j*.005],[0,y+.042,0,.194+j*.014,.147+j*.005]],shade(iron,.8+j*.08),2,10)}b.rings([[s*.25,1.31,0,.125,.13],[s*.275,1.42,0,.17,.16],[s*.25,1.51,0,.09,.10]],iron,2,7);b.rod([s*.16,1.48,.095],[s*.38,1.42,.091],.016,.014,C.gold,2,5);for(let j=0;j<2;j++)b.gem(s*(.20+.055*j),1.42-j*.045,.135,.017,.017,.015,C.gold,2)}
  else{b.rings([[s*.24,1.34,0,.10,.12],[s*.23,1.47,0,.14,.14],[s*.19,1.52,0,.095,.10]],shade(color,1.1),1,8)}
 }
 if(plate){b.rings([[0,1.18,0,.205,.158],[0,1.37,0,.245,.177],[0,1.45,0,.171,.138]],iron,2,10);b.gem(0,1.31,.187,.078,.10,.024,C.gold,2);for(let s of[-1,1])b.rod([0,1.43,.166],[s*.185,1.29,.145],.011,.009,C.gold,2)}
 else{b.rod([-.19,1.44,.09],[.17,.97,.15],.026,.028,C.leather,5,5);b.rod([-.19,1.44,.117],[.17,.97,.177],.008,.008,C.gold,2,5)}
 if(armor==='mantle'||cl.id==='paladin'){b.quad([-.10,1.4,.17],[.10,1.4,.17],[.14,.42,.19],[-.13,.46,.19],'#79725c',1);crest(b,0,1.25,.2,1.12)}
 if(armor==='fur'){for(let s of[-1,1])for(let i=0;i<4;i++)b.rock(s*(.12+i*.065),1.49-i*.015,.03+(i%2)*.09,.08,.095,.13,'#9a8b71',3,i+10)}
 /* capa: pano simulado no jogo */
const _torso=b.v.length; // Human or skeletal face, brow ridge, cheek planes and dark eyes.
 b.rod([0,1.43,0],[0,1.60,0],.065,.066,skeleton?C.bone:skin,3,7);
 b.rings([[0,1.54,.015,.07,.070],[0,1.62,.017,.105,.102],[0,1.75,0,.127,.119],[0,1.88,-.012,.108,.103],[0,1.93,-.025,.052,.058]],skeleton?shade(C.bone,.77):skin,3,10,Math.PI/10);
 for(let s of[-1,1]){b.gem(s*.052,1.758,.111,.045,.031,.019,'#1a1a17',0);b.rod([s*.021,1.781,.124],[s*.097,1.789,.106],.013,.012,skeleton?'#514c42':'#454039',1,5);
  if(skeleton||kind!=='hero')b.gem(s*.051,1.758,.129,.014,.012,.008,kind==='boss'?'#f2a142':'#bc843e',4);
  b.gem(s*.071,1.685,.103,.034,.041,.020,skeleton?'#91836b':shade(skin,.87),3);
  if(skeleton)for(let j=0;j<3;j++)b.box(s*(.015+.021*j),1.632,.105,.012,.031,.013,'#c1b197',3);
 }
 b.gem(0,1.708,.125,.025,.04,.031,skeleton?'#272723':shade(skin,.92),3);
 if(!skeleton){b.rod([-.042,1.644,.11],[.042,1.644,.11],.006,.006,'#57463a',1,5);b.rings([[0,1.80,-.025,.133,.110],[0,1.90,-.02,.12,.11],[0,1.96,-.015,.055,.056]],race.id==='elf'||race.id==='drow'?'#a7a08b':'#2b2d2c',1,11);for(let s of[-1,1])for(let j=0;j<3;j++)b.rod([s*(.06+j*.018),1.9-.015*j,.03-j*.02],[s*(.105+j*.011),1.62-.05*j,.035-j*.018],.022,.004,race.id==='elf'||race.id==='drow'?'#a7a08b':'#2b2d2c',1,5)}
 let longEars=['elf','drow','goblin','hobgoblin','gnome'].includes(race.id);
 for(let s of[-1,1]){if(longEars)b.rod([s*.10,1.72,0],[s*.23,1.79,-.02],.04,.002,skin,3,6);if(['orc','ogre','half_orc'].includes(race.id))b.rod([s*.059,1.623,.116],[s*.085,1.69,.14],.021,.002,C.bone,3,6);
  if(['tiefling','dragonborn'].includes(race.id)||boss){b.rod([s*.103,1.88,-.02],[s*.165,2.03,-.055],.039,.024,boss?C.iron:C.bone,2,7);b.rod([s*.165,2.03,-.055],[s*.13,2.12,-.10],.024,.002,boss?C.iron:C.bone,2,7)}
 }
 if(race.id==='dwarf'&&!skeleton)b.rings([[0,1.43,.075,.035,.035],[0,1.54,.065,.085,.065],[0,1.64,.07,.09,.06]],'#3c3028',1,8);
 if(race.id==='dragonborn')b.rings([[0,1.63,.06,.075,.105],[0,1.7,.06,.10,.13],[0,1.76,.035,.105,.10]],skin,3,7);
 // Distinct headgear silhouettes. Original designs rather than character replicas.
 if(armor==='hat'){
  b.rings([[0,1.87,-.02,.32,.29],[0,1.90,-.02,.34,.30],[0,1.94,-.02,.29,.26]],shade(color,1.1),1,14);
  b.rings([[0,1.92,-.025,.145,.135],[-.022,2.075,-.035,.105,.092],[-.08,2.20,-.06,.068,.060],[-.15,2.23,-.094,.014,.012]],shade(color,.75),1,12);b.rings([[0,1.94,-.025,.148,.137],[0,1.98,-.028,.138,.126]],'#544630',5,12);b.gem(.078,1.963,.092,.027,.028,.014,C.gold,2)
 }else if(armor==='plate'&&(cl.id==='fighter'||boss||cl.id==='paladin')){
  b.rings([[0,1.56,0,.137,.123],[0,1.72,-.012,.151,.134],[0,1.87,-.025,.137,.122],[0,1.97,-.02,.069,.067]],iron,2,10);
  b.box(0,1.72,.124,.222,.024,.025,'#131512',0);b.box(0,1.662,.122,.143,.054,.025,shade(iron,.63),2);b.rod([0,1.55,.14],[0,1.86,.14],.012,.012,C.gold,2,5);
  for(let s of[-1,1])b.rod([s*.13,1.77,.02],[s*.10,1.58,.08],.024,.022,C.steel,2,6);
 }else if(armor==='hood'||armor==='bones'||armor==='antler'||armor==='mantle'){hoodGeom(b,color);if(armor==='antler')for(let s of[-1,1]){b.rod([s*.13,1.89,0],[s*.20,2.18,-.065],.027,.012,'#746449',5);b.rod([s*.20,2.18,-.065],[s*.32,2.28,-.07],.012,.004,'#746449',5)}}
 // arms built locally around shoulder. Wraps, armor and finger silhouette.
 arm.rod([0,0,0],[0,-.25,.025],.074,.054,plate?iron:color,plate?2:1,8);arm.rod([0,-.25,.025],[0,-.48,.08],.057,.035,skeleton?C.bone:(armor==='wrap'?'#968d70':skin),3,7);
 for(let i=0;i<5;i++){let y=-.26-i*.035;arm.rings([[0,y,.047,.061-i*.003,.058-i*.003],[0,y-.018,.057,.059-i*.003,.056-i*.003]],i%2===0?'#786e59':'#514c41',1,8)}
 if(plate)arm.rings([[0,-.23,.027,.080,.077],[0,-.42,.07,.055,.054]],iron,2,8);arm.rings([[0,-.47,.08,.040,.042],[0,-.55,.10,.038,.042]],'#3a3028',5,7);
 off.v=arm.v.slice();
 if(cl.id==='paladin'||cl.id==='fighter'){let pts=[[-.14,-.16,.115],[.14,-.16,.115],[.17,-.45,.115],[0,-.69,.115],[-.17,-.45,.115]];for(let i=1;i<pts.length-1;i++)off.tri(pts[0],pts[i],pts[i+1],'#5d5440',2);for(let i=0;i<5;i++)off.rod(pts[i],pts[(i+1)%5],.018,.018,C.steel,2,5);off.gem(0,-.38,.14,.05,.065,.029,C.gold,2)}
 else if(kind==='hero'){off.rod([0,-.59,.09],[0,-.32,.09],.026,.02,C.leather,5,7);off.gem(0,-.30,.09,.06,.095,.055,COLORS.flame,4);for(let j=0;j<3;j++)off.rod([0,-.37,.09],[Math.cos(j*TAU/3)*.046,-.27,.09+Math.sin(j*TAU/3)*.046],.010,.009,C.iron,2)}
 let weapon=weaponMesh(cl.type);/* arma separada: equipamento trocável */
 // thigh/shin + boot, articulated as leg segments; straps and knee guard.
 leg.rod([0,0,0],[0,-.39,.02],.093,.061,cloth,1,8);leg.rod([0,-.39,.02],[0,-.73,.02],.068,.043,'#363631',1,8);leg.rings([[0,-.77,.06,.069,.112],[0,-.715,.06,.079,.115],[0,-.62,.015,.060,.065],[0,-.48,.01,.068,.069]],'#312a26',5,8);leg.rings([[0,-.52,.013,.073,.075],[0,-.48,.01,.076,.075]],'#645342',5,8);leg.gem(0,-.36,.078,.069,.076,.027,plate?iron:'#504e43',plate?2:1);for(let j=0;j<3;j++)leg.rod([-.055,-.53-j*.05,.061],[.055,-.53-j*.05,.061],.008,.008,C.gold,2,4)
 return{torso:b.v.slice(0,_torso),head:b.v.slice(_torso),arm:arm.v,off:off.v,leg:leg.v,color,iron,plate,skeleton,armor,skin};
}
function pillar(b,x,z,h=3,c='#4a4840'){
 b.box(x,.14,z,.83,.28,.83,shade(c,.76),0);b.box(x,.33,z,.68,.13,.68,c);b.rings([[x,.40,z,.29,.29],[x,.56,z,.25,.25],[x,h-.43,z,.22,.22],[x,h-.27,z,.34,.34]],c,0,8,Math.PI/8);for(let i=0;i<8;i++){let a=i*TAU/8;b.rod([x+Math.cos(a)*.24,.56,z+Math.sin(a)*.24],[x+Math.cos(a)*.213,h-.43,z+Math.sin(a)*.213],.034,.031,shade(c,1.13),0,5)}
 b.box(x,h-.16,z,.72,.20,.72,shade(c,1.1));b.box(x,h,z,.83,.14,.83,shade(c,.82));b.gem(x,h-.20,z+.38,.08,.09,.028,'#8b7952',0)
}
function arch(b,x,z,rot,open=true,stone='#565047',high=2.55){
 const a=new Build(),W=1.10,inner=.93,depth=.50;
 for(let s of[-1,1]){a.box(s*1.12,.26,0,.66,.50,.74,shade(stone,.72));for(let y=.63;y<1.62;y+=.33)a.box(s*1.12,y,0,.50,.30,.55,shade(stone,.92+.09*Math.sin(y*8)));a.box(s*1.12,1.62,0,.70,.15,.70,shade(stone,1.05))}
 for(let i=0;i<11;i++){let t=i*Math.PI/11,T=(i+1)*Math.PI/11-.025,Ro=1.35,Ri=.91,pts=[];for(let d of[-depth/2,depth/2])for(let r of[Ri,Ro])for(let v of[t,T])pts.push([r*Math.cos(v),1.55+r*Math.sin(v),d]);a.quad(pts[0],pts[1],pts[3],pts[2],stone);a.quad(pts[4],pts[6],pts[7],pts[5],shade(stone,1.14));a.quad(pts[0],pts[4],pts[5],pts[1],shade(stone,.7));a.quad(pts[2],pts[3],pts[7],pts[6],stone);a.quad(pts[0],pts[2],pts[6],pts[4],stone);a.quad(pts[1],pts[5],pts[7],pts[3],stone)}
 a.gem(0,2.77,.30,.105,.16,.048,'#9a8257',0);
 if(!open){for(let i=-3;i<=3;i++)a.rod([i*.25,.13,0],[i*.25,2.15-Math.abs(i)*.10,0],.033,.033,'#363632',2,5);a.box(0,.90,.04,1.84,.075,.10,'#56534b',2);a.box(0,1.62,.04,1.84,.075,.10,'#56534b',2)}
 b.append(a,M.mul(M.t(x,0,z),M.y(rot)))
}
function statue(b,x,z,rot=0,stone='#626057'){
 let a=new Build();a.box(0,.10,0,1.24,.2,1.24,shade(stone,.68));a.box(0,.24,0,1.07,.10,1.07,stone);a.box(0,.43,0,.80,.26,.80,shade(stone,.78));a.box(0,.60,0,.93,.10,.93,stone);
 a.rings([[0,.66,0,.24,.16],[0,1.1,0,.28,.23],[0,1.65,0,.32,.21],[0,1.9,0,.24,.18]],shade(stone,.91),0,8);
 a.rings([[0,1.89,0,.14,.13],[0,2.06,0,.15,.13],[0,2.19,0,.12,.11],[0,2.25,0,.04,.06]],stone,0,8);a.box(0,2.04,.118,.19,.023,.03,'#33332d',0);
 for(let s of[-1,1]){a.rod([s*.30,1.82,.02],[s*.18,1.43,.17],.095,.078,stone,0,6);a.rod([s*.18,1.43,.17],[s*.035,1.36,.23],.068,.051,stone,0,7)}
 a.rod([-.17,1.35,.29],[.17,1.35,.29],.025,.025,stone,0,5);blade(a,[0,.72,.29],.63,.055,shade(stone,1.18),0,0);a.gem(0,1.46,.27,.049,.063,.045,stone,0);b.append(a,M.mul(M.t(x,0,z),M.y(rot)))
}
function sarcophagus(b,x,z,rot,r){let a=new Build();a.box(0,.10,0,.90,.2,1.87,'#363835');a.box(0,.37,0,.75,.40,1.66,'#515049');a.box(0,.63,0,.84,.10,1.77,'#666054');a.rings([[0,.66,0,.36,.79],[0,.78,0,.29,.70]],'#56544a',0,6,Math.PI/6);a.rod([0,.80,-.55],[0,.80,.53],.021,.021,'#77705b',0);a.rod([-.18,.8,-.18],[.18,.8,-.18],.02,.02,'#77705b',0);b.append(a,M.mul(M.t(x,0,z),M.y(rot)))}
function brazier(b,x,z){b.rings([[x,.04,z,.35,.35],[x,.13,z,.29,.29],[x,.24,z,.15,.15],[x,.75,z,.10,.10],[x,.90,z,.25,.25],[x,.98,z,.34,.34]],'#5b5140',2,8);b.rings([[x,.92,z,.33,.33],[x,1.02,z,.38,.38]],'#2c2d2c',2,9);for(let i=0;i<5;i++)b.rod([x+Math.cos(i*TAU/5)*.23,.96,z+Math.sin(i*TAU/5)*.23],[x,1.04,z],.035,.033,'#5e4630',5,5)}
function torchBracket(b,x,y,z){b.rod([x,y-.30,z],[x,y,z],.04,.035,'#51422b',5,7);b.rings([[x,y-.10,z,.078,.078],[x,y+.02,z,.10,.10]],'#61513c',2,7)}

return{V,M,rng,mix,rgb,shade,Build,COLORS,CLASS_LIST,RACES,actorGeometry,weaponMesh,pillar,arch,statue,sarcophagus,brazier,torchBracket,ringFlat,crest,blade,hoodGeom};
})();
