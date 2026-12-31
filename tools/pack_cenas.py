"""Junta as ilustrações das cutscenes. Coloque imagens em assets/cutscenes/<nome>.png (ou jpg, jpeg, webp).
Nomes aceitos: leito queda partida cela descida maos voz olhos coracao nome volta trono devolucao aurora espelho
Cada imagem é cortada em 16:9 e reduzida para 1600x900. Sem imagens, o jogo usa os desenhos em código."""
import base64,io,json,os,sys
IDS='leito queda partida cela descida maos voz olhos coracao nome volta trono devolucao aurora espelho'.split()
D='assets/cutscenes';out={}
for i in IDS:
    f=next((f'{D}/{i}.{e}' for e in('png','jpg','jpeg','webp','PNG','JPG') if os.path.exists(f'{D}/{i}.{e}')),None)
    if not f:continue
    from PIL import Image
    im=Image.open(f).convert('RGB');w,h=im.size;r=16/9
    if w/h>r:nw=int(h*r);im=im.crop(((w-nw)//2,0,(w-nw)//2+nw,h))
    else:nh=int(w/r);t=int((h-nh)*.42);im=im.crop((0,t,w,t+nh))
    b=io.BytesIO();im.resize((1600,900),Image.LANCZOS).save(b,'WEBP',quality=80,method=6);out[i]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode();print(i,len(b.getvalue())//1024,'KB')
open('src/24b-cenas.js','w').write('/* gerado por tools/pack_cenas.py */\nconst CENAS_IMG='+json.dumps(out)+';\n')
print(len(out),'ilustrações prontas')
