"""Gera src/10-pack.js a partir do gerador do pacote (source/web_geometry).
Mantém a geometria original e separa cabeça, capa, saia e arma, para articular e trocar equipamento."""
import sys
R=sys.argv[1]
eng=open(R+'/source/web_geometry/engine.js').read();eng=eng[:eng.index("const canvas=")].replace('"use strict";','')
def repe(a,b):
    global eng
    assert a in eng,a[:80]; eng=eng.replace(a,b,1)
# refinamento: mais lados e perfis suavizados (Build.D = densidade)
repe("rings(levels,c,k=0,n=10,phase=0,variation=.055){","rings(levels,c,k=0,n=10,phase=0,variation=.055){if(Build.D&&n>6){variation*=.5;n=Math.round(n*1.7);if(levels.length>2){const L=levels,o=[];for(let i=0;i<L.length-1;i++){const a=L[Math.max(0,i-1)],b=L[i],e=L[i+1],f=L[Math.min(L.length-1,i+2)];for(let q=0;q<3;q++){const t=q/3;o.push(b.map((v,m)=>{const x=.5*(2*v+(e[m]-a[m])*t+(2*a[m]-5*v+4*e[m]-f[m])*t*t+(3*v-a[m]-3*e[m]+f[m])*t*t*t);return m>2?Math.max(.001,x):x}))}}o.push(L[L.length-1]);levels=o}}")
repe("rod(a,b,ra,rb,c,k=0,n=7){","rod(a,b,ra,rb,c,k=0,n=7){if(Build.D&&ra>.012)n=Math.max(8,Math.round(n*1.4));")
w=open(R+'/source/web_geometry/world.js').read().replace('"use strict";','')
w=w[:w.index('function actorRender(')]+w[w.index('function pillar('):w.index('function createRoom(')]
def rep(a,b):
    global w
    assert a in w,a[:80]; w=w.replace(a,b,1)
rep("if(armor!=='wrap')clothCape(b,color,1);","/* capa: pano simulado no jogo */")
rep(" // Human or skeletal face","const _torso=b.v.length; // Human or skeletal face")
rep("arm.v.push(...weapon.v);","/* arma separada: equipamento trocável */")
i=w.index("  // torn coat side panels, wrinkles");j=w.index(" }\n if(plate){b.rings([[0,1.18",i)
w=w[:i]+w[j:]   # saia refeita em camadas
rep("return{body:renderer.upload(b),arm:renderer.upload(arm),off:renderer.upload(off),leg:renderer.upload(leg),scale:race.scale,w:race.w,kind};","return{torso:b.v.slice(0,_torso),head:b.v.slice(_torso),arm:arm.v,off:off.v,leg:leg.v,color,iron,plate,skeleton,armor,skin};")
out="/* GERADO por tools/gen_pack.py: gerador do pacote Véu das Cinzas v2, adaptado para o jogo */\nconst PACK=(()=>{\n"+eng+w+"\nreturn{V,M,rng,mix,rgb,shade,Build,COLORS,CLASS_LIST,RACES,actorGeometry,weaponMesh,pillar,arch,statue,sarcophagus,brazier,torchBracket,ringFlat,crest,blade,hoodGeom};\n})();\n"
open('src/10-pack.js','w').write(out);print(len(out)//1024,'KB')
