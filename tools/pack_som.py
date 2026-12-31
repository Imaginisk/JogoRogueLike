"""Gera src/08-amostras.js com gravações CC0 cortadas, niveladas e comprimidas. uso: pack_som.py <pasta dos pacotes>"""
import sys,os,subprocess,base64,json,glob,numpy as np
A=sys.argv[1];L=A+'/cc0/lav/';M1=A+'/_minicut_music-samples-1/package/VSCO-2-CE/';M2=A+'/_minicut_music-samples-2/package/VSCO-2-CE/'
SR=32000
def rd(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True);x=np.frombuffer(r.stdout,dtype=np.float32).copy()
    if not len(x):raise SystemExit('vazio '+f)
    return x
def trim(x,th=.02):
    p=np.abs(x);k=np.nonzero(p>p.max()*th)[0];return x[max(0,k[0]-40):k[-1]+400]
def enc(x,kb):
    r=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a',f'{kb}k','-f','mp3','-'],input=x.astype(np.float32).tobytes(),capture_output=True);return base64.b64encode(r.stdout).decode()
def rms(x):
    w=1600;e=[np.sqrt((x[i:i+w]**2).mean()) for i in range(0,max(1,len(x)-w),w//2)];return max(e) if e else np.sqrt((x**2).mean())
R=lambda p,*n:[L+p+'/'+i for i in n];S=lambda p,b,r,e='.ogg':[L+p+'/'+b+(i if isinstance(i,str) else f'{i:02d}')+e for i in r];K=lambda b,n=5,o=0:[L+'kenney_impactsounds/Audio/'+b+f'_{i:03d}.ogg' for i in range(o,o+n)];KR=lambda *n:[L+'kenney_rpgaudio/Audio/'+i+'.ogg' for i in n];KI=lambda *n:[L+'kenney_interfacesounds/Audio/'+i+'.ogg' for i in n]
W='Micro Pack - Organic Wooshes';C1='80-CC0-creature-SFX';C2='80-CC0-creature-sfx-2';RP='80-CC0-RPG-SFX';WM='100-CC0-wood-metal-SFX';X2='100-cc0-sfx-2';BF='75-cc0-breaking-falling-hit-sfx'
# nome: (arquivos, duração máxima, nível)
FX={
'swing':(R(W,'Swish 1.wav','Swish 2.wav','Swish 3.wav','Swish 4.wav'),.5,.10),'swing2':(R(W,'Classic Swish 1.wav','Classic Swish 2.wav','Slash.wav'),.6,.12),
'carne':(K('impactPunch_medium',4)+KR('knifeSlice','knifeSlice2'),.45,.17),'osso':(S(WM,'wood_hit_',[1,2,3,4]),.45,.17),'metal':(K('impactMetal_medium',4),.6,.15),'pedra':(K('impactMining',3),.5,.16),'pano':(K('impactSoft_medium',3),.4,.17),
'crit':(K('impactPunch_heavy',3),.6,.22),'escudo':(K('impactPlate_heavy',3),.7,.16),'apara':(K('impactBell_heavy',2),1.4,.13),'dor':(K('impactSoft_heavy',3),.5,.20),
'rola':(KR('cloth1','cloth2','cloth3'),.5,.12),'passo_pedra':(K('footstep_concrete',5),.3,.075),'passo_grama':(K('footstep_grass',5),.3,.075),'passo_terra':(K('footstep_carpet',4),.3,.075),'passo_agua':(S(X2,'sfx100v2_footstep_wet_',[1,2,3]),.4,.075),
'magia':(S(RP,'spell_',[1,2]),1.1,.12),'fogo':(S(RP,'spell_fire_',[1,3,5]),1.1,.14),'gelo':(S(BF,'bfh1_glass_breaking_',[1,3]),.8,.10),'trovao':(S(X2,'sfx100v2_thunder_',[1]),3.2,.16),
'boom':(S(BF,'bfh1_rock_breaking_',[1,2,3]),1.1,.20),'vaso':(K('impactGlass_medium',3),.6,.12),'madeira':(S(WM,'wood_breaking_',[1,2]),.8,.15),
'moeda':(KR('handleCoins','handleCoins2'),.7,.10),'item':(KR('handleSmallLeather','beltHandle1','dropLeather'),.6,.12),'gema':(S(RP,'item_gem_',[1,2,3]),.6,.10),'pocao':(R('bb - Bottle Plops (Apr 2021)','Plop - Airy 1.wav','Plop - Airy 2.wav'),.5,.12),'bebe':(R('bb - Bottle Plops (Apr 2021)','Plop - Viscous 1.wav','Plop - Viscous 3.wav'),.6,.14),'come':(S(C1,'eat_',[1,2]),.8,.12),
'flecha':(R(W,'Thunk 1.wav','Thunk 2.wav'),.45,.14),'bau':(KR('creak2','metalLatch'),1.0,.12),'forja':(S(WM,'hammer_',[1,2,3]),.7,.14),'pagina':(KR('bookFlip1','bookFlip2'),.6,.10),'abre':(KR('bookOpen'),.6,.10),'fecha':(KR('bookClose'),.6,.10),'clique':(KI('select_002','select_004'),.2,.06),'equipa':(KR('clothBelt','drawKnife1','beltHandle2'),.7,.12),
'dado':(R('kenney_casinoaudio/Audio','dieShuffle1.ogg','dieThrow1.ogg','dieThrow2.ogg'),1.0,.14),'corrente':(S(RP,'chain_',[1,2]),1.0,.12),
'v_sapo':(S(C1,'burp_',[1,2])+S(C2,'grunt_',['06']),.8,.12),'v_rato':(S(C1,'cute_',[1,3]),.6,.08),'v_aranha':(S(C1,'bug_',[1,2]),.8,.09),'v_goblin':(S(C1,'grunt_',[1,2,3]),.8,.12),'v_osso':(S(WM,'wood_cracking_',[1,2]),.8,.12),'v_metal':(S(RP,'chain_',['03']),.9,.12),'v_corvo':(S(C1,'monster_',[2,4]),.9,.11),'v_sombra':(S(C1,'weird_',[1,2,3]),1.4,.10),
'morre':(S(C2,'die_',[1,2,3]),1.1,.12),'morre_osso':(S(WM,'wood_falling_',[1,2]),.9,.15),'morre_metal':(S(WM,'metal_falling_',[1]),1.0,.13),'urro':(S(C1,'roar_',[1,2,3]),2.0,.20),'grito':(S(C1,'scream_',[1]),1.6,.10),'uivo':([L+C1+'/howl.ogg'],3.0,.09),'folego':([L+C1+'/breath.ogg',L+C2+'/breath_02.ogg'],1.8,.09),
'chuva':([L+'30-cc0-sfx-loops/rain.ogg'],4,.05),'agua':([L+'30-cc0-sfx-loops/water_flowing.ogg'],1.9,.05),'ferve':([L+'30-cc0-sfx-loops/water_boiling.ogg'],3,.05)}
def midi(x):
    """altura da nota por autocorrelação"""
    a=int(.6*SR);y=x[a:a+8192*2] if len(x)>a+20000 else x[1500:1500+16384];y=y-y.mean();n=len(y);F=np.fft.rfft(y*np.hanning(n),2*n);c=np.fft.irfft(np.abs(F)**2)[:n];c/=c[0];lo=int(SR/1400);hi=min(n-1,int(SR/28));k=lo+np.argmax(c[lo:hi]);m=c[lo:hi].max()
    for q in range(lo+1,k):
        if c[q]>.88*m and c[q]>=c[q-1] and c[q]>=c[q+1]:k=q;break
    return 69+12*np.log2(SR/k/440)
def g(p,*n):return [p+i for i in n]
IN={'cel':(g(M2+'Strings/Cello Section/susvib/','susvib_C1_v1_1.wav','susvib_G1_v1_1.wav','susvib_D2_v1_1.wav','susvib_A2_v1_1.wav','susvib_E3_v1_1.wav','susvib_B3_v1_1.wav'),4.6,40),
'vln':(g(M2+'Strings/Violin Section/susVib/','VlnEns_susVib_G2_v1.wav','VlnEns_susVib_D3_v1.wav','VlnEns_susVib_A3_v1.wav','VlnEns_susVib_E4_v1.wav','VlnEns_susVib_B4_v1.wav'),4.6,40),
'spi':(g(M2+'Strings/Cello Section/spic/','spic_C1_v2_RR1.wav','spic_G1_v2_RR1.wav','spic_D2_v2_RR1.wav','spic_A2_v2_RR1.wav','spic_E3_v2_RR1.wav','spic_B3_v2_RR1.wav'),.7,48),
'tro':(g(M1+'Brass/F Horn/sus/','MOHorn_sus_C1_v2_1.wav','MOHorn_sus_G1_v2_1.wav','MOHorn_sus_D2_v2_1.wav','MOHorn_sus_A2_v2_1.wav'),4.0,40),
'tub':(g(M1+'Brass/Tuba/sus/','Tuba3_sus_F0_v1_rr1_Mid.wav','Tuba3_sus_D#1_v2_rr1_Mid.wav'),3.4,40)}
pn=sorted(glob.glob(M1+'Keys/Upright Piano/*.wav')+glob.glob(M2+'Keys/Upright Piano/*.wav'));print(len(pn),'teclas')
IN['pia']=([f for f in pn if int(f[-7:-4]) in (8,14,20,26,32,38)],3.2,40)
IN['tim']=(g(M2+'Percussion/Timpani/','Timpani1_Hit_v3_rr1_Sum.wav','Timpani3_Hit_v3_rr1_Sum.wav','Timpani5_Hit_v3_rr1_Sum.wav'),1.8,40)
bd=glob.glob(M2+'VSCO 1 Percussion/drums/bass/*.wav')
out={'fx':{},'in':{}};tot=0
for n,(fs,d,lv) in FX.items():
    q=[]
    for f in fs:
        x=trim(rd(f));x=x[:int(d*SR)];k=min(len(x),int(.06*SR));x[-k:]*=np.linspace(1,0,k)
        if n in('chuva','agua','ferve'):x=trim(rd(f))
        x=x*(lv/max(1e-5,rms(x)));pk=np.abs(x).max();x=x/pk*.95 if pk>.95 else x;q.append(enc(x,48 if d<2 else 40))
    out['fx'][n]=q;tot+=sum(map(len,q))
for n,(fs,d,kb) in IN.items():
    q=[]
    for f in fs:
        x=trim(rd(f),.01);x=x[:int(d*SR)];k=int(min(.35,d*.25)*SR);x[-k:]*=np.linspace(1,0,k);x=x*(.16/max(1e-5,rms(x)));pk=np.abs(x).max();x=x/pk*.95 if pk>.95 else x;m=0 if n=='tim' else int(f[-7:-4])*2+21 if n=='pia' else round(midi(x));q.append([round(float(m),2),enc(x,kb)])
    if n!='tim':q.sort(key=lambda z:z[0])
    print(n,[z[0] for z in q]);out['in'][n]=q;tot+=sum(len(z[1]) for z in q)
x=trim(rd(sorted(bd)[-1]))[:int(1.6*SR)];x[-8000:]*=np.linspace(1,0,8000);x*=.2/rms(x);x/=max(1,np.abs(x).max()/.95);out['in']['bum']=[[0,enc(x,40)]]
open('src/08-amostras.js','w').write('/* GERADO por tools/pack_som.py: gravações em domínio público (CC0), ver CREDITOS.md */\nconst AMOSTRAS='+json.dumps(out,separators=(',',':'))+';\n');print(sum(len(v) for v in out['fx'].values()),'efeitos;',os.path.getsize('src/08-amostras.js')//1024,'KB')
