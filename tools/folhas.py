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
'bico':dict(x=E6(144,144),y=[2,106,214,322,430,538,646,754,862],r=ST,k=38/92,t=9,cl=0,m=3,g=.74,sat=1.35),
'tentaculo':dict(x=[272,407,542,677,812,947,1082],y=[28,171,314,457,600,743],r=['pe','we','at','da','mo'],k=62/118,t=14,cl=1,m=4,w=129,h=128,furo=26),
'musgo':dict(x=[268,403,538,673,808,942,1077],y=[42,177,311,446,581,715],r=['pw','ws','at','da','mo'],k=62/118,t=12,cl=1,m=3,w=133,h=132,furo=9),
'olhos':dict(x=[0,216,432,648,864],y=[144*i for i in range(9)],r=['ps','ws','we','ww','wn','at','a2','mo'],k=64/128,t=0,cl=0,m=0),
'caveira':dict(x=[0,216,432,648,864],y=[144*i for i in range(9)],r=['pe','ws','ww','we','wn','at','a2','mo'],k=62/130,t=0,cl=0,m=0),
'orc':dict(x=E6(0,192),y=[96*i for i in range(10)],r=['ps','ws','ww','we','wn','at','a2','da','mo'],k=60/84,t=9,cl=0,m=1),
'lagarto':dict(x=E6(0,192),y=[96*i for i in range(10)],r=['ps','ws','ww','we','wn','a2','at','da','mo'],k=58/84,t=8,cl=0,m=1,g=.86,sat=1.1),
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
    if s.get('furo'):# papel e sombra presos entre os tentáculos
        cz=(a.max(2)-a.min(2)<s['furo'])&(a.min(2)>118);cz=nd.binary_opening(cz,np.ones((2,2)));lz=nd.binary_dilation(cz,iterations=1)&(a.min(2)>140);fora|=cz|lz
    al=~fora;lb,n=nd.label(al,np.ones((3,3)));
    for i in range(1,n+1):# marcas de corte e restos nos cantos
        q=lb==i;ys,xs=np.where(q);
        if (np.ptp(xs)<4 and np.ptp(ys)>22) or (np.ptp(ys)<4 and np.ptp(xs)>9):al[q]=0;continue
        if len(ys)<5 or ((ys.min()<2 or ys.max()>h-3 or xs.min()<2 or xs.max()>w-3) and len(ys)<90):al[q]=0
    return np.dstack([a,al*255]).astype('uint8')
def reduz(c,k):
    h,w=c.shape[:2];H,W=max(1,round(h*k)),max(1,round(w*k));a=c.astype(float);al=a[...,3:]/255
    f=lambda m:np.array(Image.fromarray(m.astype('float32')).resize((W,H),Image.BOX if k<.45 else Image.HAMMING))
    A=f(al[...,0]);rgb=np.dstack([f(a[...,i]*al[...,0]) for i in range(3)])/np.maximum(A,.02)[...,None]
    # nitidez: devolve o contraste que a redução come
    bl=np.dstack([nd.gaussian_filter(rgb[...,i]*A,.9)/np.maximum(nd.gaussian_filter(A,.9),.05) for i in range(3)]);rgb=np.clip(rgb+(rgb-bl)*(.85 if k<.45 else .5),0,255)
    return np.dstack([rgb,(A>.46)*255]).astype('uint8')
