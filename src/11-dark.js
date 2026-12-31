/* ===== DIREÇÃO SOMBRIA: materiais PBR envelhecidos, oclusão, tochas com sombra e gradação de cor ===== */
/* camadas: 0 ferro 1 bronze 2 linho 3 linho vinho 4 couro 5 madeira 6 osso 7 laje 8 pedra musgosa 9 brasa */
const LAY=['blackened_iron','aged_bronze','ashen_linen','wine_linen','weathered_leather','charred_wood','old_bone','crypt_flagstones','mossy_crypt'],LN=512;
const arrT=()=>{const d=new Uint8Array(LN*LN*4*LAY.length);for(let i=0;i<d.length;i+=4){d[i]=d[i+1]=128;d[i+2]=190;d[i+3]=255}const t=new T.DataArrayTexture(d,LN,LN,LAY.length);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t};
const TARR_C=arrT(),TARR_N=arrT();
/* os mapas entram quando terminam de decodificar; a sala já aparece antes disso */
function loadMats(){const cv=document.createElement('canvas');cv.width=cv.height=LN;const g=cv.getContext('2d',{willReadFrequently:true}),put=(im,l,n)=>{g.drawImage(im,0,0,LN,LN);const p=g.getImageData(0,0,LN,LN).data,D=(n?TARR_N:TARR_C).image.data,o=l*LN*LN*4;
  if(n){D.set(p,o);return}const m=[0,0,0];for(let i=0;i<p.length;i+=16)for(let k=0;k<3;k++)m[k]+=p[i+k];for(let k=0;k<3;k++)m[k]/=p.length/16;
  for(let i=0;i<p.length;i+=4){for(let k=0;k<3;k++)D[o+i+k]=clamp(128+(p[i+k]/m[k]-1)*128*2.1,0,255);D[o+i+3]=255}};
 const dec=u=>{const b=atob(u.slice(u.indexOf(',')+1)),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return createImageBitmap(new Blob([a],{type:'image/webp'}))};
 return Promise.all(LAY.flatMap((n,l)=>['_c','_n'].map((s,q)=>dec(MATIMG[n+s]).then(im=>put(im,l,q)).catch(e=>console.warn('textura',n+s,e.message))))).then(()=>{TARR_C.needsUpdate=TARR_N.needsUpdate=true})}
