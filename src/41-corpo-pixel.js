/* ===== CORPO EM PIXEL: a folha de sprites vira gente no cenário 3D, com luz, relevo e sombra de verdade ===== */
const PXU=.118;/* tamanho de um pixel no mundo; igual para todos, do rato ao guardião */
const PXR=new Set();let PXC=null;/* contexto de quem está sendo criado: {sc,big} */
const pxTex=(d,w,h,srgb)=>{const t=new T.DataTexture(d,w,h,T.RGBAFormat,T.UnsignedByteType);t.magFilter=t.minFilter=T.NearestFilter;t.generateMipmaps=false;if(srgb)t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;return t};
function pxFolha(S){const q=SPR.folha(S);if(!q.t){q.t=pxTex(q.col,q.w,q.h,1);q.tn=pxTex(q.nor,q.w,q.h,0)}return q}
/* geometria: um quadro; os vértices se montam no shader, sempre de pé e de frente para quem olha */
const PXG0=(()=>{const g=new T.PlaneGeometry(1,1);g.boundingSphere=new T.Sphere(new T.Vector3(0,1.2,0),6);return g})();
const PXV=`uniform vec4 uQ,uR;varying vec2 vPx;
vec2 pxP(){vec2 p=uv*uQ.x-vec2(uQ.x*.5,uQ.w>0.?uQ.w:uQ.x*.20834);vec2 c=vec2(0.,uR.y);float a=uR.x;mat2 m=mat2(cos(a),sin(a),-sin(a),cos(a));return (m*(p-c)+c+vec2(0.,uR.z))*(uR.w>0.?uR.w:1.);}`;
const PXF=`uniform sampler2D uSh,uNo;uniform vec4 uQ,uF;uniform vec2 uSz;varying vec2 vPx;
vec2 pxUV(vec2 o){vec2 t=vec2(uQ.z>.5?1.-vPx.x:vPx.x,vPx.y);vec2 p=clamp(floor(t*uQ.x)+o,0.,uQ.x-1.);return(p+.5+uF.xy*uQ.x)/uSz;}`;
const PXGEO={};
function pxMat(U){const m=new T.MeshStandardMaterial({roughness:.92,metalness:0,side:T.DoubleSide,envMapIntensity:.55});
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,{uRim:URim,uT:UT});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+PXV+'varying vec3 vFw,vUpv;')
  .replace('#include <project_vertex>',`vPx=uv;vec3 pR=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);vec3 pB=normalize(vec3(viewMatrix[0][2],0.,viewMatrix[2][2])+1e-5);float pS=1./max(.42,viewMatrix[1][1]);
   vec2 pq=pxP()*${PXU};vec3 pb=modelMatrix[3].xyz;vec3 pw=pb+pR*pq.x+vec3(0.,pq.y*pS,0.)+pB*.06;vec4 mvPosition=viewMatrix*vec4(pw,1.);gl_Position=projectionMatrix*mvPosition;
   vec4 pn=projectionMatrix*(mvPosition+vec4(0.,0.,.62,0.));gl_Position.z=pn.z/pn.w*gl_Position.w;vFw=mat3(viewMatrix)*pB;vUpv=mat3(viewMatrix)*vec3(0.,1.,0.);`)
  .replace('#include <worldpos_vertex>','vec4 worldPosition=vec4(pb+pB*.10+vec3(0.,pq.y,0.),1.);');
  const LB=T.ShaderChunk.lights_fragment_begin.replace('vec3 geometryPosition = - vViewPosition;','vec3 geometryPosition = - vViewPosition - vFw * .95;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+PXF+'uniform vec4 uX;uniform vec3 uRim,uTi;uniform float uDs;uniform float uT;varying vec3 vFw,vUpv;vec4 pC,pN;')
  .replace('#include <map_fragment>',`pC=texture2D(uSh,pxUV(vec2(0.)));if(pC.a<.5)discard;pN=texture2D(uNo,pxUV(vec2(0.)));vec2 pg=floor(vPx*uQ.x);
   if(uX.z>.5&&mod(pg.x+pg.y,2.)<.5)discard;pC.rgb=mix(pC.rgb,vec3(dot(pC.rgb,vec3(.3,.59,.11)))*vec3(1.02,.98,.94),uDs);diffuseColor.rgb=pC.rgb;`)
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.92,.42,pN.b);').replace('#include <metalnessmap_fragment>','float metalnessFactor=pN.b*.35;')
  .replace('#include <normal_fragment_maps>','{vec2 q=(pN.xy*2.-1.)*vec2(uQ.z>.5?-1.:1.,1.);normal=normalize(vec3(1.,0.,0.)*q.x+normalize(vUpv)*(q.y+.16)+normalize(vFw)*sqrt(max(.08,1.-dot(q,q))));}')
  .replace('#include <emissivemap_fragment>','float pE=1.-pN.a;totalEmissiveRadiance+=pC.rgb*pE*1.75;')
  .replace('#include <lights_fragment_begin>',LB)
  .replace('#include <opaque_fragment>',`{/* fio de luz no pixel da borda, do lado de onde vem o brilho do lugar */
   float aU=texture2D(uSh,pxUV(vec2(0.,1.))).a,aL=texture2D(uSh,pxUV(vec2(uQ.z>.5?1.:-1.,0.))).a;float ed=max(step(aU,.9),step(aL,.9)*.6)*step(.9,pC.a);
   float mx=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b))-totalEmissiveRadiance.r;outgoingLight/=1.+max(0.,mx-.34)*1.55;
   {vec3 w3=vec3(.3,.59,.11);vec3 lz=outgoingLight-totalEmissiveRadiance;float lg=dot(lz,w3)/max(dot(pC.rgb,w3),.02);outgoingLight=mix(lz,pC.rgb*lg,.40)+totalEmissiveRadiance;}
   outgoingLight+=pC.rgb*(uQ.w>0.?.17:.075)+uRim*ed*pC.rgb*.55;
   if(uX.y>.5){float l=dot(pC.rgb,vec3(.3,.59,.11));outgoingLight=mix(outgoingLight*.5,uTi*(.07+l*.72),.78);}
   if(uX.w>.5){float l=pow(dot(pC.rgb,vec3(.3,.59,.11)),.42),g=dot(outgoingLight,vec3(.33));vec2 k=pg;float tr=step(.93,fract(sin(dot(floor((k+vec2(k.y*.5,0.))*.34),vec2(12.98,78.23)))*43758.5))*step(.9,pC.a);outgoingLight=vec3(1.,.93,.80)*(g*.9+l*.13)*step(.2,l)+totalEmissiveRadiance+vec3(.12,1.1,.9)*tr*(.35+.25*sin(uT*2.+k.y*.3));}
   outgoingLight=mix(outgoingLight,vec3(2.1,1.5,1.25),uX.x);}
  #include <opaque_fragment>`)};m.customProgramCacheKey=()=>'pxl1';m.userData.keep=1;return m}
