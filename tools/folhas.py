"""Recorta as folhas de sprite do usuário (assets/folhas/originais), limpa o fundo, reduz para a grade do jogo e monta um atlas por personagem.
uso: python3 tools/folhas.py  ->  assets/folhas/*.png e src/39-folhas.js"""
import os,json,base64,io,sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));O=R+'/assets/folhas/'
E6=lambda a,s:[a+s*i for i in range(7)]
ST=['ps','pe','pn','ws','we','wn','at','mo']# parado e andar: sul, leste, norte; ataque; morte
# nome: (grade x, grade y, linhas, altura do corpo na grade do jogo, altura original, tolerância do fundo, margem)
SP={
'chama':dict(x=E6(234,114),y=[0,106,214,322,430,538,646,754,862],r=ST,k=36/100,t=16,cl=1,m=3),
'asas':dict(x=E6(144,144),y=[12,113,219,325,430,536,641,747,853],r=ST,k=60/98,t=16,cl=1,m=2),
'bico':dict(x=E6(144,144),y=[2,106,214,322,430,538,646,754,862],r=ST,k=38/92,t=9,cl=0,m=3),
'tentaculo':dict(x=[272,407,542,677,812,947,1082],y=[28,171,314,457,600,743],r=['pe','we','at','da','mo'],k=62/118,t=14,cl=1,m=4,w=129,h=128),
'musgo':dict(x=[268,403,538,673,808,942,1077],y=[42,177,311,446,581,715],r=['pw','ws','at','da','mo'],k=62/118,t=12,cl=1,m=3,w=133,h=132),
'olhos':dict(x=[0,216,432,648,864],y=[144*i for i in range(9)],r=['ps','ws','we','ww','wn','at','a2','mo'],k=64/128,t=0,cl=0,m=0),
'caveira':dict(x=[0,216,432,648,864],y=[144*i for i in range(9)],r=['pe','ws','ww','we','wn','at','a2','mo'],k=62/130,t=0,cl=0,m=0),
'orc':dict(x=E6(0,192),y=[96*i for i in range(10)],r=['ps','ws','ww','we','wn','at','a2','da','mo'],k=60/84,t=9,cl=0,m=1),
'lagarto':dict(x=E6(0,192),y=[96*i for i in range(10)],r=['ps','ws','ww','we','wn','a2','at','da','mo'],k=58/84,t=8,cl=0,m=1),
'cabeca':dict(x=[230,345,460,575,690,805,920],y=[0,108,220,328,434,542,652,760,864],r=['ps','ws','ww','we','wn','at','da','mo'],k=62/92,t=10,cl=0,m=1)}
def corta(A,x0,y0,x1,y1,s):
    a=A[y0:y1,x0:x1].astype(int);h,w=a.shape[:2]
    if a.shape[2]==4 and s['t']==0:return a.astype('uint8')
    a=a[...,:3];b=np.concatenate([a[:3].reshape(-1,3),a[-3:].reshape(-1,3),a[:,:3].reshape(-1,3),a[:,-3:].reshape(-1,3)]);bg=np.median(b,0)
    d=np.abs(a-bg).max(2);m=d<s['t'];lb,n=nd.label(m);ed=set(np.unique(np.concatenate([lb[0],lb[-1],lb[:,0],lb[:,-1]])))-{0}
    sz=nd.sum(m,lb,range(1,n+1));fora=np.isin(lb,list(ed)+[i+1 for i,v in enumerate(sz) if v>(18 if s['cl'] else 60) and nd.mean(d,lb,i+1)<s['t']*.45])
    if s['cl']:# fundo claro: come a borda misturada com o papel
        for _ in range(2):
            viz=nd.binary_dilation(fora);lz=a.min(2);fora|=viz&~fora&((d<95)&(lz>128))
    al=~fora;lb,n=nd.label(al,np.ones((3,3)));
    for i in range(1,n+1):# marcas de corte e restos nos cantos
        q=lb==i;ys,xs=np.where(q);
        if len(ys)<5 or ((ys.min()<2 or ys.max()>h-3 or xs.min()<2 or xs.max()>w-3) and len(ys)<90):al[q]=0
    return np.dstack([a,al*255]).astype('uint8')
