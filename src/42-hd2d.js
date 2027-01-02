/* ===== HD-2D: o cenário continua 3D, mas com textura em pixel; a câmera ganha lente, névoa de brilho e feixes de luz ===== */
/* ---- textura do mundo em pixel do mesmo tamanho dos sprites ---- */
const PXW=(1/PXU).toFixed(4);
function pxMundo(m,lod){const o=m.onBeforeCompile,k=m.customProgramCacheKey;m.onBeforeCompile=(s,r)=>{o.call(m,s,r);let f=s.fragmentShader;const i=f.indexOf('varying vec3 vLP');if(i<0)return;let a=f.slice(0,i),b=f.slice(i);const d=b.indexOf(';')+1;let dec=b.slice(0,d),body=b.slice(d);
  /* posição por pixel: toda amostra de textura e todo relevo mudam em degraus */
  body=body.replace(/\bvLP\b/g,'pxL()').replace(/texture\((uT[CN]),/g,(q,n)=>`pxT(${n},`).replace(/texture2D\(uT([GR]),/g,(q,n)=>`pxS(uT${n},`).replace(/texture2D\(uPE,/g,'pxS(uPE,').replace('vec3 bmp(vec3 n,float h){','vec3 bmp(vec3 n,float h){return n;');
  const fn=`\nvec3 pxL(){return(floor((vLP-vLN*.012)*${PXW})+.5)/${PXW};}vec4 pxT(sampler2DArray t,vec3 c){return textureLod(t,c,${lod[0]});}vec4 pxS(sampler2D t,vec2 c){return textureLod(t,c,${lod[1]});}vec4 pxS(sampler2D t,vec2 c,float z){return textureLod(t,c,z);}\n`;
  /* as funções precisam vir depois das declarações de vLP e vLN */
  const j=body.indexOf('vec3 gN');f=j>=0?a+dec+body.slice(0,j)+fn+body.slice(j):a+dec+fn+body;s.fragmentShader=f};m.customProgramCacheKey=()=>'px'+k.call(m)}
for(const m of[EMAT,GMAT])pxMundo(m,['3.3','1.2']);for(const m of[DMAT,DHIT,DHID,DGHOST])pxMundo(m,['2.6','1.5']);for(const m of[INK,INKH,INKG,INKP])pxMundo(m,['2.8','1.5']);
/* fogo em pixel */
fireM.fragmentShader=fireM.fragmentShader.replace('void main(){vec2 p=v*2.-1.;','void main(){vec2 v0=(floor(v*vec2(11.,15.))+.5)/vec2(11.,15.);if(v0.y>.9)discard;vec2 p=v0*2.-1.;').replace('float y=v.y;','float y=v0.y;').replace(/uT\*/g,'floor(uT*11.)/11.*');fireM.needsUpdate=true;
/* ---- câmera um pouco mais baixa, como um palco ---- */
Object.assign(ISO,{pit:.69,fov:22});{let v=0;try{v=+localStorage.getItem('veupx.cam')}catch(e){}ISO.min=20;ISO.max=46;ISO.dist=G.dist=v>=20&&v<=46?v:matchMedia('(pointer:coarse)').matches?30:35}
if(OPT.lente===undefined)OPT.lente=1;if(OPT.feixe===undefined)OPT.feixe=1;
/* ---- lente: o que está longe do herói desfoca ---- */
const HDL={on:1,foco:{value:20},raio:{value:1},feixe:{value:new T.Vector4(.6,.5,1,.1)},eixo:{value:new T.Vector2()},f0:{value:3.6},f1:{value:13}};
const mLen=FM(`varying vec2 vUv;uniform sampler2D t,d;uniform vec2 px;uniform float near,far,foco,f0,f1,raio,et;
float Z(vec2 u){float q=texture2D(d,u).r;return near*far/(far-q*(far-near));}
float co(vec2 u){float a=Z(u)-foco;return smoothstep(f0,f1,abs(a)*(a<0.?1.15:1.));}
void main(){if(et<.5){vec3 c=vec3(0.);float w=0.,k=0.;for(int i=-1;i<=1;i+=2)for(int j=-1;j<=1;j+=2){vec2 u=vUv+px*vec2(float(i),float(j))*.5;float q=co(u);vec3 s=min(texture2D(t,u).rgb,vec3(9.));float l=.02+q;c+=s*l;w+=l;k+=q;}gl_FragColor=vec4(c/w,k*.25);return;}
 vec4 m=texture2D(t,vUv);float R=m.a*raio;vec3 c=m.rgb*.2;float w=.2,A=m.a;float a=1.3;for(int i=0;i<22;i++){float r=sqrt((float(i)+.5)/22.);a+=2.39996;vec4 s=texture2D(t,vUv+vec2(cos(a),sin(a))*r*max(R,1.)*px);float l=smoothstep(r*.8-.25,r*.8+.05,s.a)+.02;l*=1.+1.6*smoothstep(1.,4.,dot(s.rgb,vec3(.33)));c+=s.rgb*l;w+=l;A=max(A,s.a*step(.3,s.a)*.0+A);}gl_FragColor=vec4(c/w,m.a);}`,{t:{value:null},d:{value:null},px:{value:new T.Vector2()},near:{value:.1},far:{value:100},foco:HDL.foco,f0:HDL.f0,f1:HDL.f1,raio:HDL.raio,et:{value:0}});
let RL1=null,RL2=null;
{const m=mEnd;m.uniforms.ln={value:null};m.uniforms.lk={value:0};m.uniforms.fx=HDL.feixe;m.uniforms.ex2=HDL.eixo;m.uniforms.fc={value:new T.Color(1,.8,.5)};m.uniforms.tt=UT;let f=m.fragmentShader;const R=(a,b)=>{if(!f.includes(a))console.error('hd2d: trecho não achado',a.slice(0,50));f=f.replace(a,b)};
 R('uniform sampler2D t,bl,d,ao;','uniform sampler2D t,bl,d,ao,ln;uniform float lk,tt;uniform vec4 fx;uniform vec2 ex2;uniform vec3 fc;');
 R('c+=texture2D(bl,vUv).rgb*.55;',`if(lk>0.){vec4 L2=texture2D(ln,vUv);c=mix(c,L2.rgb,smoothstep(.03,.32,L2.a)*lk);}
  /* feixes: luz que desce em diagonal, presa ao mundo */{vec2 s=(vUv-.5)*vec2(tn.x/tn.y,1.)+ex2;float u=s.x*fx.x-s.y*fx.y;float n=vn(vec2(u*5.,tt*.05))*.55+vn(vec2(u*13.+4.,tt*.08))*.3+vn(vec2(u*29.,tt*.11))*.15;float k=smoothstep(.50,.80,n)*smoothstep(-.15,1.05,vUv.y+.18)*fx.w;c+=fc*k*(.30+dot(c,vec3(.5)));c+=fc*fx.w*.05*smoothstep(.35,1.1,vUv.y);}
  {vec3 B=texture2D(bl,vUv).rgb;c+=B*.74;c=mix(c,max(c,B*1.1),.10);}`);
 R('c=mix(vec3(L),c,sat);','c=mix(vec3(L),c,min(1.45,sat*1.34));');
 R('c*=1.-smoothstep(.16,.62,r2)*.62;','c*=1.-smoothstep(.13,.56,r2)*.74;');
 m.fragmentShader=f;m.needsUpdate=true}
{const ra=renderAll;const ps=pass;let den=0;renderAll=function(){den=1;const D=Math.hypot(cam.position.x-P.x,cam.position.y-P.y-1,cam.position.z-P.z);HDL.foco.value=lerp(HDL.foco.value,D,Math.abs(D-HDL.foco.value)>6?1:.2);const pk=G.st==='pick'||G.st==='title';HDL.f0.value=pk?1.6:4.2;HDL.f1.value=pk?9:15;
 const e=cam.matrixWorld.elements,h=Math.tan(cam.fov*PI/360)*2*D,X=e[0]*cam.position.x+e[1]*cam.position.y+e[2]*cam.position.z,Y=e[4]*cam.position.x+e[5]*cam.position.y+e[6]*cam.position.z;HDL.eixo.value.set(X/h,Y/h);
 const b=W?.bio||'cripta',F={cripta:[.16,0x9fb8d8],brejo:[.34,0xbfe6a8],luar:[.50,0x88b0ff],ermo:[.46,0xffa070],corte:[.26,0xc89cff]}[W?.limiar?'luar':b]||[.2,0xffe0b0];HDL.feixe.value.w=F[0]*(G.st==='pick'?.5:1)*(OPT.feixe===0?0:1);mEnd.uniforms.fc.value.set(F[1]);
 try{ra()}finally{den=0}};
 /* a lente entra logo antes da composição final */
 pass=function(m,rt){if(den&&m===mEnd){const on=QK!=='leve'&&OPT.lente!==0;mEnd.uniforms.lk.value=on?1:0;if(on){const w=Math.max(2,RT.width>>1),q=Math.max(2,RT.height>>1);if(!RL1||RL1.width!==w||RL1.height!==q){RL1?.dispose();RL2?.dispose();const o={type:T.HalfFloatType,depthBuffer:false};RL1=new T.WebGLRenderTarget(w,q,o);RL2=new T.WebGLRenderTarget(w,q,o)}
   const u=mLen.uniforms;u.near.value=cam.near;u.far.value=cam.far;u.d.value=RT.depthTexture;u.et.value=0;u.t.value=RT.texture;u.px.value.set(1/RT.width,1/RT.height);ps(mLen,RL1);u.et.value=1;u.t.value=RL1.texture;u.px.value.set(1/w,1/q);HDL.raio.value=q*.021;ps(mLen,RL2);mEnd.uniforms.ln.value=RL2.texture}}ps(m,rt)}}
/* ---- cor: sombra fria, luz quente, sem banhar tudo na mesma tinta ---- */
for(const k in BIO)if(BIO[k].mist)BIO[k].mist=[...BIO[k].mist.slice(0,3),BIO[k].mist[3]*.55];
{const s0=setLook;setLook=function(B,c){s0(B,c);const u=mEnd.uniforms,K={luar:[.66,[.86,.94,1.12],[1.16,1.02,.84]],ermo:[.60,[.80,.88,1.10],[1.10,1.04,.88]],brejo:[.86,[.84,1,1.04],[1.12,1.04,.84]],corte:[.92,[.92,.86,1.16],[1.12,1.01,.84]],cripta:[1,[.84,.95,1.14],[1.10,1.01,.86]]};
 const b=Object.keys(BIO).find(q=>BIO[q]===B)||W?.bio,q=K[b];if(q){u.sat.value*=q[0];u.shT.value.set(...q[1]);u.hlT.value.set(...q[2])}
 /* luz quente do herói contra o ar frio do lugar */hemi.intensity*=b==='luar'||b==='ermo'?.72:.92;sun.intensity*=1.12}}