function pxSombra(U,dist){const m=dist?new T.MeshDistanceMaterial({side:T.DoubleSide}):new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+PXV).replace('#include <project_vertex>',`vPx=uv;vec3 pb=modelMatrix[3].xyz;
  ${dist?'vec3 pL=-(transpose(mat3(viewMatrix))*viewMatrix[3].xyz)-pb;':'vec3 pL=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]);'}
  pL.y=0.;pL=normalize(pL+vec3(1e-4,0.,0.));vec2 pq=pxP()*${PXU};vec3 pw=pb+vec3(pL.z,0.,-pL.x)*pq.x+vec3(0.,pq.y,0.)-pL*.34;vec4 mvPosition=viewMatrix*vec4(pw,1.);gl_Position=projectionMatrix*mvPosition;`).replace('#include <worldpos_vertex>','vec4 worldPosition=vec4(pw,1.);');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+PXF).replace('#include <map_fragment>','if(texture2D(uSh,pxUV(vec2(0.))).a<.5)discard;')};m.customProgramCacheKey=()=>'pxs1'+(dist?1:0);return m}
/* mancha de contato no chão, em pixel */
const PXB=(()=>{const g=new T.PlaneGeometry(1,1).rotateX(-PI/2);return{g,m:new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;void main(){vec2 p=(floor(v*14.)+.5)/14.-.5;float r=length(p*vec2(1.,1.35))*2.;float a=r<.55?.58:r<.78?.38:r<.95?.18:0.;if(a<.01)discard;gl_FragColor=vec4(.015,.008,.02,a);}'})}})();
const PXH={},pxHalo=c=>PXH[c.getHex()]||(PXH[c.getHex()]=(()=>{const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{c:{value:c.clone()},uT:UT},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform vec3 c;uniform float uT;void main(){vec2 p=(floor(v*30.)+.5)/30.-.5;float r=length(p)*2.;float a=max(0.,1.-r);a=floor(a*5.+.35*sin(uT*2.))/5.;if(a<.01)discard;gl_FragColor=vec4(c*a*a*.5,1.);}'});m.userData.keep=1;return m})());
/* ---- aura dos guardiões: fogo de alma em pixel, colado na silhueta, subindo ---- */
const AURA={ash_jailer:[0xff7a24,0xffd070],reisapo:[0x8ae03a,0xe8ff9a],coveira:[0x4ab4ff,0xd8f4ff],sirflor:[0xf06ac8,0xffd8f4],rainha:[0xa050ff,0xf0c8ff],irmacera:[0xffa030,0xfff0b0],maerata:[0xc8a030,0xfff0a0],semdono:[0x40d8ff,0xe0ffff],colheita:[0xff5a20,0xffe070],casca:[0x58ffe0,0xf0ffff]};
function pxAura(U,c){const A={uSh:U.uSh,uNo:U.uNo,uQ:U.uQ,uF:U.uF,uSz:U.uSz,uR:U.uR,uT:UT,a:{value:new T.Color(c[0])},b:{value:new T.Color(c[1])},fo:{value:1}};
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,uniforms:A,vertexShader:PXV+`void main(){vPx=uv;vec3 pR=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);vec3 pB=normalize(vec3(viewMatrix[0][2],0.,viewMatrix[2][2])+1e-5);float pS=1./max(.42,viewMatrix[1][1]);vec2 pq=pxP()*${PXU};vec3 pw=modelMatrix[3].xyz+pR*pq.x+vec3(0.,pq.y*pS,0.)-pB*.05;vec4 mv=viewMatrix*vec4(pw,1.);gl_Position=projectionMatrix*mv;vec4 pn=projectionMatrix*(mv+vec4(0.,0.,.5,0.));gl_Position.z=pn.z/pn.w*gl_Position.w;}`,
 fragmentShader:PXF+`uniform vec3 a,b;uniform float fo,uT;float h1(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1.,0.)),f.x),mix(h1(i+vec2(0.,1.)),h1(i+1.),f.x),f.y);}
 float al(vec2 o){vec2 p=floor(vPx*uQ.x)+o;if(p.x<0.||p.y<0.||p.x>=uQ.x||p.y>=uQ.x)return 0.;return step(.5,texture2D(uSh,pxUV(vec2(uQ.z>.5?-o.x:o.x,o.y))).a);}
 void main(){vec2 g=floor(vPx*uQ.x);if(al(vec2(0.))>.5)discard;float t=floor(uT*12.)/12.;float n=vn(vec2(g.x*.22,g.y*.13-t*3.2))*.62+vn(vec2(g.x*.5+9.,g.y*.3-t*5.5))*.38;
  float R=(2.5+n*9.5)*fo*(uQ.w>0.?1.5:1.),v=0.;for(int i=1;i<=17;i++){float d=float(i);if(d>R)break;float w=sin(d*.9+g.y*.5-t*6.)*.9;float s=max(al(vec2(floor(w+.5),-d)),max(al(vec2(-floor(d*.45+.5),-floor(d*.7+.5))),al(vec2(floor(d*.45+.5),-floor(d*.7+.5)))));if(s>.5){v=(1.-d/(R+1.))*smoothstep(.5,2.5,d+1.2);break;}if(i<3&&max(al(vec2(d,0.)),al(vec2(-d,0.)))>.5){v=.42-.12*d;break;}}
  /* fagulhas que se soltam */vec2 q=vec2(g.x,g.y-floor(t*9.+h1(vec2(g.x,3.))*40.));float sp=step(.991,h1(vec2(g.x,floor(q.y/2.))))*step(.25,n)*step(uQ.x*.22,g.y)*smoothstep(.5,.28,abs(vPx.x-.5))*smoothstep(1.,.55,vPx.y);
  if(v<=0.&&sp<.5)discard;v=floor(v*4.+.5)/4.;vec3 c=mix(a*.30,a,smoothstep(.1,.6,v));c=mix(c,mix(a,b,.55),smoothstep(.66,.95,v));if(v<=0.)c=b*.8;gl_FragColor=vec4(c*(.30+v*.62)*min(1.5,fo),1.);}`});m.userData.keep=1;return m}
/* ---- um corpo ---- */
function pxRig(ficha,o={}){const g=new T.Group(),spin=new T.Group(),j={};g.add(spin);const J=(n,p,x,y,z)=>{const q=new T.Group();q.position.set(x,y,z);p.add(q);j[n]=q;return q};
 const hips=J('hips',spin,0,.52,0),to=J('torso',hips,0,.2,0);J('head',to,0,.65,0);for(const[s,k]of[[-1,'R'],[1,'L']]){const a=J('a'+k,to,s*.3,.35,0),f=J('f'+k,a,s*.05,-.25,.05);J('w'+k,f,0,-.15,.1);const l=J('l'+k,hips,s*.12,0,0);J('k'+k,l,0,-.25,0)}
 const U={uSh:{value:null},uNo:{value:null},uQ:{value:new T.Vector4(48,0,0,0)},uF:{value:new T.Vector4(0,0,0,0)},uSz:{value:new T.Vector2(1,1)},uR:{value:new T.Vector4(0,8,0,0)},uX:{value:new T.Vector4(0,0,0,0)},uTi:{value:new T.Color(.55,1.5,1.35)},uDs:{value:0}};
 const m=new T.Mesh(PXG0,pxMat(U));m.customDepthMaterial=pxSombra(U,0);m.customDistanceMaterial=pxSombra(U,1);m.castShadow=m.receiveShadow=true;m.userData.keep=1;m.layers.enable(2);g.add(m);
 const bl=new T.Mesh(PXB.g,PXB.m);bl.position.y=.035;bl.userData.keep=1;bl.renderOrder=1;g.add(bl);
 const r={g,spin,j,ms:[],mat:null,kind:o.kind||'hum',o:{},ph:rnd(9),h:2.3,hy:.52,cl:null,v2:{shield:!!o.shield,torch:!!o.torch},w:null};
 const px=r.px={U,m,bl,ficha,w:null,sk:'',glow:null,fr:0,v:0,fl:0,dirty:1,key:'',big:!!o.big,rot:0,tocha:null,ctx:PXC||{}};
 if(o.torch){const h=new T.Group();h.position.set(.4,1.1,.2);const gl=new T.Sprite(sprMat(0xff7a30,.22));gl.scale.setScalar(1.3);h.add(gl);g.add(h);r.fire=h}
 m.onBeforeRender=(_r,_s,c)=>pxVista(r,c);pxAtual(r);return r}
function pxAtual(r){const px=r.px,t=!!(r.fire&&r.fire.visible),S=px.ficha(px);S.w=r.w;S.sk=px.sk;S.glow=S.b32?'#c8d4e4':px.glow||undefined;S.torch=t&&S.torch;if(S.fl&&FOL[S.fl]?.ok)return pxFolhaPronta(r,S);if(S.fl)S.fl=null;S.key=JSON.stringify(S);px.tocha=t;px.dirty=0;if(S.key===px.key)return;px.key=S.key;px.S=S;const q=pxFolha(S),U=px.U;
 U.uSh.value=q.t;U.uNo.value=q.tn;U.uQ.value.x=q.n;U.uSz.value.set(q.w,q.h);px.big=!!S.big;px.n=q.n;const k=S.big?2:1,a=S.fera?12:16-(S.sh||0);r.h=a*k*PXU*1.34;const b=(S.fera?1.5:S.b32?1.7:S.fat?1.35:1.1)*k;px.bl.scale.set(b,1,b);if(S.ghost)U.uX.value.y=1;if(S.tint)U.uTi.value.set(S.tint)}
/* qual lado aparece: frente, perfil ou costas, conforme o rumo e a câmera */
const _pr=new T.Vector3(),_pb=new T.Vector3();
function pxVista(r,c){const px=r.px;if(px.dirty||r.fire&&r.fire.visible!==px.tocha)pxAtual(r);const e=c.matrixWorld.elements;_pr.set(e[0],0,e[2]);_pb.set(e[8],0,e[10]);if(_pb.lengthSq()<1e-4)_pb.set(-e[4],0,-e[6]);_pr.normalize();_pb.normalize();
 const y=r.g.rotation.y+(px.yo||0),dx=Math.sin(y),dz=Math.cos(y),x=dx*_pr.x+dz*_pr.z,z=dx*_pb.x+dz*_pb.z,k=px.v===1?1.25:.80;
 if(Math.abs(x)*k>Math.abs(z)){px.v=1;px.fl=x<0?1:0}else{px.v=z>=0?0:2;px.fl=0}
 const U=px.U;if(px.fol)pxQuadro(px,x,z);else{U.uF.value.set(px.fr,2-px.v,0,0);U.uQ.value.z=px.fl}U.uR.value.x=(px.v===1&&px.fl||px.v===0&&px.esq?-1:1)*-px.rot;
 if(r.fire&&r.fire.visible){const s=px.v===1?px.fl?-1:1:px.v===2?-1:1,w=s*(px.v===1?.45:.56),sx=r.g.scale.x||1,sy=r.g.scale.y||1,X=_pr.x*w+_pb.x*.25,Z=_pr.z*w+_pb.z*.25,cs=Math.cos(r.g.rotation.y),sn=Math.sin(r.g.rotation.y);r.fire.position.set((X*cs-Z*sn)/sx,1.55/sy,(X*sn+Z*cs)/sx)}}
/* ---- a pose vira número de quadro ---- */
const PXAN={slR:'sl',slL:'sl',punch:'sl',punchL:'sl',over:'ov',thr:'th',cast:'ca',lute:'ca',roar:'ca',bow:'bo',xbow:'bo'};
{const a0=animate;animate=function(r,dt,a){const px=r.px;if(!px)return r.g&&!r.ms?.length&&!Object.keys(r.j||{}).length?void 0:a0(r,dt,a);
 const t=r.ph+=dt*(a.sp>.3?a.sp*1.75:1),F=SPR.FI,U=px.U,R=U.uR.value;let f=Math.sin(t*2.6)>.1?F.par:F.par2,rot=0,lift=0,piv=8;
 const gig=px.S?.b32;if(gig)f=[F.par,F.id1,F.id2,F.id3][Math.floor(t*1.9)&3];if(a.sp>.3){if(gig){const k=Math.floor(t/1.05)%6;f=F.wk0+k;if(k!==px.pk&&k%3===0&&r.g.visible&&G.st==='play'){spark(r.g.position.x,r.g.position.y+.1,r.g.position.z,7,0x9a8a78,{sp:2.6,up:1.2,l:.5,sz:.07});G.shake=Math.max(G.shake,.10)}px.pk=k}else f=F.an0+(Math.floor(t/1.25)&3)}
 if(a.m==='atk'){const k=PXAN[a.an]||(a.an==='guard'?'gu':a.an==='drink'?'dr':'sl'),q=a.p<a.wf?0:a.p<a.wf+(1-a.wf)*.42?1:2;if(k==='gu'||k==='dr')f=F[k];else if(k==='sl')f=F['sl'+(a.an==='slL'&&q?3-q:q)];else f=F[k+(q?1:0)]}
 else if(a.m==='roll'){f=F.ti;rot=Math.floor(a.p*8+.01)*PI/4;lift=Math.sin(Math.min(1,a.p)*PI)*3}
 else if(a.m==='hurt')f=(Math.floor(UT.value*9)&1)?F.h2:F.hu;else if(a.m==='stun'||a.m==='tired')f=F.ti;else if(a.m==='sit')f=F.si;
 if(a.m==='die'){px.dt=(px.dt||0)+dt;const k=px.S?.big?.19:.10,q=Math.floor(px.dt/k);f=F.de0+Math.min(5,q);rot=0;lift=0}else px.dt=0;
 if(r.kind!=='hum'&&!gig&&a.m==='idle'&&a.sp<=.3)f=F.par;if(px.S?.float)lift+=3+Math.round(Math.sin(t*1.6)*1.4);
 if(px.au){const e=px.ent,F0=px.au.material.uniforms.fo,al=e.dead||e.gone?0:(e.enr?1.45:1)*(e.act&&!e.act.did?1.22:1)*(e.asleep?.45:1);F0.value+=(al-F0.value)*Math.min(1,dt*5);px.au.visible=F0.value>.05}
 if(px.fol)[rot,lift]=pxCena(r,a,dt,rot,lift);px.fr=f;px.rot=rot;R.y=piv*(px.S?.big&&a.m!=='die'?2:1);R.z=lift;
 if(r===P?.rig)U.uX.value.z=P.hid?1:0;if(r.spin.rotation.x)r.spin.rotation.x=0}}
flash=function(r,on){if(r.px)r.px.U.uX.value.x=on?1:0;else for(const x of r.ms)x.material=on?INKH:x.userData.mt||r.mat};
/* arma: só um nome; quem desenha é a folha */
setWeapon=function(r,t,c,s){if(!r.px)return;r.w=t||null;r.px.sk=s||(VAR[t]?.[0]?.[0]||'');const col=c&&c!==0xffa060?'#'+new T.Color(c).getHexString():null;r.px.glow=col;r.wm=t?new T.Object3D():null;r.px.dirty=1};
/* ---- quem é quem ---- */
buildV2=function(S){const cx=PXC||{};if(S.folha)return pxRig(()=>({...SPR.criatura(S,{sc:cx.sc,big:cx.big}),fl:S.folha}));if(S.cls&&!S.kind&&!S.ghost){const fr=FRN,fl=HFOL[S.cls]&&['human','elf','half_orc','aasimar'].includes(S.race)?HFOL[S.cls]:null;return pxRig(()=>({...SPR.heroi(S.cls,S.race,{pal:S.cls==='paladin'?['#b03428','#e8b84a','#a02a24']:CPAL[S.cls],fr}),fl}),{torch:S.torch&&!['fighter','paladin'].includes(S.cls),shield:['fighter','paladin'].includes(S.cls)})}
 if(S.cls&&S.kind==='skeleton')return pxRig(()=>SPR.criatura({cl:{id:'servo',type:'sword',armor:'bones',color:'#6f3fa8'},race2:{id:'skeletal'},eyes:'#7affb0',cape:'#43246e'}));
 if(S.cls)return pxRig(()=>({...SPR.heroi(S.cls,S.race,{pal:CPAL[S.cls],fr:0}),ghost:1,eyeOn:1,eyes:'#c8fff0',torch:0,big:cx.big?1:0}),{shield:S.cls==='fighter'});
 const r=pxRig(()=>{const f=SPR.criatura(S,{sc:cx.sc,big:cx.big});if(S.ghost)f.float=1;return f});if(S.kind==='skeleton'&&S.cl.id==='monk0')r.px.rotFixo=1;return r};
{const bh=buildHum;buildHum=function(id,c,r){
 if(id==='armor'){return pxRig(()=>({arm:'plate',head:'pedra',col:'#7a6a5a',iron:'#8a7a6a',gold:'#d98a2e',eyes:'#ffb43c',mg:['J','I'],hand:'I',legc:['I','i'],boot:['J','i'],sho:0,big:1}))}
 const big=PXC?.big;const g=bh(id,c,r);if(id==='casca'&&g.px){g.fire=null;const f0=g.px.ficha;g.px.ficha=q=>{const S=f0(q);return{...S,fr:0,torch:0,porc:1,eyeOn:1,eyes:'#7affe0',big:big?1:0,sh:big?0:3}};g.px.dirty=1;pxAtual(g);g.px.U.uX.value.w=1}return g}}
buildSpider=function(){return pxRig(()=>({fera:'aranha',col:'#6a3a9a',eyes:'#ff4a2a'}),{kind:'spider'})};
buildBeast=function(k){const D={lobo:['#6a7684','#ffe080'],hound:['#d8cfb4','#ff6a30'],urso:['#8a5a34','#ffb050'],fera:['#46527a','#a8dcff']}[k];return pxRig(()=>({fera:k==='urso'?'urso':'lobo',col:D[0],eyes:D[1],lea:'#4a2c1c'}),{kind:'beast'})};
buildBlob=function(k){return pxRig(()=>({fera:k==='fung'?'fungo':k==='mimic'?'mimico':'torre',col:'#3a9a8e',ex:'#c8fff0',eyes:'#ffb43c'}),{kind:'blob'})};
buildKit=function(S){return pxRig(()=>SPR.criatura({cl:{id:S.body,type:'sword',armor:'hood',color:'#6a4a3a'},race:S.race||'human',casca:'ranger'},{sc:1}))};
/* o tamanho de quem nasce decide a planta: pequeno perde linhas, guardião dobra a resolução */
{const me=mkEnemy;mkEnemy=function(k,x,z,o={}){const D=o.boss||o.def||ENE[k];PXC={sc:(D.s||1)*(o.elite?o.elite[1].s||1.12:1),big:!!o.boss||(D.s||1)>=1.4};try{const e=me(k,x,z,o);if(e.rig.px){pxAtual(e.rig);e.rig.px.ctx=PXC;e.rig.px.bl.scale.multiplyScalar(1/PXC.sc);e.rig.px.bl.scale.y=1;
 if(e.boss){const q=AURA[D.look==='casca'?'casca':D.v2?.cl?.id]||[0xff8a3a,0xffe0a0],au=new T.Mesh(PXG0,pxAura(e.rig.px.U,q));au.renderOrder=3;au.userData.keep=1;e.rig.g.add(au);e.rig.px.au=au;e.rig.px.ent=e}
 /* o halo de elite e guardião desce para o chão, para não lavar o sprite */
 for(const q of[...e.rig.g.children])if(q.isSprite){const c=q.material.color;e.rig.g.remove(q);const h=new T.Mesh(PXB.g,pxHalo(c));h.userData.keep=1;h.position.y=.05;h.renderOrder=2;h.scale.setScalar((e.boss?6.2:3)/PXC.sc);e.rig.g.add(h)}}return e}finally{PXC=null}}}
/* o corpo caído do começo */
{const c0=corpseAt;corpseAt=function(x,z){const b=buildV2;let q=null;buildV2=S=>q=b(S);try{c0(x,z)}finally{buildV2=b}if(q?.px){q.px.fr=SPR.FI.hu;q.px.rot=-PI/2;q.px.U.uR.value.set(0,3,1,0);q.g.position.y=.05}}}
/* ---- folhas desenhadas pelo autor: recortadas em tools/folhas.py, lidas aqui com a mesma luz dos outros sprites ---- */
const FOL={},HFOL={wizard:'bruxa',sorcerer:'chama'};
/* para que lado a linha olha no original: 1 direita, -1 esquerda, 0 frente; k: quadro do impacto */
const FDIR={chama:{at:1,mo:1},asas:{at:1,mo:1},bico:{at:1,mo:1},tentaculo:{p:1,w:1,at:1,da:1,mo:1},musgo:{p:-1,at:-1,da:-1,mo:-1},olhos:{a2:-1},caveira:{p:1,a2:1,mo:1},orc:{at:-1,a2:-1},lagarto:{at:-1,da:-1,mo:-1},cabeca:{at:1},bruxa:{p:-1,w:-1,at:-1,da:-1,mo:-1}};
const FIMP={chama:{at:2},asas:{at:2},bico:{at:3},tentaculo:{at:3},musgo:{at:2},olhos:{at:1,a2:1},caveira:{at:2,a2:1},orc:{at:3,a2:1},lagarto:{at:4,a2:2},cabeca:{at:3},bruxa:{at:2}};
const FLUZ={bico:(r,g,b)=>r>205&&g>85&&b<96,tentaculo:(r,g,b)=>g>r+22&&b>90&&g>110,musgo:(r,g,b)=>b>205&&g>170&&r<205,olhos:(r,g,b)=>b>215&&r>150&&g<215,caveira:(r,g,b)=>g>205&&r>185&&b<125,lagarto:(r,g,b)=>r>215&&g>100&&b<120,cabeca:(r,g,b)=>r+g+b>640,chama:(r,g,b,y)=>0,bruxa:(r,g,b)=>g>205&&b>195&&r<110};
const FPRONTO=Promise.all(Object.entries(FOLHAS).map(async([k,D])=>{const im=new Image();im.src=D.i;await im.decode();const w=D.n*D.c,h=D.n*D.l,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const d=x.getImageData(0,0,w,h).data,col=new Uint8Array(w*h*4),nor=new Uint8Array(w*h*4),n=D.n,A=(a,b)=>a<0||b<0||a>=w||b>=h?0:d[(b*w+a)*4+3],L=(a,b)=>{const q=(b*w+a)*4;return A(a,b)?d[q]*.3+d[q+1]*.59+d[q+2]*.11:-1},Z=FLUZ[k];let alt=0;
 for(let cy=0;cy<D.l;cy++)for(let cx=0;cx<D.c;cx++){const X=cx*n,Y=cy*n;let x0=n,x1=0,y0=n,y1=0;for(let y=0;y<n;y++)for(let i=0;i<n;i++)if(A(X+i,Y+y)){x0=Math.min(x0,i);x1=Math.max(x1,i);y0=Math.min(y0,y);y1=Math.max(y1,y)}if(cy*D.c+cx<1)alt=y1-y0+1;
  for(let y=y0;y<=y1;y++){let a=x0,b=x1;while(a<b&&!A(X+a,Y+y))a++;while(b>a&&!A(X+b,Y+y))b--;for(let i=x0;i<=x1;i++){const q=((Y+y)*w+X+i)*4;if(!d[q+3])continue;const e=((h-1-Y-y)*w+X+i)*4,l=L(X+i,Y+y),f=(u,v)=>{const t=i+u<0||i+u>=n||y+v<0||y+v>=n?-1:L(X+i+u,Y+y+v);return t<0?l:t},borda=!A(X+i,Y+y-1)||!A(X+i-1,Y+y)||!A(X+i+1,Y+y)||!A(X+i,Y+y+1);
   const nx=((i-(a+b)/2)/((b-a)/2+1))*.50+Math.max(-.38,Math.min(.38,(f(-1,0)-f(1,0))/150)),ny=-((y-(y0+y1)/2)/((y1-y0)/2+1))*.34+.14+Math.max(-.38,Math.min(.38,(f(0,1)-f(0,-1))/150));
   col[e]=d[q];col[e+1]=d[q+1];col[e+2]=d[q+2];col[e+3]=borda?200:255;const em=Z&&Z(d[q],d[q+1],d[q+2],y)&&!borda;nor[e]=128+Math.max(-1,Math.min(1,nx))*127;nor[e+1]=128+Math.max(-1,Math.min(1,ny))*127;nor[e+2]=0;nor[e+3]=em?0:255}}}
 FOL[k]={ok:1,D,c,w,h,alt,t:pxTex(col,w,h,1),tn:pxTex(nor,w,h,0)}})).then(()=>{for(const o of[P?.rig,...En.map(e=>e.rig),...Al.map(a=>a.rig),...(W?.npcs||[]).map(n=>n.rig)])if(o?.px)o.px.dirty=1}).catch(e=>console.warn('folhas',e.message));
function pxFolhaPronta(r,S){const px=r.px,F=FOL[S.fl],U=px.U;px.S=S;px.fol=S.fl;px.key='fl'+S.fl+(S.fr??'');px.dirty=0;U.uSh.value=F.t;U.uNo.value=F.tn;U.uQ.value.x=F.D.n;U.uQ.value.w=4;U.uSz.value.set(F.w,F.h);const gr=px.ctx?.big||PXC?.big;U.uR.value.w=gr?.62:.5;px.big=false;px.n=F.D.n;r.h=F.alt*U.uR.value.w*PXU*1.34;U.uDs.value=S.fr===undefined?0:(5-S.fr)*.05;const b=gr?Math.min(3.4,F.D.n/34):1.05;px.bl.scale.set(b,1,b)}
/* escolhe linha e avanço; o lado certo só se sabe na hora de desenhar */
function pxCena(r,a,dt,rot,lift){const px=r.px,F=FOL[px.fol].D.f,t=r.ph,M=px.cena||(px.cena={});M.p=null;M.t=t;
 if(a.m==='die'){const n=F.mo[1];M.a='mo';M.i=Math.min(n-1,Math.floor(px.dt/(r===P?.rig?.14:px.ent?.boss?.24:.13)));return[0,0]}
 if(a.m==='atk'){const d=F.a2&&['slR','slL','thr','punch','punchL','bow','xbow'].includes(a.an)?'a2':'at',n=F[d][1]/(px.fol==='olhos'&&d==='a2'?2:1),k=Math.min(n-1,FIMP[px.fol]?.[d]??(n>>1));if(a.an==='drink'||a.an==='guard'){M.a='at';M.i=0;return[0,0]}M.a=d;M.i=Math.min(n-1,a.p<a.wf?Math.floor(a.p/a.wf*k*.999):k+Math.floor((a.p-a.wf)/Math.max(.01,1-a.wf)*(n-k)*.999));return[0,lift]}
 if(a.m==='hurt'||a.m==='stun'){if(F.da){M.a='da';M.i=Math.floor(t*6)%F.da[1]}else{M.a='mo';M.i=a.m==='hurt'?0:1}return[0,0]}
 if(a.m==='tired'||a.m==='sit'){M.a='mo';M.i=a.m==='sit'?Math.min(1,F.mo[1]-1):0;return[0,0]}
 if(a.m==='roll'){M.a='mo';M.i=1;return[rot,lift*1.6+3]}
 M.a=a.sp>.3?'w':'p';M.v=a.sp>.3?t*.78:t*3.2;return[0,px.fol==='olhos'||px.fol==='cabeca'?5+Math.round(Math.sin(t*2)*3):0]}
function pxQuadro(px,x,z){const D=FOL[px.fol].D,F=D.f,M=px.cena||{a:'p',v:0},R0=FDIR[px.fol]||{},U=px.U,es=x<0;let fl=0,q,i=M.i;
 if(M.a==='p'||M.a==='w'){const s=px.v===1,v=s?'e':px.v===0?'s':'n';let k=M.a+v;if(s&&M.a==='w'&&es&&F.ww)k='ww';else if(s){if(!F[k])k=F.we&&M.a==='p'?'we':F[M.a+'e']?M.a+'e':null;if(k&&es)fl=1}if(px.fol==='bico'&&M.a==='p'&&s)k='we';
  if(!k||!F[k]){const L=M.a==='w'?['ws','we','ps','pe','pw']:['ps','pe','pw','ws'];k=v==='n'&&F.wn?'wn':L.find(a=>F[a]);const d=R0[M.a]||0;fl=d?(es?d>0:d<0)?1:0:0}q=F[k];i=M.a==='p'&&k[0]==='w'?0:Math.floor(M.v)%q[1]}
 else{q=F[M.a];const d=R0[M.a]||0;if(px.trava===undefined||M.a!==px.ua){px.trava=d?((es?d>0:d<0)?1:0):0;px.ua=M.a}fl=px.trava}
 const f=q[0]+Math.max(0,Math.min(q[1]-1,i));U.uF.value.set(f%D.c,D.l-1-Math.floor(f/D.c),0,0);U.uQ.value.z=fl;px.fl=fl}
/* busto para conversas e diário */
function pxBusto(k){const F=FOL[k],D=F.D,q=(D.f.ps||D.f.pe||D.f.pw)[0],n=D.n,c=document.createElement('canvas');c.width=c.height=96;const ez=n>60?Math.max(.62,50/F.alt):1,m=n*ez;c.getContext("2d").drawImage(F.c,q%D.c*n,Math.floor(q/D.c)*n,n,n,48-m/2,92-m+4*ez,m,m);return c}
/* ---- retratos: o mesmo sprite, ampliado, com luz pintada em pixel ---- */
function pxCanvas(S,v,f,o={}){const q=SPR.folha({...S,key:JSON.stringify(S)}),n=q.n,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),im=x.createImageData(n,n),ox=SPR.FI[f]*n,oy=(2-SPR.VW.indexOf(v))*n;for(let y=0;y<n;y++)for(let i=0;i<n;i++){const k=((oy+n-1-y)*q.w+ox+i)*4,e=(y*n+i)*4;if(!q.col[k+3])continue;const nx=q.nor[k]/127.5-1,ny=q.nor[k+1]/127.5-1,em=q.nor[k+3]<128,l=em?1.15:o.flat?1:.80+Math.max(-.3,-nx*.42+ny*.34);for(let t=0;t<3;t++)im.data[e+t]=Math.min(255,q.col[k+t]*l);im.data[e+3]=255}x.putImageData(im,0,0);return c}
retrato=function(id,mk,pose){const r=mk(),S={...r.px.S,big:1,torch:0,w:null};S.sh=0;const c=S.fl?pxBusto(S.fl):pxCanvas(S,'f','par'),[,c0,c1]=RETR[id]||[0,'#1c2450','#5a70c0'];const N=44,M=52,cv=document.createElement('canvas');cv.width=N;cv.height=M;const x=cv.getContext('2d'),a=new T.Color(c0),b=new T.Color(c1),im=x.createImageData(N,M);
 for(let y=0;y<M;y++)for(let i=0;i<N;i++){const d=Math.hypot((i-N/2)/(N*.52),(y-M*.46)/(M*.52)),q=Math.max(0,1-d)+(((i+y)%2)-.5)*.10,s=Math.floor(q*5)/5,e=(y*N+i)*4,k=(s>0?1:0)*(d<1?1:0);im.data[e]=255*Math.min(1,lerp(a.r,b.r,s));im.data[e+1]=255*Math.min(1,lerp(a.g,b.g,s));im.data[e+2]=255*Math.min(1,lerp(a.b,b.b,s));im.data[e+3]=k*255}x.putImageData(im,0,0);
 let y0=0;{const d=c.getContext('2d').getImageData(0,0,96,96).data;w:for(;y0<60;y0++)for(let i=26;i<70;i++)if(d[(y0*96+i)*4+3])break w}y0=Math.max(0,y0-7);x.drawImage(c,26,y0,44,47,0,M-47,44,47);const D=document.createElement('canvas'),Z=16;D.width=N*Z;D.height=M*Z;const X=D.getContext('2d');X.imageSmoothingEnabled=false;X.drawImage(cv,0,0,N*Z,M*Z);return D.toDataURL('image/png')};
document.head.insertAdjacentHTML('beforeend','<style>.bust{image-rendering:pixelated}</style>');
/* no acampamento, o herói senta um passo ao lado do tripé */
{const c0=campDraw;campDraw=function(...a){if(G.st==='camp'){P.x=-.36;P.z=.1}return c0(...a)}}
/* o destroço fica no lugar e se desfaz em pontos, em vez de afundar no chão */
{const ue=updE;updE=function(e,dt){const px=e.rig?.px,d=e.dead&&px,y=d?e.rig.g.position.y:0;ue(e,dt);if(d&&!e.gone){e.rig.g.position.y=y;if(e.t>(e.boss?2.5:2.1))px.U.uX.value.z=1;if(px.bl)px.bl.visible=e.t<1.4}}}
