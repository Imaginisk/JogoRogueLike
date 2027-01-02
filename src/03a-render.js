/* ===== RENDER: utilidades, texturas procedurais, materiais e pós-processamento ===== */
const T=THREE,PI=Math.PI,rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
const pick=a=>a[Math.floor(Math.random()*a.length)],hyp=Math.hypot,adiff=(a,b)=>{let d=(b-a)%(2*PI);if(d>PI)d-=2*PI;if(d<-PI)d+=2*PI;return d};
const $=s=>document.querySelector(s),icon=n=>`<svg class="i" viewBox="0 0 24 24">${ICO[n]||ICO.star}</svg>`;
function RNG(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
const _m=new T.Matrix4(),_q=new T.Quaternion(),_e=new T.Euler(),_v=new T.Vector3(),_v2=new T.Vector3(),_c=new T.Color();

/* qualidade: escala de resolução, grama, sombra, amostras, raios */
const QUAL={ultra:{n:'Ultra',pr:1.5,grass:1,sh:2048,ms:4,rays:1},alta:{n:'Alta',pr:1,grass:.75,sh:2048,ms:4,rays:1},media:{n:'Média',pr:.85,grass:.4,sh:1024,ms:2,rays:1},leve:{n:'Leve',pr:.65,grass:.12,sh:1024,ms:0,rays:0}};
let QK='alta',QAUTO=true;try{const q=localStorage.getItem('veupx.q');if(QUAL[q]){QK=q;QAUTO=false}}catch(e){}
const canvas=$('#gl');
const ren=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'});
ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.setPixelRatio(1);
const scene=new T.Scene(),cam=new T.PerspectiveCamera(52,1,.12,420);
const hemi=new T.HemisphereLight(0xffffff,0x222222,1.6),sun=new T.DirectionalLight(0xffffff,1.6);
sun.castShadow=true;sun.shadow.mapSize.set(QUAL[QK].sh,QUAL[QK].sh);Object.assign(sun.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:90});sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;sun.shadow.radius=2.5;
scene.add(hemi,sun,sun.target);
const plight=new T.PointLight(0xffd9a0,10,11,1.7);scene.add(plight);
const PL=[0,1,2,3].map(()=>{const l=new T.PointLight(0xffaa66,0,17,1.6);scene.add(l);return l});
const UT={value:0},URim={value:new T.Color(0x9fc8d8)},UP={value:new T.Vector3()},USun={value:new T.Vector3(.4,.7,.3)};

/* ---- ruído repetível e texturas empacotadas: R=claridade G=altura BA=normal ---- */
function tileNoise(seed){const r=RNG(seed),N=256,g=new Float32Array(N*N);for(let i=0;i<N*N;i++)g[i]=r();const n=(x,y,p)=>{const X=Math.floor(x),Y=Math.floor(y);let u=x-X,v=y-Y;u=u*u*(3-2*u);v=v*v*(3-2*v);const x0=((X%p)+p)%p,x1=(x0+1)%p,y0=((Y%p)+p)%p,y1=(y0+1)%p,a=g[x0+y0*N],b=g[x1+y0*N],c=g[x0+y1*N],d=g[x1+y1*N];return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
 const fbm=(x,y,p,o=5)=>{let s=0,a=.5,t=0;for(let i=0;i<o;i++){s+=a*n(x*p,y*p,p);t+=a;a*=.5;p*=2}return s/t};
 const cells=(x,y,p)=>{const px=x*p,py=y*p,X=Math.floor(px),Y=Math.floor(py);let a=9,b=9,id=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const cx=((X+i)%p+p)%p,cy=((Y+j)%p+p)%p,k=cx*7+cy*131+3,jx=X+i+.12+.76*g[k%65536],jy=Y+j+.12+.76*g[(k*3+11)%65536],d=Math.max(Math.abs(jx-px)*.9+Math.abs(jy-py)*.28,Math.abs(jy-py)*.9+Math.abs(jx-px)*.28);if(d<a){b=a;a=d;id=g[(k*5+7)%65536]}else if(d<b)b=d}return[a,b-a,id]};return{n,fbm,cells}}
