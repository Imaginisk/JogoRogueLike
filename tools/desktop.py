"""Monta a versão para Windows (sem instalar nada). uso: desktop.py pasta_com_zip_do_electron saida [linux]
Baixe antes electron-vXX-win32-x64.zip em github.com/electron/electron/releases e salve como win.zip (ou lin.zip)."""
import sys,os,zipfile,shutil,subprocess
E,S=sys.argv[1],sys.argv[2];lin=len(sys.argv)>3;R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D=os.path.join(S,'VeuDasCinzas-Pixel-'+('Linux' if lin else 'Windows'));os.makedirs(D)
z=zipfile.ZipFile(os.path.join(E,'lin.zip' if lin else 'win.zip'))
for n in z.namelist():
    if n.startswith('locales/') and n.split('/')[1] not in('pt-BR.pak','en-US.pak',''):continue
    if n.endswith('default_app.asar'):continue
    z.extract(n,D)
if lin:
    for n in z.infolist():
        p=os.path.join(D,n.filename)
        if os.path.isfile(p):os.chmod(p,(n.external_attr>>16)&0o777 or 0o644)
A=os.path.join(D,'resources','app');os.makedirs(A)
for f in('package.json','main.js','preload.js','icone.png'):shutil.copy(os.path.join(R,'desktop',f),A)
shutil.copy(os.path.join(R,'dist','VeuDasCinzas.html'),os.path.join(A,'jogo.html'))
if not lin:
    exe=os.path.join(D,'Veu das Cinzas Pixel.exe');os.rename(os.path.join(D,'electron.exe'),exe)
    subprocess.run(['node',os.path.join(R,'tools','icone_exe.js'),exe,os.path.join(R,'desktop','icone.png')],check=True)
    open(os.path.join(D,'LEIA-ME.txt'),'w',encoding='utf-8-sig').write("VÉU DAS CINZAS: TESTE EM PIXEL\r\n\r\n1. Extraia o zip inteiro para uma pasta.\r\n2. Abra \"Veu das Cinzas Pixel.exe\".\r\n3. Se o Windows mostrar um aviso azul, clique em \"Mais informações\" e em \"Executar assim mesmo\". O aviso aparece porque o jogo não tem assinatura paga.\r\n\r\nF11 alterna a tela cheia. Esc abre a pausa e as opções. O jogo fica salvo no acampamento.\r\n")
print(D,subprocess.run(['du','-sh',D],capture_output=True,text=True).stdout.split()[0])