/* sujeira sem padrão visível e pedra talhada com poros e trincas finas */
TEX.sujo=packTex(256,(x,y)=>{const a=NZ.fbm(x,y,3,6),b=NZ.fbm(x+.37,y+.61,5,5);return[b,a]},3);
TEX.talha=packTex(512,(x,y)=>{const a=NZ.fbm(x,y,6,6),b=NZ.fbm(x+.2,y+.5,40,3),c=Math.abs(NZ.fbm(x+.6,y+.3,4,5)-.5),ck=sst(.010,0,c)*sst(.45,.62,NZ.fbm(x+.1,y+.8,3,3)),pit=sst(.33,.2,NZ.fbm(x+.8,y+.15,26,2));const h=a*.62+b*.3-ck*.3-pit*.22;return[h+.05,.16+h*.95-pit*.1]},8);
const UPS2={uTC:{value:TARR_C},uTN:{value:TARR_N},uTG:{value:TEX.sujo},uTR:{value:TEX.talha}},UHOLE={value:new T.Vector4(0,0,0,0)},UPV={value:new T.Vector3()};
/* envi: 1 = arquitetura (musgo, umidade e corte em volta do herói) */
function darkMat(o={}){const m=new T.MeshStandardMaterial({vertexColors:true,side:o.side??T.DoubleSide,roughness:1,metalness:0,envMapIntensity:o.env??.5,...o.p}),E=o.envi?1:0;
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,UPS2,{uRim:URim,uHole:UHOLE,uPV:UPV});
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float kd,mt;varying vec3 vLP,vLN,vW;flat varying float vKd;varying mat3 vTB;').replace('#include <begin_vertex>',`#include <begin_vertex>
 {mat3 sk=mat3(1.);
 #ifdef USE_SKINNING
 sk=mat3(skinMatrix);
 #endif
 #ifdef USE_INSTANCING
 sk=mat3(1.);
 #endif
 vTB=normalMatrix*sk;vLP=position;vLN=normal;
 #ifdef USE_INSTANCING
 vLP=(instanceMatrix*vec4(position,1.)).xyz;vLN=normalize(mat3(instanceMatrix)*normal);
 #endif
vKd=kd>.5?kd-1.:(mt>.5&&mt<1.5?0.:4.);}`).replace('#include <project_vertex>','#include <project_vertex>\nvW=(inverse(viewMatrix)*mvPosition).xyz;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
 precision highp sampler2DArray;uniform sampler2DArray uTC,uTN;uniform sampler2D uTG,uTR;uniform vec3 uRim,uPV;uniform vec4 uHole;varying vec3 vLP,vLN,vW;flat varying float vKd;varying mat3 vTB;vec3 gN;float gR,gM,gE;`)
 .replace('#include <color_fragment>',`#include <color_fragment>
 ${E?`if(uHole.w>0.){vec2 hp=(gl_FragCoord.xy-uHole.xy)/uHole.z;hp.y*=.72;float hd=length(hp);if(vViewPosition.z<uPV.z-1.1&&hd<1.){float th=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));if(th>smoothstep(.45,1.,hd)*.95+.05)discard;}}`:''}
 {float ly=vKd;vec3 wn=normalize(vLN);vec3 b=pow(abs(wn),vec3(5.));b/=b.x+b.y+b.z;gE=step(8.5,ly);float lz=min(ly,8.);
 float sc=${E?'(ly>6.5?.62:ly<1.5?1.6:1.3)':'(ly<1.5?2.6:ly>3.5&&ly<5.5?2.4:3.1)'};vec3 q=vLP*sc;
 vec3 t=texture(uTC,vec3(q.zy,lz)).rgb*b.x+texture(uTC,vec3(q.xz,lz)).rgb*b.y+texture(uTC,vec3(q.xy,lz)).rgb*b.z;
 vec3 nx=texture(uTN,vec3(q.zy,lz)).rgb,ny=texture(uTN,vec3(q.xz,lz)).rgb,nz=texture(uTN,vec3(q.xy,lz)).rgb;
 vec3 n=wn+(b.x*vec3(0.,nx.y-.5,nx.x-.5)+b.y*vec3(ny.x-.5,0.,ny.y-.5)+b.z*vec3(nz.x-.5,nz.y-.5,0.))*${E?'1.5':'1.15'};
 gR=clamp((nx.z*b.x+ny.z*b.y+nz.z*b.z)*1.02,.3,1.);gM=ly<1.5?${E?'.38':'.72'}:0.;
 vec4 g1=texture2D(uTG,vLP.xz*${E?'.11':'.55'}+vLP.y*vec2(.37,.21)),g2=texture2D(uTG,vLP.xy*${E?'.19':'.9'}+vLP.z*.31+.4);float dirt=g1.g*.6+g2.g*.5;
 vec3 c=diffuseColor.rgb*(t*2.);
 ${E?`vec4 rx=texture2D(uTR,vLP.zy*.42),ry=texture2D(uTR,vLP.xz*.36),rz=texture2D(uTR,vLP.xy*.42);float rl=rx.r*b.x+ry.r*b.y+rz.r*b.z,rh=rx.g*b.x+ry.g*b.y+rz.g*b.z;
 if(ly>6.5){n+=(b.x*vec3(0.,rx.a-.5,rx.b-.5)+b.y*vec3(ry.b-.5,0.,ry.a-.5)+b.z*vec3(rz.b-.5,rz.a-.5,0.))*2.4;c*=.52+rl*.72;
  float mo=smoothstep(.56,.86,wn.y*.34+dirt*.72+(.5-rh)*.5-smoothstep(2.,4.5,vLP.y)*.2);c=mix(c,vec3(.052,.062,.03)*(.5+rl),mo*.75);
  float pd=wn.y>.8?smoothstep(.43,.355,g1.g+(rh-.5)*.1)*smoothstep(.6,.1,vLP.y):0.;gR=mix(max(gR,.62),.2,pd);c*=1.-pd*.45;n=mix(n,wn,pd*.92);
  float st=smoothstep(.62,.72,g2.r*.5+g1.r*.5+(rh-.5)*.2);c=mix(c,c*vec3(.42,.2,.17),st*.55*step(.6,wn.y));}
 float low=smoothstep(1.6,0.,vLP.y)*(1.-b.y);c*=1.-low*.35;`:`
 c*=mix(.5,1.16,smoothstep(.3,.75,dirt));
 if(ly<1.5){float ru=smoothstep(.55,.72,g2.r*.6+g1.r*.45);c=mix(c,vec3(.115,.05,.026),ru*.55);gR=mix(gR,.92,ru);gM*=1.-ru*.75;}
 else if(ly<4.5&&ly>1.5){float bl=smoothstep(.6,.74,g1.r*.55+g2.r*.5);c=mix(c,vec3(.05,.022,.016),bl*.5);}`}
 diffuseColor.rgb=mix(c,diffuseColor.rgb,gE);gN=normalize(n);}`)
 .replace('#include <roughnessmap_fragment>','float roughnessFactor=gR;').replace('#include <metalnessmap_fragment>','float metalnessFactor=gM;')
 .replace('#include <normal_fragment_maps>','normal=normalize(vTB*gN)*(gl_FrontFacing?1.:-1.);')
 .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=diffuseColor.rgb*gE*4.;')
 .replace('#include <opaque_fragment>',`{float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.2);outgoingLight+=uRim*fr*${(o.rim??.5).toFixed(2)}*(.05+diffuseColor.rgb*.9)*(.4+.6*clamp(normal.y,0.,1.));${o.extra||''}}
 #include <opaque_fragment>`)};m.customProgramCacheKey=()=>'dk'+E+(o.rim??'')+(o.extra||'');return m}