function packTex(S0,fn,str){const h=new Float32Array(S0*S0),l=new Float32Array(S0*S0),d=new Uint8Array(S0*S0*4);for(let y=0;y<S0;y++)for(let x=0;x<S0;x++){const r=fn(x/S0,y/S0),i=x+y*S0;h[i]=r[0];l[i]=r[1]}
 for(let y=0;y<S0;y++)for(let x=0;x<S0;x++){const i=x+y*S0,xa=h[(x+1)%S0+y*S0],xb=h[(x+S0-1)%S0+y*S0],ya=h[x+((y+1)%S0)*S0],yb=h[x+((y+S0-1)%S0)*S0];let nx=(xb-xa)*str,ny=(yb-ya)*str;const q=1/Math.sqrt(nx*nx+ny*ny+1);d[i*4]=clamp(l[i],0,1)*255;d[i*4+1]=clamp(h[i],0,1)*255;d[i*4+2]=(nx*q*.5+.5)*255;d[i*4+3]=(ny*q*.5+.5)*255}
 const t=new T.DataTexture(d,S0,S0,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t}
const sst=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const NZ=tileNoise(11);
const TEX={
 laje:packTex(512,(x,y)=>{const wx=x+(NZ.fbm(x,y,4,3)-.5)*.05,wy=y+(NZ.fbm(y,x,4,3)-.5)*.05,[a,e,id]=NZ.cells(wx,wy,5),f=NZ.fbm(x,y,8,5),cr=Math.abs(NZ.fbm(x+.3,y+.1,5,4)-.5),ck=sst(.012,0,cr)*(id>.45?1:.2),b=sst(.02,.13,e+f*.05);return[b*(.62+id*.14)+f*.22-ck*.22,.34+b*(.3+id*.16)+f*.22-ck*.2]},7),
 muro:packTex(512,(x,y)=>{const rows=6,ry=y*rows,R=Math.floor(ry),fy=ry-R,cols=3,rx=x*cols+(R%2)*.5,C=((Math.floor(rx)%cols)+cols)%cols,fx=rx-Math.floor(rx),id=NZ.n(C*9+R*5+.5,R*7+.5,64),f=NZ.fbm(x,y,8,5),ex=Math.min(fx,1-fx)*2.0,ey=Math.min(fy,1-fy),e=Math.min(ex,ey)+(f-.5)*.1,b=sst(.015,.11,e),ck=sst(.014,0,Math.abs(NZ.fbm(x+.7,y+.2,4,4)-.5))*.5;return[b*(.56+id*.2)+f*.26-ck*.2,.32+b*(.26+id*.2)+f*.26-ck*.2]},7),
 rocha:packTex(512,(x,y)=>{const a=NZ.fbm(x,y,4,6),r=1-Math.abs(NZ.fbm(x+.4,y+.7,3,5)-.5)*2,h=a*.55+r*r*.45;return[h,.4+h*.45]},9),
 terra:packTex(512,(x,y)=>{const a=NZ.fbm(x,y,6,6),[d,e,id]=NZ.cells(x,y,22),p=id>.72?sst(.45,.12,d):0;return[a*.6+p*.4,.42+a*.36+p*.18*id]},6)};

const gradTex=(()=>{const t=new T.DataTexture(new Uint8Array([62,62,118,190,255,255]),6,1,T.RedFormat);t.magFilter=t.minFilter=T.NearestFilter;t.needsUpdate=true;return t})();
/* ---- material de anime: degraus de luz, contraluz e metal em faixas ---- */
function toonMat(o={}){const m=new T.MeshToonMaterial({gradientMap:gradTex,vertexColors:o.vc!==false,...o.p});m.onBeforeCompile=s=>{s.uniforms.uRim=URim;s.uniforms.uT=UT;
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float mt;varying float vMt;').replace('#include <begin_vertex>','#include <begin_vertex>\nvMt='+(o.vc===false?'0.':'mt')+';');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uRim;uniform float uT;varying float vMt;').replace('#include <opaque_fragment>',`
 {vec3 V=normalize(vViewPosition);float fr=1.-clamp(dot(normal,V),0.,1.);float rm=smoothstep(.6,.78,fr)*(.35+.65*clamp(normal.y*.7+.5,0.,1.));
 if(vMt>.5&&vMt<1.5){vec3 R=reflect(-V,normal);float b=smoothstep(.02,.1,R.y)*.34+smoothstep(.5,.56,R.y)*.55+smoothstep(-.52,-.62,R.y)*.22;outgoingLight=outgoingLight*.72+(diffuseColor.rgb+.12)*mix(vec3(1.),uRim*1.4,.6)*b*.62;}
 outgoingLight=min(outgoingLight,diffuseColor.rgb*1.02+.035);
 outgoingLight+=rm*uRim*(.16+diffuseColor.rgb*.85)*${(o.rim??1).toFixed(2)};${o.extra||''}}
 #include <opaque_fragment>`)};return m}
let MATB=toonMat(),MATG=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false}),MATF=new T.MeshBasicMaterial({color:0xfff6e8}),MATS=toonMat({p:{transparent:true,opacity:.35,depthWrite:false}}),MATGH=toonMat({rim:2.6,p:{transparent:true,opacity:.62},extra:'outgoingLight+=vec3(.02,.12,.12);'});
const MATW=MATG.clone();MATW.color.setScalar(1.25);MATG.color.setScalar(3.2); /* brilho acima de 1 vira bloom */
/* ---- material de pedra: projeção tripla, musgo, umidade ---- */
function stoneMat(o){const u={tT:{value:o.top},tS:{value:o.side},tD:{value:TEX.terra},uM:{value:new T.Color(0x5a6a3a)},uA:{value:.5},uD:{value:new T.Color(0x4a4a3a)},uW:{value:.2},uS:{value:new T.Vector2(o.st||.16,o.ss||.2)}};
 const m=new T.MeshStandardMaterial({vertexColors:!!o.vc,roughness:.92,metalness:0});m.userData.u=u;m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;varying vec3 vWN;'+(o.ground?'attribute float gw;varying float vG;':'')).replace('#include <begin_vertex>',`#include <begin_vertex>
 {vec4 wp=vec4(transformed,1.);vec3 wn=objectNormal;
 #ifdef USE_INSTANCING
 wp=instanceMatrix*wp;wn=mat3(instanceMatrix)*wn;
 #endif
 vWP=(modelMatrix*wp).xyz;vWN=normalize(mat3(modelMatrix)*wn);${o.ground?'vG=gw;':''}}`);
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;varying vec3 vWN;uniform sampler2D tT,tS,tD;uniform vec3 uM,uD;uniform float uA,uW;uniform vec2 uS;vec3 gN;float gH;'+(o.ground?'varying float vG;':''))
 .replace('#include <color_fragment>',`#include <color_fragment>
 {vec3 wn=normalize(vWN);vec3 b=pow(abs(wn),vec3(6.));b/=b.x+b.y+b.z;
 vec4 x=texture2D(tS,vWP.zy*uS.y),y=texture2D(tT,vWP.xz*uS.x),z=texture2D(tS,vWP.xy*uS.y);
 ${o.ground?`vec4 d=texture2D(tD,vWP.xz*.21),d2=texture2D(tD,vWP.zx*.047);float k=smoothstep(.35,.65,vG+(d.g-y.g)*.8+(d2.r-.5)*.7);y=mix(y,d,k);`:''}
 float lum=x.r*b.x+y.r*b.y+z.r*b.z;gH=x.g*b.x+y.g*b.y+z.g*b.z;
 vec3 n=wn+(b.x*vec3(0.,x.a-.5,x.b-.5)+b.y*vec3(y.b-.5,0.,y.a-.5)+b.z*vec3(z.b-.5,z.a-.5,0.))*2.3;gN=normalize(n);
 ${o.ground?'diffuseColor.rgb=mix(diffuseColor.rgb,uD,k*b.y);':''}
 vec4 mm=texture2D(tD,vWP.xz*.06+vWP.y*.03);
 float mo=smoothstep(.5,.78,wn.y*.62+mm.r*.55-(gH-.5)*.5${o.ground?'-.12':'+.02'})*uA;
 diffuseColor.rgb*=(.1+lum*1.32)*(.4+gH*.78);
 diffuseColor.rgb=mix(diffuseColor.rgb,uM*(.45+lum*.95),mo);}`)
 .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(roughness,.24,clamp(uW*(1.25-gH*1.3),0.,1.));').replace('#include <normal_fragment_maps>','normal=normalize((viewMatrix*vec4(gN,0.)).xyz);')};return m}
const matGround=stoneMat({top:TEX.laje,side:TEX.rocha,st:.235,ss:.09,ground:1,vc:1}),matWall=stoneMat({top:TEX.rocha,side:TEX.muro,st:.22,ss:.26}),matRock=stoneMat({top:TEX.rocha,side:TEX.rocha,st:.2,ss:.2});

/* ---- névoa que assenta no chão ---- */
T.ShaderChunk.fog_pars_vertex='#ifdef USE_FOG\nvarying float vFogDepth;varying float vFogY;\n#endif';
T.ShaderChunk.fog_vertex='#ifdef USE_FOG\nvFogDepth=-mvPosition.z;vFogY=(inverse(viewMatrix)*mvPosition).y;\n#endif';
T.ShaderChunk.fog_pars_fragment='#ifdef USE_FOG\nuniform vec3 fogColor;varying float vFogDepth;varying float vFogY;\n#ifdef FOG_EXP2\nuniform float fogDensity;\n#else\nuniform float fogNear;uniform float fogFar;\n#endif\n#endif';
T.ShaderChunk.fog_fragment='#ifdef USE_FOG\n{float dd=fogDensity*(.6+1.9*exp(-max(vFogY+.8,0.)*.42));float fogFactor=1.-exp(-dd*dd*vFogDepth*vFogDepth);gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,min(fogFactor,.97));}\n#endif';

/* ---- pós-processamento ---- */
const fsG=new T.PlaneGeometry(2,2),fsC=new T.OrthographicCamera(-1,1,1,-1,0,1),fsS=new T.Scene(),fsM=new T.Mesh(fsG);fsM.frustumCulled=false;fsS.add(fsM);
const VS='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',FM=(f,u)=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:f,uniforms:u,depthTest:false,depthWrite:false});
let RT,BL=[],RAY;
const mDown=FM('varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0.);for(int i=-1;i<=1;i+=2)for(int j=-1;j<=1;j+=2)c+=min(texture2D(t,vUv+px*vec2(float(i),float(j))).rgb,vec3(12.));c*=.25;if(th>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(th,th+.7,l);}gl_FragColor=vec4(c,1.);}',{t:{value:null},px:{value:new T.Vector2()},th:{value:0}});
const mUp=FM('varying vec2 vUv;uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec3 c=texture2D(t,vUv).rgb*4.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){if(i==0&&j==0)continue;c+=texture2D(t,vUv+px*vec2(float(i),float(j))).rgb*((i==0||j==0)?2.:1.);}gl_FragColor=vec4(texture2D(b,vUv).rgb+c/16.*k,1.);}',{t:{value:null},b:{value:null},px:{value:new T.Vector2()},k:{value:1}});
const mRay=FM('varying vec2 vUv;uniform sampler2D t,d;uniform vec2 s;uniform float a;void main(){vec2 v=(s-vUv)/26.;vec2 p=vUv;vec3 c=vec3(0.);float w=1.;for(int i=0;i<26;i++){p+=v;float z=texture2D(d,p).r;if(z>.99995&&p.x>0.&&p.x<1.&&p.y>0.&&p.y<1.)c+=min(texture2D(t,p).rgb,vec3(2.))*w;w*=.945;}gl_FragColor=vec4(c/26.*a,1.);}',{t:{value:null},d:{value:null},s:{value:new T.Vector2(.5,.8)},a:{value:0}});
const mFin=FM(`varying vec2 vUv;uniform sampler2D t,bl,ry,d;uniform vec2 px;uniform float near,far,tm,hurt,sat,ex;uniform vec3 shC,hiC,ink;
float Z(vec2 u){float q=texture2D(d,u).r;return near*far/(far-q*(far-near));}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 q=vUv-.5;float r2=dot(q,q);vec2 ca=q*(r2*.006+hurt*.012);vec3 c=vec3(texture2D(t,vUv+ca).r,texture2D(t,vUv).g,texture2D(t,vUv-ca).b);
float z=Z(vUv),o=px.x*0.+1.;vec2 w=px*clamp(9./z,.65,1.5);float l=Z(vUv-vec2(w.x,0.)),r=Z(vUv+vec2(w.x,0.)),u=Z(vUv+vec2(0.,w.y)),b=Z(vUv-vec2(0.,w.y));
float e=max(abs(l+r-2.*z),abs(u+b-2.*z))/z;float ln=smoothstep(.035,.11,e)*smoothstep(52.,14.,min(z,min(min(l,r),min(u,b))));c=mix(c,c*ink,ln*.86*clamp(texture2D(t,vUv).a,0.,1.));
c+=texture2D(bl,vUv).rgb*.75+texture2D(ry,vUv).rgb;
c*=ex;c=aces(c);float L=dot(c,vec3(.299,.587,.114));c=mix(vec3(L),c,sat);c=mix(c*shC,c*hiC,smoothstep(.08,.62,L));c=pow(c,vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.42);
c*=1.-smoothstep(.16,.62,r2)*.72;c.r+=hurt*r2*.9;float g=fract(sin(dot(vUv*vec2(1.3,1.7)+fract(tm),vec2(12.9898,78.233)))*43758.5);c+=(g-.5)*.022;gl_FragColor=vec4(c,1.);}`,
{t:{value:null},bl:{value:null},ry:{value:null},d:{value:null},px:{value:new T.Vector2()},near:{value:cam.near},far:{value:cam.far},tm:{value:0},hurt:{value:0},sat:{value:1.12},ex:{value:1},shC:{value:new T.Color(1,1,1)},hiC:{value:new T.Color(1,1,1)},ink:{value:new T.Color(.1,.09,.12)}});
let RSC=1;const riftW=new T.Vector3(0,40,-120);
function resize(){const q=QUAL[QK],w=Math.max(2,innerWidth),h=Math.max(2,innerHeight),pr=Math.min(devicePixelRatio||1,1.5)*q.pr*RSC,W2=Math.max(2,Math.round(w*pr)),H2=Math.max(2,Math.round(h*pr));ren.setSize(W2,H2,false);cam.aspect=w/h;cam.updateProjectionMatrix();
 RT?.dispose();RT?.depthTexture?.dispose();BL.forEach(b=>b.dispose());RAY?.dispose();const o={type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter};
 RT=new T.WebGLRenderTarget(W2,H2,{...o,samples:q.ms});RT.depthTexture=new T.DepthTexture(W2,H2,T.UnsignedIntType);BL=[];let a=W2,b=H2;for(let i=0;i<6;i++){a=Math.max(2,a>>1);b=Math.max(2,b>>1);BL.push(new T.WebGLRenderTarget(a,b,{...o,depthBuffer:false}))}RAY=new T.WebGLRenderTarget(Math.max(2,W2>>2),Math.max(2,H2>>2),{...o,depthBuffer:false})}
addEventListener('resize',resize);resize();
const blk=new T.DataTexture(new Uint8Array(4),1,1);blk.needsUpdate=true;
let pass=(m,t)=>{fsM.material=m;ren.setRenderTarget(t);ren.render(fsS,fsC)};
function renderAll(){const q=QUAL[QK];ren.setRenderTarget(RT);ren.render(scene,cam);const sm=ren.shadowMap.autoUpdate;ren.shadowMap.autoUpdate=false;
 let s=RT.texture,sw=RT.width,sh=RT.height;BL.forEach((b,i)=>{mDown.uniforms.t.value=s;mDown.uniforms.px.value.set(.5/sw*(i?1.4:1),.5/sh*(i?1.4:1)).multiplyScalar(i?1:1);mDown.uniforms.th.value=i?0:.95;pass(mDown,b);s=b.texture;sw=b.width;sh=b.height});
 /* sobe somando em alvos de volta: usa ping entre níveis */
 if(!UPS.length||UPS[0].width!==BL[0].width||UPS[0].height!==BL[0].height){UPS.forEach(u=>u.dispose());UPS=BL.slice(0,5).map(b=>new T.WebGLRenderTarget(b.width,b.height,{type:T.HalfFloatType,depthBuffer:false}))}
 let up=BL[5];for(let i=4;i>=0;i--){mUp.uniforms.t.value=up.texture;mUp.uniforms.b.value=BL[i].texture;mUp.uniforms.px.value.set(1/up.width,1/up.height);mUp.uniforms.k.value=.92;pass(mUp,UPS[i]);up=UPS[i]}
 let ry=blk;if(q.rays){_v.copy(riftW).project(cam);const f=_v.z<1&&Math.abs(_v.x)<1.7&&Math.abs(_v.y)<1.9?clamp(1.8-Math.max(Math.abs(_v.x),Math.abs(_v.y)),0,1):0;if(f>0){mRay.uniforms.t.value=RT.texture;mRay.uniforms.d.value=RT.depthTexture;mRay.uniforms.s.value.set(_v.x*.5+.5,_v.y*.5+.5);mRay.uniforms.a.value=f*(typeof G!=='undefined'&&G.st!=='play'?.22:.6);pass(mRay,RAY);ry=RAY.texture}}
 const u=mFin.uniforms;u.t.value=RT.texture;u.bl.value=UPS[0].texture;u.ry.value=ry;u.d.value=RT.depthTexture;u.px.value.set(1/RT.width,1/RT.height);u.tm.value=UT.value%10;u.hurt.value=Math.max(0,u.hurt.value-.025);pass(mFin,null);ren.shadowMap.autoUpdate=sm}
let UPS=[];
function setQual(k,man){QK=k;if(man){QAUTO=false;try{localStorage.setItem('veupx.q',k)}catch(e){}}const s=QUAL[k].sh;if(sun.shadow.mapSize.x!==s){sun.shadow.mapSize.set(s,s);sun.shadow.map?.dispose();sun.shadow.map=null}resize();if(typeof grassLOD==='function')grassLOD()}

/* ---- texturas de efeito em canvas ---- */
function tex(size,draw,rep){const c=document.createElement('canvas');c.width=c.height=size;draw(c.getContext('2d'),size);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;if(rep)t.repeat.set(rep,rep);return t}
const texGlow=tex(64,(g,s)=>{const q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'#fff');q.addColorStop(.25,'rgba(255,255,255,.45)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,s,s)});
const texStar=tex(128,(g,s)=>{g.translate(64,64);g.fillStyle='#fff';for(let i=0;i<9;i++){g.rotate(PI*2/9+.13*(i%3));const l=i%2?62:40;g.beginPath();g.moveTo(0,-4.5);g.lineTo(l,0);g.lineTo(0,4.5);g.fill()}g.beginPath();g.arc(0,0,11,0,7);g.fill()});
const sprMat=(c,o=1)=>new T.SpriteMaterial({map:texGlow,color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false});
