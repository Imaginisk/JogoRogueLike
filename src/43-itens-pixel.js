/* ===== ITENS EM PIXEL: armas, peças, poções, comida, materiais e ouro em 16x16, no menu e no chão ===== */
const ITP=(()=>{const R=(...r)=>r;
/* plantas: uma letra por pixel, mesmas letras dos sprites */
const PL={
frasco:R('.....ll......','.....LL......','....JwwI.....','.....JI......','.....JI......','....J43I.....','...J4332I....','..Jw33322I...','..J433321I...','..J332221I...','...I2211I....','....IIII.....'),
frascoAlto:R('.....LL......','....JwwI.....','.....JI......','....J43I.....','....J33I.....','...Jw332I....','...J3321I....','...J3321I....','...J3221I....','...J2211I....','....IIII.....'),
frascoQuad:R('.....LL......','....GYYg.....','.....JI......','...JJJJJI....','..J443332I...','..Jw33322I...','..J333222I...','..J332221I...','..J322211I...','..IIIIIIII...'),
chale:R('.......w.....','......w......','.......w.....','...JJJJJJ....','..J333332II..','..J433322.I..','..J333222.I..','..J332221I...','...J2221I....','..gGGGGGGg...'),
bomba:R('.......Oo....','......OQ.....','.....hM......','....BNNB.....','...NNNNBB....','..NNNNNBBb...','..NkkNkkBb...','..NkeNkeBb...','..BNNkNBbb...','...BkBkBb....','....bbbb.....'),
carne:R('.........NN..','........NNB..','...UUUU.BB...','..UUuuuuB....','.UuuUuuuu....','.UuUwuuux....','.uuuuuux.....','.uuuuuxx.....','..xuuxx......','...xxx.......'),
coxa:R('........NN...','.......NNNB..','.......BNB...','..ssss.NB....','.sSSsssB.....','.sSsssszz....','.sssssszz....','.zsssszz.....','..zzzzz......'),
cogum:R('....3333.....','..33VV3332...','.333333V332..','.3V33333322..','.2222222221..','...BNNBb.....','....NNb......','...BNNBb.....','....BBb......'),
raiz:R('.......3.3...','......3.3....','.....M3......','...MMLL......','..MLLLLl.....','..MLlLLl.....','...MLLl......','...MLl.......','....Ll.......','....l........'),
peixe:R('.............','...JJJJ...J..','..JJIIII.JI..','.JkIIIIIJI...','.JIIIIIIII...','.IIIIiIi.Ii..','..iIIii...i..','...iii.......'),
ovo:R('.....NN......','....NNBB.....','...NNBBBb....','...NxBBBb....','..NNBBxBBb...','..NBBBBBBb...','..NBxBBBbb...','..BBBBBxbb...','...BBBbbb....','....bbb......'),
erva:R('......3......','..3..33..3...','..33.32.33...','...33323.....','.33.332.33...','..33.2322....','....322......','..33.2.......','...332.......','.....2.......','.....1.......'),
petala:R('.....VV......','....VVXX.....','.VV.VXX.VX...','VVXXXXXVXXx..','VXXXYYXXXx...','..xXYGXx.....','.VXXXXXXx....','VVXx.XVXx....','.Xx..XXx.....','......x......'),
pao:R('...MMMMMM....','..MMLLLLLl...','.MMwLLwLLwl..','.MLLLLLLLLl..','.MLLLLLLLll..','..lLLLLlll...','...llllll....'),
osso:R('..NN.........','.NNNN........','.NNNB........','..NBBB.......','....BNB......','.....BNB.....','......BNBNN..','.......BNNNB.','.......NNNBb.','........NBb..'),
ferro:R('.............','....JJJJJ....','...JWJJJII...','..JJJJJIIi...','..IIIIIIii...','..IIiIIIii...','..iIIIiii....','...iiii......'),
tecido:R('..33333332...','.3322333221..','.322G322221..','..32232221...','..3G222321...','.332232221...','.3222G2221...','..2.221.21...','.....2.......'),
fungo:R('...NNNN......','..NNNNBBb....','.NNNBBBBbb...','.bbbbbbbbb...','...NBBb..NN..','...NBb..NNBb.','...NBb..bbbb.','..NNBBb..Nb..','..bBBbb..Bb..'),
essencia:R('.....4.......','....43.......','....433......','...4T332.....','..43Tq332....','..4TqqT32....','..43Tq332....','..3333322....','...32222.....','....222......'),
brasa:R('.....o.......','....oO..o....','...oOQ.oO....','...OQQOOo....','..lOQQQOll...','.lkkOQOkkll..','.lkOkkOkkkl..','.llkkkkOkll..','..llllllll...'),
veu:R('......D......','.....DCc.....','....DDCc.....','....DqCCc....','...DDqqCc....','...DCqCCc....','..DDCCqCcc...','...DCCqCc....','....DCCc.....','.....Cc......','.....c.......'),
ouro:R('.............','....YYYY.....','...YGGGGg....','...gGGGgg....','...YggggY....','...gYYYYg....','...YggggYYY..','...gYYYYGGGg.','...YgggggGgg.','..YGYYYYggYg.','..gGGGGggYgg.','...gggggggg..'),
/* peças */
hood_mage:R('.....333.....','....33322....','...3332221...','..333222221..','..32kkkkk21..','..3kkkkkkk1..','..3kkkkkkk1..','..32kkkkk21..','..322kkk221..','.33222222211.','.32222222111.','..G2222221g..'),
helmet_open:R('......3......','.....333.....','....JJII.....','...JWJIIIi...','..JJJIIIIi...','..JJIIIIIii..','..GYGGGGGgg..','..JI....IIi..','..JI.....Ii..','..JI.....Ii..','..IIi...iii..'),
helmet_knight:R('.....33......','....JJIII....','...JWJIIIi...','..JJJIIIIii..','..JJIIIIIii..','..YGGGGGGGg..','..Jkkk.kkki..','..JIIIkIIii..','..JIikIkiii..','..IIIkIkIii..','...iIIIIii...','....iiii.....'),
helmet_horned:R('.N.........b.','.NB.......Bb.','.NNB.JJI.BBb.','..NBJJIIiBb..','...JJIIIii...','..JJIIIIIii..','..GYGGGGGgg..','..JI.II.IIi..','..JI.II..Ii..','..IIi.i.iii..'),
hat_wizard:R('........32...','......332....','.....4332....','....43322....','....43322....','...433222....','...4332221...','..GGYGGGGg...','3333222222211','.22222111111.'),
chest_plate:R('..JJ.....II..','.JWJJ...JIIi.','.JJJJJJJIIIi.','.GJWJJJIIIig.','..JJJJIIIIi..','..JJJIIIIIi..','..GYGGGGGgg..','...JIIIIIi...','...33222211..','..332222211..'),
chest_leather:R('..MM.....LL..','.MMMM...MLLl.','.MLMMMkMLLLl.','..MLLLGLLLl..','..MLLLkLLLl..','..MLLLGLLLl..','..llGGYGGll..','..MLLLLLLLl..','..MLLl.LLLl..','..llll.llll..'),
chest_scale:R('..33.....22..','.3333...3221.','.JJIJJIJIIIi.','..JiJiIiIii..','..IJIJIIIIi..','..JiJiIiIii..','..IJIJIIIIi..','..GGYYGGGgg..','..3322322211.','..22.222.211.'),
robe_mage:R('...33...22...','..3333.3222..','.333G332G221.','.3322GGG2221.','.32.32222.21.','.3..32222..1.','....GYGGg....','...3322221...','...3322221...','..332322211..','..322322211..','..GGGGGGGgg..'),
boot_leather:R('.............','..MMM..MMM...','..MLl..MLl...','..MLl..MLl...','..GGg..GGg...','..MLl..MLl...','..MLLl.MLLl..','..MLLLlMLLLl.','..llllllllll.'),
boot_plate:R('..JJI..JJI...','..JIi..JIi...','..GGg..GGg...','..JIi..JIi...','..WJi..WJi...','..JIi..JIi...','..JIIi.JIIi..','..JIIIiJIIIi.','..iiiiiiiiii.'),
ring_gold:R('.....TT......','....TRRr.....','....RRrr.....','....YGGg.....','...YG..Gg....','..YG....Gg...','..YG....Gg...','..YG....Gg...','...YG..Gg....','....YGGg.....'),
ring_jade:R('....3333.....','...343322....','..34....22...','..33....22...','..33....21...','..32....21...','...322221....','....2211.....'),
amulet_sun:R('..Y.....g....','.Y.......g...','.Y.......g...','..Y.....g....','...Y.Y.g.....','..Y.YYg.g....','...YYTRg.....','..YYTRRrgg...','...YRRrg.....','..Y.ggg.g....','.....g.......'),
amulet_skull:R('..J.....i....','.J.......i...','.J.......i...','..J.....i....','...JNNBi.....','..NNNNBBb....','..NkkBkkb....','..NkeBkeb....','...BBkBb.....','....BkBb.....')};
const CF={cura:['frasco','#d8303a'],furia:['frascoAlto','#f08a24'],pedra:['frascoQuad','#7a9a5a'],lucidez:['chale','#4a78d0'],eter:['frasco','#5a8af0'],bomba:['bomba','#d8c8a4',{eyes:'#ff8a3a'}],
carne:['carne'],coxa:['coxa',0,{skin:'#9ab04e'}],cogum:['cogum','#3a9a90',{ex:'#c8fff0'}],raiz:['raiz','#6a9a4a',{lea:'#b06a34'}],peixe:['peixe',0,{iron:'#8aa4c0'}],ovo:['ovo',0,{ex:'#b0a0c8'}],erva:['erva','#5aa048'],petala:['petala',0,{ex:'#b894f0'}],pao:['pao',0,{lea:'#c8904a'}],
osso:['osso'],ferro:['ferro',0,{iron:'#7a8494'}],tecido:['tecido','#7a4a8a'],fungo:['fungo'],essencia:['essencia','#5ac8b0',{glow:'#8affe0'}],brasa:['brasa'],veu:['veu',0,{ex2:'#8a7ac0',glow:'#c8a8ff'}],gold:['ouro']};
/* armas: a mesma planta que aparece na mão, deitada na diagonal do quadro */
const MEIO={espada:3.9,adaga:2.6,machado:3.8,martelo:3.8,maca:4.2,lanca:3.7,foice:3.4,cajado:3.4,bastao:1,varinha:2.8};
function cela(S,f){S.P=SPR.palette(S);const C=SPR.Cell(16,S.P);C.ox=C.oy=0;f(C);SPR.fim(C);return C}
function arma(t,sk,cor){return cela({glow:cor,ex:sk==='spellbook'?'#35589a':sk==='tome_dark'?'#3a2a44':'#8a3a4a',lea:sk==='bow_long'?'#5a6a3a':sk==='staff_nature'?'#5a6a30':'#7a4a2a'},C=>{if(t==='arco'&&sk==='bow_short'){SPR.pl(C,['...MMLLL...','..MGLLGLl..','.MG.....Jl.','MG......J..','ML.....J...','LL....J....','LG...J.....','.L..J......','.lGJ.......','..l........'],2,3);return}if(t==='arco'){SPR.pl(C,['..MMLLL......','.MM...LLl....','.M......Ll...','ML.......Ll..','M.........Jl.','L........J...','L.......J....','LL.....J.....','.L....J......','.Ll..J.......','..LlJ........','...l.........'],1,2);return}
 if(t==='besta'){SPR.pl(C,['......JW.....','....MLLJJ....','...ML.M.LJ...','..ML.M...J...','.ML.M....LJ..','.L.M......L..','.JM.......l..','.MJ......Ll..','ML.JJJJ.Ll...','Ll....JLl....'],1,3);return}
 if(t==='tomo'){SPR.pl(C,['..XXXXXXXXx..','.XVXXXXXXxw..','.XVYXXXXYxw..','.XVXXqqXXxw..','.XVXqTTqXxw..','.XVXqTTqXxw..','.XVXXqqXXxw..','.XVYXXXXYxw..','.XVXXXXXXxw..','.XwwwwwwwwB..','..xxxxxxxxx..'],1,2);return}
 if(t==='alaude'){SPR.pl(C,['..........GG.','.........LlG.','........Ll...','.......Ll....','..MMMMLl.....','.MMLLLLl.....','MMLLkkLLl....','MLLLkkLLl....','MLLLLLLLl....','MLLGGLLLl....','.LLLLLLl.....','..llllll.....'],1,2);return}
 const u=MEIO[t]??4,c=Math.SQRT1_2;SPR.weapon(C,t,sk,7.5-u*c,7.5+u*c,45)})}
const COR={};
const cel=k=>{if(COR[k])return COR[k];const[tipo,a,b,c]=k.split('|');let C;if(tipo==='arma')C=arma(a,b,c&&c!=='#b9beb2'?c:undefined);else if(tipo==='peca'){const r=PL[a];C=cela({col:b&&b!=='#b9beb2'?b:'#7a5a6a',glow:b&&b!=='#b9beb2'?b:'#9fd0ff',lea:'#8a5430',eyes:b||'#ff8a3a'},C=>SPR.pl(C,r,1+(13-r[0].length>>1),Math.max(1,Math.ceil((16-r.length)/2))))}
 else{const q=CF[a]||CF.osso,r=PL[q[0]];C=cela({col:q[1]||'#7a5a6a',...q[2]},C=>SPR.pl(C,r,1,Math.max(1,Math.ceil((16-r.length)/2))))}return COR[k]=C};
const URL={};
function img(k){if(URL[k])return URL[k];const C=cel(k),c=document.createElement('canvas'),Z=8;c.width=c.height=16*Z;const x=c.getContext('2d');for(let i=0;i<256;i++)if(C.c[i]){x.fillStyle=`rgb(${C.c[i].map(Math.round).join()})`;x.fillRect(i%16*Z,(i>>4)*Z,Z,Z)}return URL[k]=c.toDataURL('image/png')}
/* no mundo: placa de pixel com a mesma luz dos personagens */
const TXS={};
function mundo(k,esc=.66){let q=TXS[k];if(!q){const a=new Uint8Array(1024),b=new Uint8Array(1024);SPR.grava(cel(k),a,b,0,0,16,{});q=TXS[k]={t:pxTex(a,16,16,1),n:pxTex(b,16,16,0)}}
 const U={uSh:{value:q.t},uNo:{value:q.n},uQ:{value:new T.Vector4(16,0,0,0)},uF:{value:new T.Vector4(0,0,0,0)},uSz:{value:new T.Vector2(16,16)},uR:{value:new T.Vector4(0,8,0,esc)},uX:{value:new T.Vector4(0,0,0,0)},uTi:{value:new T.Color(1,1,1)}};
 const m=new T.Mesh(PXG0,pxMat(U));m.customDepthMaterial=pxSombra(U,0);m.customDistanceMaterial=pxSombra(U,1);m.castShadow=m.receiveShadow=true;m.userData.keep=1;m.userData.px=U;const g=new T.Group();g.add(m);return g}
return{img,mundo,PL,CF,cel}})();
const hexC=c=>c===undefined||c===null||c===''?'':'#'+new T.Color(c).getHexString();
itThumb=function(i){return i.slot==='arma'?ITP.img(`arma|${i.type}|${i.sk||VAR[i.type]?.[0]?.[0]||''}|${RCOL[i.rar]}`):i.sk&&ITP.PL[i.sk]?ITP.img(`peca|${i.sk}|${RCOL[i.rar]}`):null};
{const t0=thumb;thumb=function(k,mk,tl){const c=/^po(.+)$/.exec(k);return c&&ITP.CF[c[1]]?ITP.img('coisa|'+c[1]):t0(k,mk,tl)}}
for(const k in ING)ICO[k]=`<image href="${ITP.img('coisa|'+k)}" x="1" y="1" width="22" height="22" style="image-rendering:pixelated"/>`;
/* o que antes era malha agora é placa: chão, pedestais, lâminas que giram */
mkWeapon=(t,c,s)=>ITP.mundo(`arma|${t}|${s||VAR[t]?.[0]?.[0]||''}|${hexC(c)}`,.72);
{const k0=kitMesh,M={potion_health:'cura',potion_stamina:'furia',potion_poison:'pedra',potion_mana:'lucidez',orb_ice:'eter',coin:'gold',gem_sapphire:'essencia',gem_amethyst:'veu'};
 kitMesh=function(n,rc){return ITP.PL[n]?ITP.mundo('peca|'+n+'|',.66):M[n]?ITP.mundo('coisa|'+M[n],.55):k0(n,rc)}}
{const d0=drop;drop=function(k,x,z,v){const n=Lt.length;d0(k,x,z,v);const o=Lt[n];if(!o?.g)return;const q=k==='gold'?'coisa|gold':k==='mat'||k==='pot'?'coisa|'+v:v.slot==='arma'?`arma|${v.type}|${v.sk||VAR[v.type]?.[0]?.[0]||''}|${RCOL[v.rar]}`:ITP.PL[v.sk]?`peca|${v.sk}|${RCOL[v.rar]}`:null;if(!q)return;
 for(const c of[...o.g.children])if(!c.isSprite&&!(k==='item'&&c.geometry===cached('lb',()=>null)))o.g.remove(c);o.g.add(ITP.mundo(q,k==='item'?.70:k==='gold'?.46:.55))}}
{const f0=foodAt,NV=new T.MeshBasicMaterial({visible:false});NV.userData.keep=1;foodAt=function(x,z,b,k){const n=It.length;f0(x,z,b,k);const o=It[It.length-1];if(It.length>n&&o.ing&&o.m){o.m.material=NV;o.m.castShadow=false;const q=ITP.mundo('coisa|'+o.ing,.55);q.position.y=.12;o.m.add(q)}}}
{const o0=UI.open;UI.open=function(h,...a){if(typeof h==='string')for(const k in MAT)h=h.replaceAll(`<span>${MAT[k]} <b>`,`<span><img class="mx" src="${ITP.img('coisa|'+k)}" alt="">${MAT[k]} <b>`);return o0.call(this,h,...a)}}
document.head.insertAdjacentHTML('beforeend','<style>.pxt{margin:-.2em 0 .8em;color:#ffcf7a;font-weight:700;letter-spacing:.02em;text-shadow:0 2px 8px #000}.th,.big,img.mx{image-rendering:pixelated}svg.i:has(image){width:32px;height:32px}img.mx{width:24px;height:24px;vertical-align:-6px;margin-right:5px}</style>');
