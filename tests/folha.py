"""junta prints numa folha: folha.py saida.png colunas LARG arq..."""
import sys
from PIL import Image
o,c,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);f=[Image.open(x).convert('RGB') for x in sys.argv[4:]]
h=int(w*f[0].height/f[0].width);S=Image.new('RGB',(c*w,-(-len(f)//c)*h))
for i,x in enumerate(f):S.paste(x.resize((w,h),Image.LANCZOS),((i%c)*w,i//c*h))
S.save(o)