def tom(c,s):
    if 'g' not in s:return c
    a=c[...,:3].astype(float)/255;a=np.power(a,s['g']);l=a.mean(2,keepdims=True);a=np.clip(l+(a-l)*s['sat'],0,1);o=c.copy();o[...,:3]=a*255;return o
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
            p=np.zeros((c.shape[0]+6,c.shape[1]+6,4),'uint8');p[3:-3,3:-3]=c;L.append(tom(reduz(p,s['k']),s))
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
    im=Image.fromarray(T);al=im.getchannel('A');p=im.convert('RGB').quantize(200,method=Image.MEDIANCUT,kmeans=3,dither=0);P=np.array(p);P[np.array(al)==0]=255;pal=(p.getpalette()+[0]*768)[:765]+[0,0,0];p2=Image.fromarray(P.astype('uint8'),'P');p2.putpalette(pal);b=io.BytesIO();p2.save(b,'PNG',transparency=255,optimize=True);open(O+nome+'.png','wb').write(b.getvalue())
    out[nome]=dict(n=n,c=cols,l=rows,f=AN,i='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode());print(nome,'célula',n,'quadros',len(F),T.shape,len(b.getvalue())//1024,'KB')
def bruxa():
    a=np.array(Image.open(O+'originais/bruxa.png').convert('RGB')).astype(int);N=40;p=498/N;ix=((np.arange(N)+.5)*p).astype(int)
    g=np.zeros((N,N,3),int)
    for j in range(N):
        for i in range(N):g[j,i]=np.median(a[ix[j]-2:ix[j]+3,ix[i]-2:ix[i]+3].reshape(-1,3),0)
    m=g.min(2)>236;lb,_=nd.label(m);ed=set(np.unique(np.concatenate([lb[0],lb[-1],lb[:,0],lb[:,-1]])))-{0};al=~np.isin(lb,list(ed))
    c=np.dstack([g,al*255]).astype('uint8');ys,xs=np.where(al);c=c[ys.min():ys.max()+1,xs.min():xs.max()+1];H,W=c.shape[:2]
    def mv(src,f):# f(x,y)->(sx,sy) por linha
        o=np.zeros((H+6,W+12,4),'uint8')
        for y in range(H+6):
            for x in range(W+12):
                sx,sy=f(x-6,y-6)
                if 0<=sx<W and 0<=sy<H:o[y,x]=src[sy,sx]
        return o
    def costas(s0):
        o=s0.copy();r,gg,b=[o[...,i].astype(int) for i in range(3)];A=o[...,3]>0;pele=A&(r>215)&(gg>150)&(b>140)
        ys,xs=np.where(pele);y0,y1,x0,x1=ys.min(),min(ys.max(),ys.min()+12),xs.min(),xs.max();cab=[(122,92,90),(148,114,108),(104,76,80),(160,126,118)]
        for y in range(y0,y1+1):
            for x in range(x0,x1+1):
                if o[y,x,3] and not(o[y,x,0]<75 and o[y,x,2]>45 and y<y0+2):o[y,x,:3]=cab[(x*5+y//3)%4]
        br=A&(o[...,:3].min(2)>150)&(np.arange(H)[:,None]>y1);o[br]=(44,42,66,255);be=A&(o[...,0]>140)&(o[...,2]<90)&(np.arange(H)[:,None]>y1);o[be]=(36,34,56,255);return o
    b=costas(c);Q={}
    idl=lambda s0:[mv(s0,lambda x,y:(x,y)),mv(s0,lambda x,y:(x,y if y>H*.72 else y+(0 if y<0 else 0) if y>H*.72 else y-1+0 if y>=1 else -1))]
    def anda(s0):
        L=[]
        for dy,sh in((0,1),(-2,0),(0,-1),(-2,0)):
            def f(x,y,dy=dy,sh=sh):
                yy=y-dy;k=round((H-yy)/H*sh*1.6);pe=yy>H-3
                return x-k-(sh*2 if pe and x<W*.45 else 0),yy
            L.append(mv(s0,f))
        return L
    Q['ps']=idl(c);Q['pn']=idl(b);Q['ws']=anda(c);Q['wn']=anda(b)
    at=[]
    for sh,dy in((-2,0),(-3,0),(3,-1),(4,-1),(2,0)):
        at.append(mv(c,lambda x,y,sh=sh,dy=dy:(x-round((H-(y-dy))/H*sh),y-dy)))
    for q,(i,rr) in enumerate(((2,4),(3,6),(4,7))):# faísca verde-água da ponta do chapéu
        o=at[i];cx,cy=4,20
        for k in range(8):
            an=k*.785+q*.3;x=int(round(cx+np.cos(an)*rr*.6));y=int(round(cy+np.sin(an)*rr*.6))
            if 0<=x<o.shape[1] and 0<=y<o.shape[0]:o[y,x]=(70,236,222,255)
    Q['at']=at;Q['da']=[mv(c,lambda x,y:(x+round((H-y)/H*4),y))]
    mo=[]
    for sq,sp,sh in((.92,1,-3),(.66,1.1,-7),(.42,1.25,-8),(.34,1.32,-8)):
        mo.append(mv(c,lambda x,y,sq=sq,sp=sp,sh=sh:(round(W/2+(x-W/2)/sp-(H-y)/H*sh*.3),round(H-(H-y)/sq))))
    Q['mo']=mo;return Q
Q=bruxa();F=[];AN={}
for an,L in Q.items():
    AN[an]=[len(F),len(L)]
    for c in L:F.append(c)
n=48;cols=12;rows=-(-len(F)//cols);T=np.zeros((rows*n,cols*n,4),'uint8')
for q,c in enumerate(F):
    h,w=c.shape[:2];X=q%cols*n+n//2-w//2;Y=q//cols*n+n-4-h;T[Y:Y+h,X:X+w]=c
b=io.BytesIO();im=Image.fromarray(T);im.save(b,'PNG',optimize=True);open(O+'bruxa.png','wb').write(b.getvalue());out['bruxa']=dict(n=n,c=cols,l=rows,f=AN,i='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode());print('bruxa',len(F),'quadros')
json.dump({k:{q:v[q] for q in('n','c','l','f')} for k,v in out.items()},open(O+'indice.json','w'),indent=0)
open(R+'/src/39-folhas.js','w').write('/* gerado por tools/folhas.py: folhas de sprite do autor do jogo, recortadas e reduzidas */\nconst FOLHAS='+json.dumps(out,separators=(',',':'))+';\n')
