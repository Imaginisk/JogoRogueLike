"""Gera muitos andares e confere: tenente alcançável, selo que abre, salas novas presentes, nenhum ponto preso. uso: salas.py [por bioma]"""
import asyncio,sys
from playwright.async_api import async_playwright
N=int(sys.argv[1]) if len(sys.argv)>1 else 14
J="""async(N)=>{renderAll=()=>{};CENA.toca=async()=>{};novaCampanha();newRun('guerreiro','humano');P.eq.arma=mkItem({slot:'arma',type:'espada'});const o={andares:0,selo:0,semSelo:0,ruim:[],salas:{},cels:[]};
const bfs=()=>{const v=new Set(),f=[[cellOf(W.st.x),cellOf(W.st.z)]];v.add(ck(f[0][0]+2000,f[0][1]+2000));for(let h=0;h<f.length;h++){const[i,j]=f[h];for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const q=ck(i+a+2000,j+b+2000);if(!v.has(q)&&floorAt(i+a,j+b)){v.add(q);f.push([i+a,j+b])}}}return v};
for(const b of PED)for(let k=0;k<N;k++){const c=CP();c.fix=PED.slice(0,k%6);c.casca=k%6===5?k%3:0;c.desc=k;P.frag=[];const n=b==='cripta'?0:b==='corte'?4:1+k%3;G.ord=['cripta','brejo','luar','ermo','corte'];G.ord[n]=b;startFloor(n,1000+k*37);o.andares++;o.cels.push(W.L.F.size);for(const p of W.pois)o.salas[p.k]=(o.salas[p.k]||0)+1;const v=bfs(),R=W.L.boss,q=(x,z)=>v.has(ck(cellOf(x)+2000,cellOf(z)+2000));
 if(n){if(W.selo){o.selo++;if(!q(W.selo.e.x,W.selo.e.z))o.ruim.push([b,k,'tenente inalcancavel']);if(q(W.bc.x,W.bc.z))o.ruim.push([b,k,'selo vazado']);const e=W.selo.e;hurtE(e,1e9,{raw:1});for(let i=0;i<4;i++)step(1/60);if(W.selo)o.ruim.push([b,k,'selo nao abriu'])}else o.semSelo++}
 const v2=bfs();if(!v2.has(ck(cellOf(W.bc.x)+2000,cellOf(W.bc.z)+2000)))o.ruim.push([b,k,'guardiao inalcancavel']);for(const p of W.pois)if(p.k!=='segredo'&&!v2.has(ck(cellOf(p.x)+2000,cellOf(p.z)+2000)))o.ruim.push([b,k,p.k+' inalcancavel']);UI.close();if(k%5===0)await new Promise(r=>setTimeout(r))}
o.cels=[Math.min(...o.cels),Math.round(o.cels.reduce((a,b)=>a+b)/o.cels.length),Math.max(...o.cels)];return JSON.stringify(o)}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        g=await b.new_page(viewport={'width':320,'height':200});g.set_default_timeout(0);g.on('pageerror',lambda e:print('ERR',e,(e.stack or '')[:400]));await g.add_init_script("window.requestAnimationFrame=f=>1");await g.goto('file:///home/claude/veu-das-cinzas/dist/VeuDasCinzas.html');await g.wait_for_timeout(2500)
        print(await g.evaluate(J,N));await b.close()
asyncio.run(main())