const DMAT=darkMat({env:.65,rim:.7}),EMAT=darkMat({envi:1,env:.28,rim:.12});
MATB=DMAT;const DHIT=darkMat({env:.65,extra:'outgoingLight=outgoingLight*1.25+vec3(.15,.03,.012);'}),DHID=darkMat({p:{transparent:true,opacity:.35,depthWrite:false}}),DGHOST=darkMat({p:{transparent:true,opacity:.6},extra:'outgoingLight+=vec3(.03,.09,.085)*(.4+fr*3.);'});
flash=function(r,on){for(const x of r.ms)x.material=on?DHIT:x.userData.mt||r.mat};

/* ambiente refletido: teto frio, brasas quentes nas laterais. Só para o metal não ficar preto */
{const s=new T.Scene(),b=(c,x,y,z,w,h,d)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:c}));m.position.set(x,y,z);s.add(m)};s.background=new T.Color(.012,.012,.014);b(new T.Color(.55,.68,.85),0,9,-3,7,.2,5);b(new T.Color(3.2,1.35,.4),-9,1.5,-4,.3,2.2,2.2);b(new T.Color(2.6,1.1,.35),8,1.2,3,.3,2,2);b(new T.Color(1.3,.5,.16),0,1,9,3,1,.3);const g=new T.PMREMGenerator(ren);scene.environment=g.fromScene(s,.04).texture;g.dispose()}

/* ---- pós: oclusão em meia resolução, quinas gastas, brilho e gradação ---- */
const NOI='float ig(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}';
const mAO=FM(`varying vec2 vUv;uniform sampler2D d;uniform vec2 px,tn;uniform float near,far;${NOI}
float Z(vec2 u){float q=texture2D(d,u).r;return near*far/(far-q*(far-near));}vec3 V(vec2 u){float z=Z(u);return vec3((u*2.-1.)*tn*z,-z);}
void main(){vec3 p=V(vUv);if(-p.z>far*.9){gl_FragColor=vec4(1.);return;}vec3 r=V(vUv+vec2(px.x,0.)),l=V(vUv-vec2(px.x,0.)),u=V(vUv+vec2(0.,px.y)),w=V(vUv-vec2(0.,px.y));vec3 dx=abs(r.z-p.z)<abs(p.z-l.z)?r-p:p-l,dy=abs(u.z-p.z)<abs(p.z-w.z)?u-p:p-w;vec3 n=normalize(cross(dx,dy));
 float o=0.,a=ig(gl_FragCoord.xy)*6.283;for(int i=0;i<12;i++){float k=(float(i)+.5)/12.,R=mix(.06,.85,k*k);a+=2.39996;vec2 s=vUv+vec2(cos(a),sin(a))*R/(-p.z)/tn*.5;vec3 e=V(s)-p;float dd=length(e);o+=max(0.,dot(n,e/dd)-.12)*smoothstep(1.3,.15,dd);}
 gl_FragColor=vec4(clamp(1.-o/12.*2.3,0.,1.),0.,0.,1.);}`,{d:{value:null},px:{value:new T.Vector2()},tn:{value:new T.Vector2()},near:{value:.1},far:{value:100}});
