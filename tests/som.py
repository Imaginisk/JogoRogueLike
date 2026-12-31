"""Grava trilha e efeitos sem placa de som e mede volume e brilho. uso: som.py pasta"""
import asyncio,sys,base64,numpy as np,wave
from playwright.async_api import async_playwright
O=sys.argv[1]
J="""async([k,fight,boss,sec,mad])=>{const C=new OfflineAudioContext(2,44100*sec,44100),r=rigAudio(C,C.destination);SMP.go=0;SMP.ok=0;await new Promise(d=>loadSmp(C,d));const vg=C.createGain();vg.gain.value=VOL.m;vg.connect(r.v);if(SONG[k]){const S=SONG[k],b=60/(S.bpm*(boss?1.22:fight?1.1:1));for(let i=0,t=.1;t<sec-1;i++,t+=b)MUS.beat(C,{m:r.m,v:vg},S,i,t,b,fight,boss,false,mad||0)}else{Object.keys(SMP.fx).slice(0,sec).forEach((n,i)=>{const s=C.createBufferSource();s.buffer=SMP.fx[n][0].b;s.connect(r.e);s.start(.1+i,SMP.fx[n][0].s)})}const B=await C.startRendering(),a=B.getChannelData(0),b2=B.getChannelData(1),q=new Int16Array(a.length*2);let pk=0;for(let i=0;i<a.length;i++){pk=Math.max(pk,Math.abs(a[i]));q[i*2]=Math.max(-1,Math.min(1,a[i]))*32767;q[i*2+1]=Math.max(-1,Math.min(1,b2[i]))*32767}let s='';const u=new Uint8Array(q.buffer);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return[pk,btoa(s)]}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=await b.new_page();g.set_default_timeout(200000);g.on('pageerror',lambda e:print('ERR',e))
        await g.add_init_script("window.requestAnimationFrame=f=>1");await g.goto('file:///home/claude/veu-das-cinzas/dist/VeuDasCinzas.html');await g.wait_for_timeout(2500)
        for n,a in [('titulo',['titulo',0,0,72]),('historia',['historia',0,0,40]),('cripta',['cripta',0,0,60]),('cripta_luta',['cripta',1,0,30]),('brejo',['brejo',0,0,40]),('luar',['luar',0,0,40]),('ermo_luta',['ermo',1,0,30]),('corte_chefe',['corte',1,1,30]),('acampamento',['camp',0,0,50]),('fim',['fim',0,0,40]),('loucura',['luar',0,0,30,.9]),('efeitos',['sfx',0,0,46])]:
            pk,d=await g.evaluate(J,a);x=np.frombuffer(base64.b64decode(d),dtype=np.int16).reshape(-1,2);w=wave.open(f'{O}/{n}.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(44100);w.writeframes(x.tobytes());w.close()
            m=x[:,0]/32768;X=np.abs(np.fft.rfft(m))**2;f=np.fft.rfftfreq(len(m),1/44100);T=X.sum();bd=[100*X[(f>=l)&(f<h)].sum()/T for l,h in((20,150),(150,500),(500,1500),(1500,3500),(3500,16000))]
            print(f"{n:13} pico {pk:.2f} rms {20*np.log10(np.sqrt((m**2).mean())+1e-9):.1f} dB | faixas % "+' '.join(f'{v:.1f}' for v in bd))
        await b.close()
asyncio.run(main())
