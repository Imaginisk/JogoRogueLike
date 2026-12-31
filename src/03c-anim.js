const KIT_X={};
/* ---- animação por poses-chave ---- */
const POSE={
slR:{w:{torso:[0,-.7,0],aR:[-1.5,0,-1.25],fR:[-.8,0,0],aL:[-.3,0,.5]},s:{torso:[.12,.8,0],aR:[-1.35,0,.85],fR:[-.1,0,0],aL:[.4,0,.4]}},
slL:{w:{torso:[0,.7,0],aR:[-1.5,0,.95],fR:[-.7,0,0],aL:[.2,0,.4]},s:{torso:[.1,-.75,0],aR:[-1.35,0,-1.2],fR:[-.1,0,0],aL:[-.4,0,.4]}},
over:{w:{torso:[-.22,-.2,0],aR:[-2.9,0,-.2],fR:[-.7,0,0],aL:[-2.6,0,.25],fL:[-.8,0,0]},s:{torso:[.55,.12,0],aR:[-.75,0,.12],fR:[-.1,0,0],aL:[-.75,0,-.12],fL:[-.2,0,0]}},
thr:{w:{torso:[0,-.75,0],aR:[.6,0,-.25],fR:[-1.8,0,0],wR:[1.2,0,0],aL:[-.8,0,.2]},s:{torso:[.2,.65,0],aR:[-1.5,0,.12],fR:[0,0,0],wR:[1.45,0,0],aL:[.5,0,.3]}},
punch:{w:{torso:[0,-.5,0],aR:[.2,0,-.2],fR:[-2,0,0],aL:[-1,0,.1],fL:[-1.4,0,0]},s:{torso:[.1,.6,0],aR:[-1.5,0,.1],fR:[0,0,0],aL:[-.5,0,.1],fL:[-1.9,0,0]}},
punchL:{w:{torso:[0,.5,0],aL:[.2,0,.2],fL:[-2,0,0],aR:[-1,0,-.1],fR:[-1.4,0,0]},s:{torso:[.1,-.6,0],aL:[-1.5,0,-.1],fL:[0,0,0],aR:[-.5,0,-.1],fR:[-1.9,0,0]}},
bow:{w:{torso:[0,-.9,0],head:[0,.8,0],aL:[-1.5,0,.95],fL:[0,0,0],aR:[-1.45,0,.4],fR:[-1.7,0,0]},s:{torso:[0,-.9,0],head:[0,.8,0],aL:[-1.5,0,.95],aR:[-1.3,0,-.7],fR:[-1.9,0,0]}},
cast:{w:{torso:[-.12,-.3,0],aR:[-2.5,0,-.3],fR:[-.4,0,0],aL:[-1,0,.3],fL:[-.7,0,0]},s:{torso:[.25,.35,0],aR:[-1.45,0,.1],fR:[0,0,0],aL:[-1.5,0,-.1],fL:[0,0,0]}},
roar:{w:{torso:[.3,0,0],aR:[.3,0,-.5],aL:[.3,0,.5],head:[.3,0,0]},s:{torso:[-.3,0,0],aR:[-2.6,0,-.8],aL:[-2.6,0,.8],head:[-.4,0,0]}},
drink:{w:{aL:[-1.6,0,-.3],fL:[-1.8,0,0],head:[-.3,0,0]},s:{aL:[-1.6,0,-.3],fL:[-1.9,0,0],head:[-.4,0,0]}}};
const Z3=[0,0,0];
function animate(r,dt,a){ /* a:{m:modo,p:progresso,an:pose,wf:fração de preparo,sp:velocidade} */
 const j=r.j,t=(r.ph+=dt*(a.sp>0.3?a.sp*2.1:2)),k=1-Math.exp(-dt*(a.m==='atk'&&a.p>a.wf?34:15));let bob=0,sx=0;
 const set=(n,x,y,z,q=k)=>{const o=j[n];if(!o)return;const e=o.rotation;e.x+=(x-e.x)*q;e.y+=(y-e.y)*q;e.z+=(z-e.z)*q};
 const run=a.sp>.3?Math.min(1,a.sp/4.5):0,s=Math.sin(t),c=Math.cos(t);
 if(r.kind==='hum'){
  let ps=null;if(a.m==='atk'&&POSE[a.an])ps=a.p<a.wf?POSE[a.an].w:POSE[a.an].s;
  const B={torso:[run*.22+Math.sin(t*.9)*.02*(1-run),s*.12*run,0],head:[-run*.08,0,0],aR:[-.25+s*.7*run,0,-.14],fR:[-.55-run*.5,0,0],aL:[-.1-s*.75*run,0,.16],fL:[-.3-run*.7,0,0],wR:Z3};
  if(r.w==='arco'||r.w==='tomo'){B.aL=[-.6-s*.2*run,0,.2];B.fL=[-.9,0,0]}
  if(r.fire&&r.fire.visible){B.aL=[-.3-s*.16*run,0,.62];B.fL=[-1.18+s*.08*run,0,0]}
  if(a.m==='roll'){for(const n of['torso','aR','aL','fR','fL','lR','lL','kR','kL'])set(n,{torso:1,aR:-1,aL:-1,fR:-1.8,fL:-1.8,lR:-1.9,lL:-1.9,kR:2.1,kL:2.1}[n],0,0,.5);r.spin.rotation.x=a.p*PI*2;r.spin.position.y=.55*Math.sin(Math.min(1,a.p*1.1)*PI)*.5-.0;j.hips.position.y=lerp(j.hips.position.y,(r.hy||.8)*.8,.4);
   /* gira em torno do centro */const an=a.p*PI*2;r.spin.position.y=.6-.6*Math.cos(an);r.spin.position.z=-.6*Math.sin(an);return}
  r.spin.position.y=lerp(r.spin.position.y,0,.4);r.spin.position.z=lerp(r.spin.position.z,0,.4);r.spin.rotation.x=a.m==='die'?lerp(r.spin.rotation.x,-1.5,k*.6):0;
  if(a.m==='hurt'){B.torso=[-.35,.3,0];B.head=[-.3,0,0];B.aR=[-.5,0,-.7];B.aL=[-.5,0,.7]}
  if(a.m==='stun'){B.torso=[.55,Math.sin(t*2)*.1,0];B.head=[.5,0,Math.sin(t*2)*.2];B.aR=[-.6,0,-.1];B.aL=[-.6,0,.1]}
  if(a.m==='tired'){B.torso=[.52+Math.sin(t*3.2)*.10,0,0];B.head=[.30+Math.sin(t*3.2+.6)*.12,0,0];B.aR=[-.55,0,-.02];B.aL=[-.55,0,.02];B.fR=[-.2,0,0];B.fL=[-.2,0,0]}
  const sit=a.m==='sit';if(sit){B.torso=[.26+Math.sin(t*.7)*.02,.06,0];B.head=[.16+Math.sin(t*.35)*.05,Math.sin(t*.23)*.22,0];B.aR=[-.62,0,.12];B.fR=[-.95,0,0];B.aL=[-.62,0,-.12];B.fL=[-.95,0,0]}
  if(ps)Object.assign(B,ps);
  if(a.m!=='die'){const hu=r.o.hunch||0;B.torso=[B.torso[0]+hu,B.torso[1],B.torso[2]];B.head=B.head?[B.head[0]-hu*.8,B.head[1],B.head[2]]:B.head}
  for(const n in B)set(n,...B[n]);
  const lg=ps&&run<.3?1:0;
  if(j.lR&&sit){set('lR',-1.42,0,-.16);set('lL',-1.28,0,.16);set('kR',1.32,0,0);set('kL',1.05,0,0)}else if(j.lR){set('lR',lg?-.45:-s*.85*run,0,-.05);set('lL',lg?.4:s*.85*run,0,.05);set('kR',lg?.35:Math.max(0,c)*1.15*run+.05,0,0);set('kL',lg?.35:Math.max(0,-c)*1.15*run+.05,0,0)}
  if(j.rag)set('rag',run*.3+Math.sin(t*1.1)*.03,0,s*.05*run);
  if(j.skirt)set('skirt',run*.22+(r.o.float?Math.sin(t)*.06:s*.05*run),0,s*.06*run);
  bob=run*Math.abs(c)*.07+(r.o.float?.25+Math.sin(t*.8)*.09:0);j.hips.position.y=lerp(j.hips.position.y,sit?.50:(r.hy||.92)+bob-(lg?.08:0),k);
 }else if(r.kind==='beast'){
  const w=a.m==='atk',up=w&&a.p<a.wf;r.spin.rotation.x=a.m==='die'?0:lerp(r.spin.rotation.x,w?(up?-.35:.25):0,k);r.spin.rotation.z=a.m==='die'?lerp(r.spin.rotation.z,1.5,k*.6):0;
  set('aR',w&&!up?-1.4:s*.8*run,0,0);set('aL',w&&!up?-1.4:-c*.8*run,0,0);set('lR',-c*.8*run,0,0);set('lL',s*.8*run,0,0);set('head',w?(up?.4:-.3):Math.sin(t*.5)*.08,0,0);set('tail',.2,Math.sin(t*1.2)*.4,0);j.torso.position.y+=((j.y0||(j.y0=j.torso.position.y))+Math.abs(s)*.08*run-j.torso.position.y)*k;
 }else{const w=a.m==='atk',up=w&&a.p<a.wf;r.spin.rotation.x=a.m==='die'?lerp(r.spin.rotation.x,-1.4,k*.6):0;
  if(j.lR){set('lR',s*.6*run,0,0);set('lL',-s*.6*run,0,0);set('torso',w?(up?-.3:.2):0,0,s*.14*run);const q=w&&up?.8:w?1.25:1+Math.sin(t)*.03;j.head.scale.lerp(_v.set(q,q>1?1.1:q,q),k)}
  else if(r.mim)set('head',w||run?-.5-Math.abs(s)*.4:-.05,0,0);if(r.mim)r.spin.position.y=run?Math.abs(s)*.35:0}
}
function flash(r,on){const m=on?MATF:r.mat;for(const x of r.ms)x.material=m}
