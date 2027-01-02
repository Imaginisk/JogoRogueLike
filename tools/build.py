import re,base64,glob,os
N=['00-kit','09-materiais','08-amostras','icons','02-data','03a-render','03b-models','03c-anim','03d-kit','04-world','05-core','06-game','07-ui','10-pack','11-dark','12-actors','13-sala','14-demo','15-tinta','16-criaturas','17-andares','18-acampamento','19-hud','21-bonecos','22-regras','23-arte2d','24-som','24b-cenas','25-quadros','26-historia','27-mente','28-itens','29-jornada','30-rosto','30b-modelos','31-arte','32-campanha','33-salas','34-limiar','35-gente','36-refino','39-folhas','40-sprites','41-corpo-pixel','42-hd2d','43-itens-pixel','44-guardioes','20-inicio']
CDN='https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js'
h=open('src/01-page.html').read();J={n:open(f'src/{n}.js').read() for n in N}
three=open('tools/three.min.js').read()
ff=''
for f in sorted(glob.glob('assets/fonts/*.woff2')):
    b=os.path.basename(f);fam='Grenze Gotisch' if 'grenze' in b else 'Alegreya Sans';w=re.search(r'(\d{3})',b).group(1)
    ff+=f"@font-face{{font-family:'{fam}';font-weight:{w};src:url(data:font/woff2;base64,{base64.b64encode(open(f,'rb').read()).decode()})}}"
code='\n'.join('<script>\n'+J[n]+'\n</script>' for n in N)
one=h.replace(f'<script src="{CDN}"></script>','<script>'+three.replace('</script>','<\\/script>')+'</script>')
one=re.sub(r'<link rel="stylesheet"[^>]*>','',one).replace('<style>','<style>'+ff,1)+code+'</body></html>'
open('dist/VeuDasCinzas.html','w').write(one)
# versão online: dados pesados em arquivos próprios
os.makedirs('dist/web',exist_ok=True)
heavy=['00-kit','09-materiais','08-amostras','39-folhas']
for n in heavy:open(f'dist/web/{n[3:]}.js','w').write(J[n])
web=h+'\n'.join(f'<script src="{n[3:]}.js"></script>' for n in heavy)+'\n'.join('<script>\n'+J[n]+'\n</script>' for n in N if n not in heavy)+'</body></html>'
open('dist/web/index.html','w').write(web)
print('arquivo unico',len(one)//1024,'KB | web',len(web)//1024,'KB')