def reduz(c,k):
    h,w=c.shape[:2];H,W=max(1,round(h*k)),max(1,round(w*k));a=c.astype(float);al=a[...,3:]/255
    f=lambda m:np.array(Image.fromarray(m.astype('float32')).resize((W,H),Image.BOX if k<.45 else Image.HAMMING))
    A=f(al[...,0]);rgb=np.dstack([f(a[...,i]*al[...,0]) for i in range(3)])/np.maximum(A,.02)[...,None]
    # nitidez: devolve o contraste que a redução come
    bl=np.dstack([nd.gaussian_filter(rgb[...,i]*A,.9)/np.maximum(nd.gaussian_filter(A,.9),.05) for i in range(3)]);rgb=np.clip(rgb+(rgb-bl)*(.85 if k<.45 else .5),0,255)
    return np.dstack([rgb,(A>.46)*255]).astype('uint8')
def contorno(c,cor=(20,12,26)):
    al=c[...,3]>0;viz=nd.binary_dilation(al)&~al;o=c.copy();o[viz]=(*cor,255);return o
out={}
for nome,s in SP.items():
    im=Image.open(O+'originais/'+nome+'.png');A=np.array(im.convert('RGBA') if im.mode=='RGBA' else im.convert('RGB'))
    Q={};mw=mh=0
    for j,an in enumerate(s['r']):
        L=[]
        for i in range(len(s['x'])-1):
            x0,y0=s['x'][i]+s['m'],s['y'][j]+s['m'];x1=s['x'][i]+s.get('w',s['x'][i+1]-s['x'][i])-s['m'];y1=s['y'][j]+s.get('h',s['y'][j+1]-s['y'][j])-s['m'];x1=min(x1,A.shape[1]);y1=min(y1,A.shape[0])
            c=corta(A,x0,y0,x1,y1,s)
            if (c[...,3]>0).sum()<40:continue
            p=np.zeros((c.shape[0]+6,c.shape[1]+6,4),'uint8');p[3:-3,3:-3]=c;L.append(reduz(p,s['k']))
        Q[an]=L
    # âncora: pé na base da linha; centro na massa do corpo
    F=[];AN={}
    for an,L in Q.items():
        base=max(np.where(c[...,3].any(1))[0].max() for c in L);AN[an]=[len(F),len(L)]
        for c in L:
            ys,xs=np.where(c[...,3]>0);cx=int(round(np.median(xs[ys>ys.min()+(ys.max()-ys.min())*.35]))) if an!='mo' else c.shape[1]//2
            c=c[:base+1];F.append((contorno(np.pad(c,((1,1),(1,1),(0,0)))),cx+1))
    R1=max(max(cx,c.shape[1]-cx) for c,cx in F);H1=max(c.shape[0] for c,_ in F);n=int(np.ceil(max(R1*2,H1+8)/8)*8)
    cols=min(12,4096//n);rows=-(-len(F)//cols);T=np.zeros((rows*n,cols*n,4),'uint8')
    for q,(c,cx) in enumerate(F):
        gx,gy=q%cols*n,q//cols*n;X=gx+n//2-cx;Y=gy+n-4-c.shape[0];h,w=c.shape[:2];x0=max(0,gx-X);w1=min(w,gx+n-X);T[Y:Y+h,X+x0:X+w1]=c[:,x0:w1]
    im=Image.fromarray(T);al=im.getchannel('A');p=im.convert('RGB').quantize(63,method=Image.MEDIANCUT,dither=0);P=np.array(p);P[np.array(al)==0]=63;pal=p.getpalette()[:189]+[0,0,0];p2=Image.fromarray(P.astype('uint8'),'P');p2.putpalette(pal);b=io.BytesIO();p2.save(b,'PNG',transparency=63,optimize=True);open(O+nome+'.png','wb').write(b.getvalue())
    out[nome]=dict(n=n,c=cols,l=rows,f=AN,i='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode());print(nome,'célula',n,'quadros',len(F),T.shape,len(b.getvalue())//1024,'KB')
json.dump({k:{q:v[q] for q in('n','c','l','f')} for k,v in out.items()},open(O+'indice.json','w'),indent=0)
open(R+'/src/39-folhas.js','w').write('/* gerado por tools/folhas.py: folhas de sprite do autor do jogo, recortadas e reduzidas */\nconst FOLHAS='+json.dumps(out,separators=(',',':'))+';\n')