const mEnd=FM(`varying vec2 vUv;uniform sampler2D t,bl,d,ao;uniform vec2 px,tn;uniform float near,far,tm,hurt,sat,ex,aoK,low;uniform vec3 shT,hlT;${NOI}
float Z(vec2 u){float q=texture2D(d,u).r;return near*far/(far-q*(far-near));}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ig(i*7.),ig((i+vec2(1.,0.))*7.),f.x),mix(ig((i+vec2(0.,1.))*7.),ig((i+1.)*7.),f.x),f.y);}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 q=vUv-.5;float r2=dot(q,q);vec2 ca=q*(r2*.003+hurt*.004);vec4 b0=texture2D(t,vUv);vec3 c=vec3(texture2D(t,vUv+ca).r,b0.g,texture2D(t,vUv-ca).b);
 float z=Z(vUv);if(aoK>0.){float A=0.,W=0.;for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){vec2 u=vUv+(vec2(float(i),float(j))-.5)*px*2.;float w=1./(.02+abs(Z(u)-z));A+=texture2D(ao,u).r*w;W+=w;}A/=W;float L0=dot(c,vec3(.33));c*=mix(1.,mix(A,1.,smoothstep(1.2,3.5,L0)),aoK);}
 /* curvatura: quina gasta clareia, fresta escurece */vec2 w=px*clamp(16./z,.8,2.);float zl=Z(vUv-vec2(w.x,0.)),zr=Z(vUv+vec2(w.x,0.)),zu=Z(vUv+vec2(0.,w.y)),zd=Z(vUv-vec2(0.,w.y));float cv=(zl+zr+zu+zd-4.*z)/(z*w.y*tn.y*2.);cv=sign(cv)*max(0.,abs(cv)-.42);float okk=(abs(b0.a-.5)<.06?0.:1.)*step(abs(zl+zr-2.*z)+abs(zu+zd-2.*z),.35);c*=1.+clamp(cv*.5,-.32,.42)*okk*(1.-low);
 c+=texture2D(bl,vUv).rgb*.55;c*=ex;c=aces(c);float L=dot(c,vec3(.299,.587,.114));c=mix(vec3(L),c,sat);c=mix(c*shT,c*hlT,smoothstep(.02,.42,L));c=pow(c,vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.34);
 c*=1.-smoothstep(.16,.62,r2)*.62;c.r+=hurt*r2*.32;c+=(ig(gl_FragCoord.xy)-.5)*.008;gl_FragColor=vec4(c,1.);}`,
{t:{value:null},bl:{value:null},d:{value:null},ao:{value:null},px:{value:new T.Vector2()},tn:{value:new T.Vector2()},near:{value:.1},far:{value:100},tm:{value:0},hurt:mFin.uniforms.hurt,sat:{value:.70},ex:{value:1.12},aoK:{value:.9},low:{value:0},shT:{value:new T.Vector3(.86,.96,1.12)},hlT:{value:new T.Vector3(1.06,1,.9)}});
let RAO=null,RFX=null;
/* suaviza serrilhado do traço (FXAA) */
const mFX=FM('varying vec2 vUv;uniform sampler2D t;uniform vec2 px;float lu(vec3 c){return dot(c,vec3(.299,.587,.114));}void main(){vec3 m=texture2D(t,vUv).rgb;float a=lu(texture2D(t,vUv+vec2(-1.,-1.)*px).rgb),b=lu(texture2D(t,vUv+vec2(1.,-1.)*px).rgb),c=lu(texture2D(t,vUv+vec2(-1.,1.)*px).rgb),d=lu(texture2D(t,vUv+vec2(1.,1.)*px).rgb),e=lu(m);float mn=min(e,min(min(a,b),min(c,d))),mx=max(e,max(max(a,b),max(c,d)));if(mx-mn<.035){gl_FragColor=vec4(m,1.);return;}vec2 g=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float r=max((a+b+c+d)*.03125,.0078),q=1./(min(abs(g.x),abs(g.y))+r);g=clamp(g*q,-8.,8.)*px;vec3 A=.5*(texture2D(t,vUv+g*(1./3.-.5)).rgb+texture2D(t,vUv+g*(2./3.-.5)).rgb),B=A*.5+.25*(texture2D(t,vUv-g*.5).rgb+texture2D(t,vUv+g*.5).rgb);float l=lu(B);gl_FragColor=vec4(l<mn||l>mx?A:B,1.);}',{t:{value:null},px:{value:new T.Vector2()}});
renderAll=function(){const q=QUAL[QK];ren.setRenderTarget(RT);ren.render(scene,cam);const sm=ren.shadowMap.autoUpdate;ren.shadowMap.autoUpdate=false;const ty=Math.tan(cam.fov*PI/360),tx=ty*cam.aspect;
 const hw=Math.max(2,RT.width>>1),hh=Math.max(2,RT.height>>1);if(!RAO||RAO.width!==hw||RAO.height!==hh){RAO?.dispose();RAO=new T.WebGLRenderTarget(hw,hh,{depthBuffer:false})}
 const ao=QK!=='leve';if(ao){const u=mAO.uniforms;u.d.value=RT.depthTexture;u.px.value.set(1/hw,1/hh);u.tn.value.set(tx,ty);u.near.value=cam.near;u.far.value=cam.far;pass(mAO,RAO)}
 let s=RT.texture,sw=RT.width,sh=RT.height;BL.forEach((b,i)=>{mDown.uniforms.t.value=s;mDown.uniforms.px.value.set(.5/sw*(i?1.4:1),.5/sh*(i?1.4:1));mDown.uniforms.th.value=i?0:1.05;pass(mDown,b);s=b.texture;sw=b.width;sh=b.height});
 if(!UPS.length||UPS[0].width!==BL[0].width||UPS[0].height!==BL[0].height){UPS.forEach(u=>u.dispose());UPS=BL.slice(0,5).map(b=>new T.WebGLRenderTarget(b.width,b.height,{type:T.HalfFloatType,depthBuffer:false}))}
 let up=BL[5];for(let i=4;i>=0;i--){mUp.uniforms.t.value=up.texture;mUp.uniforms.b.value=BL[i].texture;mUp.uniforms.px.value.set(1/up.width,1/up.height);mUp.uniforms.k.value=.85;pass(mUp,UPS[i]);up=UPS[i]}
 const u=mEnd.uniforms;u.t.value=RT.texture;u.bl.value=UPS[0].texture;u.d.value=RT.depthTexture;u.ao.value=RAO.texture;u.aoK.value=ao?.95:0;u.low.value=ao?0:1;u.px.value.set(1/RT.width,1/RT.height);u.tn.value.set(tx,ty);u.near.value=cam.near;u.far.value=cam.far;u.tm.value=UT.value%10;u.hurt.value=Math.max(0,u.hurt.value-.025);if(!RFX||RFX.width!==RT.width||RFX.height!==RT.height){RFX?.dispose();RFX=new T.WebGLRenderTarget(RT.width,RT.height,{depthBuffer:false})}pass(mEnd,RFX);mFX.uniforms.t.value=RFX.texture;mFX.uniforms.px.value.set(1/RT.width,1/RT.height);pass(mFX,null);ren.shadowMap.autoUpdate=sm};
