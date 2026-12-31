import asyncio
from playwright.async_api import async_playwright
J="""()=>{const o=[];for(const b in BIO){let bad=0,mn=1e9,mx=0,ov=0,nosec=0;for(let s=0;s<400;s++){const L=mkLayout(b,s%9,RNG(s*13+1)),shut=new Set();if(L.sec&&L.secret.length){for(const[i,j]of L.secret)shut.add(ck(i+2000,j+2000));for(const[i,j]of L.sec.cells)shut.add(ck(i+2000,j+2000))}else nosec++;const S=L.rooms[0],q=[[S.ci,S.cj]],D=new Set([ck(S.ci+2000,S.cj+2000)]);for(let h=0;h<q.length;h++){const[i,j]=q[h];for(const[a,c]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=ck(i+a+2000,j+c+2000);if(!D.has(k)&&L.F.has(k)&&!shut.has(k)){D.add(k);q.push([i+a,j+c])}}}for(const R of L.rooms){if(R.k==='segredo')continue;if(!D.has(ck(R.ci+2000,R.cj+2000))){bad++;break}}mn=Math.min(mn,L.F.size);mx=Math.max(mx,L.F.size);if(!L.rooms.some(r=>r.k==='chefe'))ov++}o.push([b,'desconexos',bad,'células',mn,mx,'sem chefe',ov,'sem segredo',nosec].join(' '))}return o.join('\\n')}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=await b.new_page()
        await pg.add_init_script("window.requestAnimationFrame=f=>1");await pg.goto('file:///home/claude/veu-das-cinzas/dist/VeuDasCinzas.html');await pg.wait_for_timeout(2500);print(await pg.evaluate(J));await b.close()
asyncio.run(main())