/* sombras de tocha por qualidade: lanterna do herói + braseiro mais próximo */
Object.assign(QUAL.ultra,{ps:2});Object.assign(QUAL.alta,{ps:2});Object.assign(QUAL.media,{ps:1});Object.assign(QUAL.leve,{ps:0});
for(const l of[plight,PL[0]]){l.shadow.mapSize.set(512,512);l.shadow.camera.near=.25;l.shadow.camera.far=16;l.shadow.bias=-.012;l.shadow.normalBias=.11;l.shadow.radius=3}
const _sq=setQual;setQual=function(k,m){_sq(k,m);const n=QUAL[k].ps;plight.castShadow=n>0;PL[0].castShadow=n>1;PL.forEach((l,i)=>l.visible=k!=='leve'||i<4)};
{const n=QUAL[QK].ps;plight.castShadow=n>0;PL[0].castShadow=n>1}

/* ---- geometria do pacote -> BufferGeometry com normais lisas até a quina ---- */
const kdOf=(k,r,g,b)=>k>9.5?k:k<.5?8:k<1.5?(r>g*1.32&&r>b*1.25?3:2):k<2.5?(r>b*1.35?1:0):k<3.5?6:k<4.5?9:k<5.5?(r+g+b>1?5:4):7;
function packGeo(L,o={}){const cosA=o.cos??.68,ps=[],cs=[],ks=[],wt=[],gu=[];
 for(const p of L){const v=p.v,n=v.length/10;for(let i=0;i<n;i++){const a=i*10,q=p.f?p.f(v[a],v[a+1],v[a+2]):[v[a],v[a+1],v[a+2]],e=p.g?p.g(q[0],q[1],q[2]):q;ps.push(e[0],e[1],e[2]);_c.setRGB(v[a+6],v[a+7],v[a+8],T.SRGBColorSpace);if(p.tint)_c.multiply(p.tint);cs.push(_c.r,_c.g,_c.b);ks.push((p.kd??(o.ch&&v[a+9]<.5?13:kdOf(v[a+9],v[a+6],v[a+7],v[a+8])))+1);if(o.ch)v[a+5]===2?gu.push(v[a+3],v[a+4],1,1):gu.push(0,0,0,1);if(o.skin)wt.push(p.w(q[0],q[1],q[2],v[a+1]))}}
 const n=ps.length/3,nt=n/3,fn=new Float32Array(nt*3),un=new Float32Array(nt*3),M=new Map(),id=new Int32Array(n);let c=0;
 for(let i=0;i<n;i++){const k=Math.round(ps[i*3]*2500)+'_'+Math.round(ps[i*3+1]*2500)+'_'+Math.round(ps[i*3+2]*2500);let q=M.get(k);if(q===undefined)M.set(k,q=c++);id[i]=q}
 const adj=Array.from({length:c},()=>[]);
 for(let t=0;t<nt;t++){const a=t*9,ux=ps[a+3]-ps[a],uy=ps[a+4]-ps[a+1],uz=ps[a+5]-ps[a+2],vx=ps[a+6]-ps[a],vy=ps[a+7]-ps[a+1],vz=ps[a+8]-ps[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx,l=hyp(x,y,z)||1;fn.set([x,y,z],t*3);un.set([x/l,y/l,z/l],t*3);for(let k=0;k<3;k++)adj[id[t*3+k]].push(t)}
 const N=new Float32Array(n*3);for(let i=0;i<n;i++){const t=Math.floor(i/3)*3;let x=0,y=0,z=0;for(const q0 of adj[id[i]]){const q=q0*3,d=un[q]*un[t]+un[q+1]*un[t+1]+un[q+2]*un[t+2];if(d>cosA){x+=fn[q];y+=fn[q+1];z+=fn[q+2]}}const l=hyp(x,y,z)||1;N[i*3]=x/l;N[i*3+1]=y/l;N[i*3+2]=z/l}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(cs,3));g.setAttribute('kd',new T.Float32BufferAttribute(ks,1));
 if(o.skin){const I=new Uint16Array(n*4),Wt=new Float32Array(n*4);wt.forEach((w,i)=>w.forEach(([b,v],k)=>{I[i*4+k]=b;Wt[i*4+k]=v}));g.setAttribute('skinIndex',new T.BufferAttribute(I,4));g.setAttribute('skinWeight',new T.BufferAttribute(Wt,4))}
 if(o.ch){selfAO(ps,N,gu);g.setAttribute('gx',new T.Float32BufferAttribute(gu,4))}
 g.computeBoundingSphere();return g}
/* oclusão do próprio corpo: ocupação numa grade, lida na direção da normal */
function selfAO(ps,N,gu){const c=.055,lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9],n=ps.length/3;for(let i=0;i<n;i++)for(let k=0;k<3;k++){const q=ps[i*3+k];if(q<lo[k])lo[k]=q;if(q>hi[k])hi[k]=q}for(let k=0;k<3;k++){lo[k]-=.45;hi[k]+=.45}const[X,Y,Z]=[0,1,2].map(k=>Math.ceil((hi[k]-lo[k])/c)+2);let G=new Float32Array(X*Y*Z);const at=(x,y,z)=>x+X*(y+Y*z);
 for(let i=0;i<n;i+=3){const a=i*3;for(const w of[[1,0,0],[0,1,0],[0,0,1],[.34,.33,.33]]){const x=ps[a]*w[0]+ps[a+3]*w[1]+ps[a+6]*w[2],y=ps[a+1]*w[0]+ps[a+4]*w[1]+ps[a+7]*w[2],z=ps[a+2]*w[0]+ps[a+5]*w[1]+ps[a+8]*w[2];G[at(Math.round((x-lo[0])/c),Math.round((y-lo[1])/c),Math.round((z-lo[2])/c))]=1}}
 const rd=(x,y,z)=>{x=(x-lo[0])/c;y=(y-lo[1])/c;z=(z-lo[2])/c;const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z);if(i<0||j<0||k<0||i>X-2||j>Y-2||k>Z-2)return 0;const u=x-i,v=y-j,w=z-k,q=at(i,j,k),s=X,t=X*Y;return((G[q]*(1-u)+G[q+1]*u)*(1-v)+(G[q+s]*(1-u)+G[q+s+1]*u)*v)*(1-w)+((G[q+t]*(1-u)+G[q+t+1]*u)*(1-v)+(G[q+t+s]*(1-u)+G[q+t+s+1]*u)*v)*w};
 const M=new Map();for(let i=0;i<n;i++){const a=i*3,ky=Math.round(ps[a]*400)+'_'+Math.round(ps[a+1]*400)+'_'+Math.round(ps[a+2]*400)+'_'+Math.round(N[a]*3)+Math.round(N[a+1]*3)+Math.round(N[a+2]*3);let v=M.get(ky);if(v===undefined){let o=0;for(const[d,w]of[[.12,.40],[.18,.32],[.27,.24],[.38,.18]])for(const[p,q,r]of[[0,0,0],[.5,.2,0],[-.5,.2,0],[0,.2,.5],[0,.2,-.5]])o+=w*.34*rd(ps[a]+(N[a]+p)*d,ps[a+1]+(N[a+1]+q)*d,ps[a+2]+(N[a+2]+r)*d);M.set(ky,v=clamp(1.08-o,.1,1))}gu[i*4+3]=v}}

/* avisos, cortes e impactos no tom da cripta: brasa em vez de vermelho chapado, aço em vez de branco */
const _wn=warn,_slh=slash;
warn=function(kind,x,z,yaw,a,b){const g=new T.Group(),line=kind==='line',geo=kind==='arc'?sector(b):line?lineG:discG;const sh=(p)=>new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{p:{value:0},uT:UT,ln:{value:line?1:0}},vertexShader:'varying vec3 q;varying vec2 w;void main(){q=position;w=(modelMatrix*vec4(position,1.)).xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 q;varying vec2 w;uniform float p,uT,ln;'+GN+'void main(){float r=ln>.5?abs(q.z)*2.:length(q.xz);float n=ns(w*3.2+uT*.7)*.6+ns(w*9.-uT)*.4;float edge=ln>.5?smoothstep(.40,.5,abs(q.x)):smoothstep(.90,.985,r);float fill=ln>.5?step(q.z+.5,p):smoothstep(p+.02,p-.10,r);float fr=ln>.5?0.:gs(r-p);float a=.05+edge*.55*(.5+n)+fill*(.05+.26*n*n)+fr*.5*n;gl_FragColor=vec4(vec3(1.0,.235,.06)*a*(.75+.45*p),1.);}'.replace('void main(){float r','float gs(float x){return exp(-x*x*420.);}void main(){float r')});
 const m=new T.Mesh(geo,sh());g.add(m);tilt(g,x,z,yaw);line?g.scale.set(b,1,a):g.scale.setScalar(a);g.position.y+=.02;fxG.add(g);return{g,upd(p){m.material.uniforms.p.value=p},end(){fxG.remove(g);m.material.dispose()}}};
slash=function(x,y,z,yaw,r,a,col,tl,dir){const c=new T.Color(col),l=(c.r+c.g+c.b)/3;c.lerp(new T.Color(l*1.05,l*.95,l*.85),.55).multiplyScalar(.30);_slh(x,y,z,yaw,r,a,c,tl,dir);const m=fxG.children[fxG.children.length-1].material;m.fragmentShader=m.fragmentShader.replace('mix(c*1.5,vec3(2.),core)*a','mix(c*1.4,vec3(.95,.88,.76),core*.55)*a*.62')};
impact=function(x,y,z,col,s=1){const a=new T.Sprite(new T.SpriteMaterial({map:texGlow,color:new T.Color(col).lerp(new T.Color(1,.55,.2),.6).multiplyScalar(1.5),transparent:true,blending:T.AdditiveBlending,depthWrite:false}));a.position.set(x,y,z);fxG.add(a);FX.push({t:0,d:.12,u(p){a.scale.setScalar(s*(.35+p*.5));a.material.opacity=.8*(1-p)},e(){fxG.remove(a);a.material.dispose()}});spark(x,y,z,s>1.4?16:8,0xffb060,{sp:6,up:3,l:.35,sz:.05})};
